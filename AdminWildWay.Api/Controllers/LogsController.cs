using AdminWildWay.Api.Data;
using AdminWildWay.Api.DTOs;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace AdminWildWay.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class LogsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public LogsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet("user/{userId}")]
        public async Task<IActionResult> GetLogsForUser(int userId)
        {
            var logs = await _context.Logs
                .Include(l => l.Trail)
                .Where(l => l.UserId == userId && l.Trail != null)
                .Select(l => new UserLogDto
                {
                    TrailName = l.Trail!.Name,
                    DistanceKm = l.DistanceKm ?? 0,
                    DurationHours = l.Duration.HasValue ? l.Duration.Value.TotalHours : 0,
                    StartedAt = l.StartedAt
                })
                .ToListAsync();

            return Ok(logs);
        }
    }
}
