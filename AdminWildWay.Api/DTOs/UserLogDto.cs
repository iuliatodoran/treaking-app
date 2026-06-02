namespace AdminWildWay.Api.DTOs
{
    public class UserLogDto
    {
        public string TrailName { get; set; } = string.Empty;
        public decimal DistanceKm { get; set; }
        public double DurationHours { get; set; }
        public DateTime StartedAt { get; set; }
    }

}
