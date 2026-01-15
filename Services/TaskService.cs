using Microsoft.AspNetCore.Identity;
using MongoDB.Driver;
using TaskManager.Models;
using TaskManager.Models.Enums;
using TaskStatus = TaskManager.Models.Enums.TaskStatus;
using Microsoft.EntityFrameworkCore;

namespace TaskManager.Services;

/// <summary>
/// Service for task business logic
/// </summary>
public class TaskService : ITaskService
{
    private readonly IMongoDatabase _database;
    private readonly UserManager<ApplicationUser> _userManager;

    public TaskService(IMongoDatabase database, UserManager<ApplicationUser> userManager)
    {
        _database = database;
        _userManager = userManager;
    }

    public async Task<List<TaskItem>> GetTasksByProjectAsync(Guid projectId)
    {
        var tasks = await _database.GetCollection<TaskItem>("Tasks").Find(t => t.ProjectId == projectId).SortBy(t => t.CreatedAt).ToListAsync();
        await PopulateTasksAsync(tasks);
        return tasks;
    }

    public async Task<TaskItem?> GetTaskByIdAsync(Guid id)
    {
        var task = await _database.GetCollection<TaskItem>("Tasks").Find(t => t.Id == id).FirstOrDefaultAsync();
        if (task != null)
        {
            await PopulateTaskAsync(task);
        }
        return task;
    }

    public async Task<TaskItem> CreateTaskAsync(TaskItem task)
    {
        await _database.GetCollection<TaskItem>("Tasks").InsertOneAsync(task);
        return task;
    }

    public async Task UpdateTaskAsync(TaskItem task)
    {
        await _database.GetCollection<TaskItem>("Tasks").ReplaceOneAsync(t => t.Id == task.Id, task);
    }

    public async Task DeleteTaskAsync(Guid id)
    {
        await _database.GetCollection<TaskItem>("Tasks").DeleteOneAsync(t => t.Id == id);
    }

    public async Task UpdateTaskStatusAsync(Guid taskId, TaskStatus status)
    {
        var update = Builders<TaskItem>.Update.Set(t => t.Status, status);
        await _database.GetCollection<TaskItem>("Tasks").UpdateOneAsync(t => t.Id == taskId, update);
    }

    private async Task PopulateTasksAsync(IEnumerable<TaskItem> tasks)
    {
        var userIds = tasks.Where(t => t.AssignedUserId != null).Select(t => t.AssignedUserId!).Distinct().ToList();
        var projectIds = tasks.Select(t => t.ProjectId).Distinct().ToList();

        var users = (await _userManager.Users.Where(u => userIds.Contains(u.Id)).ToListAsync()).ToDictionary(u => u.Id);
        var projects = (await _database.GetCollection<Project>("Projects").Find(p => projectIds.Contains(p.Id)).ToListAsync()).ToDictionary(p => p.Id);

        foreach (var task in tasks)
        {
            if (task.AssignedUserId != null && users.ContainsKey(task.AssignedUserId))
            {
                task.AssignedUser = users[task.AssignedUserId];
            }
            if (projects.ContainsKey(task.ProjectId))
            {
                task.Project = projects[task.ProjectId];
            }
        }
    }

    private async Task PopulateTaskAsync(TaskItem task)
    {
        await PopulateTasksAsync(new[] { task });

        // Load comments
        var comments = await _database.GetCollection<Comment>("Comments").Find(c => c.TaskId == task.Id).ToListAsync();
        var commentUserIds = comments.Select(c => c.AuthorId).Distinct().ToList();
        var commentUsers = (await _userManager.Users.Where(u => commentUserIds.Contains(u.Id)).ToListAsync()).ToDictionary(u => u.Id);
        foreach (var comment in comments)
        {
            comment.Author = commentUsers.GetValueOrDefault(comment.AuthorId);
        }
        task.Comments = comments;

        // Load attachments
        task.Attachments = await _database.GetCollection<Attachment>("Attachments").Find(a => a.TaskId == task.Id).ToListAsync();
    }

    public Dictionary<TaskStatus, List<TaskItem>> GroupTasksByStatus(List<TaskItem> tasks)
    {
        var grouped = new Dictionary<TaskStatus, List<TaskItem>>();

        // Initialize all statuses
        foreach (TaskStatus status in Enum.GetValues<TaskStatus>())
        {
            grouped[status] = new List<TaskItem>();
        }

        // Group tasks by status
        foreach (var task in tasks)
        {
            grouped[task.Status].Add(task);
        }

        return grouped;
    }
}

