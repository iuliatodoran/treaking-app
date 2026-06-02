using Microsoft.AspNetCore.Mvc;
using AdminWildWay.Api.Data;
using AdminWildWay.Api.Models;
using AdminWildWay.Api.DTOs;
using Microsoft.EntityFrameworkCore;
using NetTopologySuite.IO;
using NetTopologySuite.Geometries;

namespace AdminWildWay.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PointsController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly GeoJsonReader _geoJsonReader = new();
        private readonly GeoJsonWriter _geoJsonWriter = new();

        public PointsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/points
        [HttpGet]
        public async Task<ActionResult<IEnumerable<PointDto>>> GetAllPoints()
        {
            var points = await _context.Points
                .Select(p => new PointDto
                {
                    Id = p.Id,
                    TrailId = p.TrailId,
                    Name = p.Name,
                    Description = p.Description,
                    Category = p.Category,
                    GeomJson = p.Geom != null ? _geoJsonWriter.Write(p.Geom) : null
                }).ToListAsync();

            return Ok(points);
        }

        // POST: api/points
        [HttpPost]
        public async Task<ActionResult<PointDto>> Create(PointDto dto)
        {
            var point = new Models.Point
            {
                TrailId = dto.TrailId,
                Name = dto.Name,
                Description = dto.Description,
                Category = dto.Category,
                Geom = !string.IsNullOrEmpty(dto.GeomJson)
                    ? _geoJsonReader.Read<NetTopologySuite.Geometries.Point>(dto.GeomJson)
                    : null
            };

            _context.Points.Add(point);
            await _context.SaveChangesAsync();

            dto.Id = point.Id;
            return CreatedAtAction(nameof(GetAllPoints), new { id = dto.Id }, dto);
        }

        // DELETE: api/points/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var point = await _context.Points.FindAsync(id);
            if (point == null) return NotFound();

            _context.Points.Remove(point);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
