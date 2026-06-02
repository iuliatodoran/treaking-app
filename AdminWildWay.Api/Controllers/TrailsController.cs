using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using NetTopologySuite.Geometries;
using NetTopologySuite.IO;
using AdminWildWay.Api.Data;
using AdminWildWay.Api.Models;
using AdminWildWay.Api.DTOs;

namespace AdminWildWay.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TrailsController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly GeoJsonWriter _geoJsonWriter;

        public TrailsController(AppDbContext context)
        {
            _context = context;
            _geoJsonWriter = new GeoJsonWriter();
        }

        // GET: api/trails
        [HttpGet]
        public async Task<ActionResult<IEnumerable<TrailDto>>> GetTrails()
        {
            var trails = await _context.Trails
                .Select(t => new TrailDto
                {
                    Id = t.Id,
                    Name = t.Name,
                    Description = t.Description,
                    Difficulty = t.Difficulty,
                    Length = t.Length,
                    Elevation = t.Elevation,
                    TimeEstimated = t.TimeEstimated,
                    Location = t.Location,
                    CreatedAt = t.CreatedAt,
                    UpdatedAt = t.UpdatedAt,
                    GeomJson = t.Geom != null ? _geoJsonWriter.Write(t.Geom) : null
                })
                .ToListAsync();

            return Ok(trails);
        }

        // GET: api/trails/5
        [HttpGet("{id}")]
        public async Task<ActionResult<TrailDto>> GetTrail(int id)
        {
            var trail = await _context.Trails.FindAsync(id);
            if (trail == null)
                return NotFound();

            var dto = new TrailDto
            {
                Id = trail.Id,
                Name = trail.Name,
                Description = trail.Description,
                Difficulty = trail.Difficulty,
                Length = trail.Length,
                Elevation = trail.Elevation,
                TimeEstimated = trail.TimeEstimated,
                Location = trail.Location,
                CreatedAt = trail.CreatedAt,
                UpdatedAt = trail.UpdatedAt,
                GeomJson = trail.Geom != null ? _geoJsonWriter.Write(trail.Geom) : null
            };

            return Ok(dto);
        }

        // POST: api/trails
        [HttpPost]
        public async Task<ActionResult<Trail>> PostTrail(TrailDto dto)
        {
            var geoJsonReader = new GeoJsonReader();

            var trail = new Trail
            {
                Name = dto.Name,
                Description = dto.Description,
                Difficulty = dto.Difficulty,
                Length = dto.Length,
                Elevation = dto.Elevation,
                TimeEstimated = dto.TimeEstimated,
                Location = dto.Location,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow,
                Geom = !string.IsNullOrWhiteSpace(dto.GeomJson)
                        ? geoJsonReader.Read<LineString>(dto.GeomJson)
                        : null
            };

            _context.Trails.Add(trail);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetTrail), new { id = trail.Id }, trail);
        }

        // PUT: api/trails/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutTrail(int id, TrailDto dto)
        {
            try
            {
                var trail = await _context.Trails.FindAsync(id);
                if (trail == null)
                    return NotFound();

                trail.CreatedAt = DateTime.SpecifyKind(trail.CreatedAt, DateTimeKind.Utc);


                var geoJsonReader = new GeoJsonReader();

                trail.Name = dto.Name;
                trail.Description = dto.Description;
                trail.Difficulty = dto.Difficulty;
                trail.Length = dto.Length;
                trail.Elevation = dto.Elevation;
                trail.TimeEstimated = dto.TimeEstimated;
                trail.Location = dto.Location;
                trail.UpdatedAt = DateTime.SpecifyKind(DateTime.UtcNow, DateTimeKind.Utc);
                trail.Geom = !string.IsNullOrWhiteSpace(dto.GeomJson)
                    ? geoJsonReader.Read<LineString>(dto.GeomJson)
                    : null;

                _context.Entry(trail).State = EntityState.Modified;
                await _context.SaveChangesAsync();

                return NoContent();
            }
            catch (Exception ex)
            {
                Console.WriteLine($"🔥 Eroare PUT /api/trails/{id}");
                Console.WriteLine($"📩 Mesaj: {ex.Message}");
                Console.WriteLine($"📜 StackTrace: {ex.StackTrace}");

                if (ex.InnerException != null)
                {
                    Console.WriteLine($"🧱 InnerException: {ex.InnerException.Message}");
                    Console.WriteLine($"🔍 Inner StackTrace: {ex.InnerException.StackTrace}");
                }

                throw;
            }

        }


        // DELETE: api/trails/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTrail(int id)
        {
            var trail = await _context.Trails.FindAsync(id);
            if (trail == null)
                return NotFound();

            _context.Trails.Remove(trail);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
