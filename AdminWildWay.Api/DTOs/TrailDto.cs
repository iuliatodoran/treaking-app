namespace AdminWildWay.Api.DTOs
{
    public class TrailDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string? Description { get; set; }
        public string Difficulty { get; set; } = string.Empty;
        public decimal? Length { get; set; }
        public int? Elevation { get; set; }
        public TimeSpan? TimeEstimated { get; set; }
        public string? Location { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
        public string? GeomJson { get; set; }
    }
}
