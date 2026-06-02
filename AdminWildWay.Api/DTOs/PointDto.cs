using NetTopologySuite.Geometries;

namespace AdminWildWay.Api.DTOs
{
    public class PointDto
    {
        public int Id { get; set; }
        public int TrailId { get; set; }
        public string Name { get; set; } = "";
        public string? Description { get; set; }
        public string? Category { get; set; }
        public string? GeomJson { get; set; }
    }
}
