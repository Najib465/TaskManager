using Microsoft.AspNetCore.Identity;
using MongoDB.Driver;
using TaskManager.Models;
using TaskManager.Models.Enums;
using TaskStatus = TaskManager.Models.Enums.TaskStatus;

namespace TaskManager.Services;

/// <summary>
/// Service for report generation
/// </summary>
public class ReportService : IReportService
{
    private readonly IMongoDatabase _database;
    private readonly UserManager<ApplicationUser> _userManager;

    public ReportService(IMongoDatabase database, UserManager<ApplicationUser> userManager)
    {
        _database = database;
        _userManager = userManager;
    }

    public async Task<Dictionary<TaskStatus, int>> GetTaskCountByStatusAsync(Guid? projectId = null)
    {
        var filter = projectId.HasValue ? Builders<TaskItem>.Filter.Eq(t => t.ProjectId, projectId.Value) : Builders<TaskItem>.Filter.Empty;

        var tasks = await _database.GetCollection<TaskItem>("Tasks").Find(filter).ToListAsync();

        var result = new Dictionary<TaskStatus, int>();
        foreach (TaskStatus status in Enum.GetValues<TaskStatus>())
        {
            result[status] = tasks.Count(t => t.Status == status);
        }

        return result;
    }

    public async Task<Report> GenerateReportAsync(ReportType type, string userId, string? period = null)
    {
        var report = new Report
        {
            Id = Guid.NewGuid(),
            Type = type,
            Period = period,
            GeneratedById = userId,
            GeneratedAt = DateTime.UtcNow
        };

        await _database.GetCollection<Report>("Reports").InsertOneAsync(report);
        return report;
    }

    public async Task<List<Report>> GetReportsByUserAsync(string userId)
    {
        var reports = await _database.GetCollection<Report>("Reports").Find(r => r.GeneratedById == userId).SortByDescending(r => r.GeneratedAt).ToListAsync();
        var user = await _userManager.FindByIdAsync(userId);
        foreach (var report in reports)
        {
            report.GeneratedBy = user;
        }
        return reports;
    }
}
