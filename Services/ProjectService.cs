using Microsoft.AspNetCore.Identity;
using MongoDB.Driver;
using TaskManager.Models;
using TaskManager.Models.Enums;
using Microsoft.EntityFrameworkCore;
namespace TaskManager.Services;

/// <summary>
/// Service for project business logic
/// </summary>
public class ProjectService : IProjectService
{
    private readonly IMongoDatabase _database;
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly IHttpContextAccessor _httpContextAccessor;

    public ProjectService(IMongoDatabase database, UserManager<ApplicationUser> userManager, IHttpContextAccessor httpContextAccessor)
    {
        _database = database;
        _userManager = userManager;
        _httpContextAccessor = httpContextAccessor;
    }

    public async Task<List<Project>> GetAllProjectsAsync()
    {
        var projects = await _database.GetCollection<Project>("Projects").Find(_ => true).SortByDescending(p => p.StartDate).ToListAsync();
        await PopulateProjectUsersAsync(projects);
        return projects;
    }

    private async Task PopulateProjectUsersAsync(IEnumerable<Project> projects)
    {
        var userIds = projects.Select(p => p.CreatorId).Concat(projects.Where(p => p.ManagerId != null).Select(p => p.ManagerId!)).Distinct().ToList();
        var users = (await _userManager.Users.Where(u => userIds.Contains(u.Id)).ToListAsync()).ToDictionary(u => u.Id);
        foreach (var project in projects)
        {
            project.Creator = users.GetValueOrDefault(project.CreatorId);
            if (project.ManagerId != null)
            {
                project.Manager = users.GetValueOrDefault(project.ManagerId);
            }
        }
    }

    public async Task<List<Project>> GetProjectsByUserAsync(string userId)
    {
        var user = await _userManager.FindByIdAsync(userId);
        if (user == null) return new List<Project>();

        // ADMIN and MANAGER can see all projects
        if (user.Role == Role.ADMIN || user.Role == Role.MANAGER)
        {
            return await GetAllProjectsAsync();
        }

        // MEMBER can only see projects where they have assigned tasks
        var taskCollection = _database.GetCollection<TaskItem>("Tasks");
        var taskProjectIds = await taskCollection.Find(t => t.AssignedUserId == userId).Project(t => t.ProjectId).ToListAsync();
        var projects = await _database.GetCollection<Project>("Projects").Find(p => taskProjectIds.Contains(p.Id)).SortByDescending(p => p.StartDate).ToListAsync();
        await PopulateProjectUsersAsync(projects);
        return projects;
    }

    public async Task<Project?> GetProjectByIdAsync(Guid id)
    {
        var project = await _database.GetCollection<Project>("Projects").Find(p => p.Id == id).FirstOrDefaultAsync();
        if (project != null) await PopulateProjectUsersAsync(new[] { project });
        return project;
    }

    public async Task<Project> CreateProjectAsync(Project project)
    {
        await _database.GetCollection<Project>("Projects").InsertOneAsync(project);
        return project;
    }

    public async Task UpdateProjectAsync(Project project)
    {
        await _database.GetCollection<Project>("Projects").ReplaceOneAsync(p => p.Id == project.Id, project);
    }

    public async Task DeleteProjectAsync(Guid id)
    {
        await _database.GetCollection<Project>("Projects").DeleteOneAsync(p => p.Id == id);
    }

    public async Task<bool> CanUserAccessProjectAsync(string userId, Guid projectId)
    {
        var user = await _userManager.FindByIdAsync(userId);
        if (user == null) return false;

        // ADMIN can access all projects
        if (user.Role == Role.ADMIN)
        {
            return true;
        }

        // MANAGER can access all projects OR projects assigned to them
        if (user.Role == Role.MANAGER)
        {
            var project = await _database.GetCollection<Project>("Projects").Find(p => p.Id == projectId).FirstOrDefaultAsync();
            if (project != null && project.ManagerId == userId)
            {
                return true; // Manager is assigned to this project
            }
            return true; // MANAGER can access all projects
        }

        // MEMBER can only access projects where they have assigned tasks
        return await _database.GetCollection<TaskItem>("Tasks").Find(t => t.ProjectId == projectId && t.AssignedUserId == userId).AnyAsync();
    }
}
