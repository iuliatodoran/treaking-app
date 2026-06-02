using System.ComponentModel.DataAnnotations.Schema;
using NetTopologySuite.Geometries;

namespace AdminWildWay.Api.Models
{
    [Table("logs", Schema = "wildway")]
    public class Log
    {
        [Column("id")]
        public int Id { get; set; }

        [Column("user_id")]
        public int UserId { get; set; }

        [Column("trail_id")]
        public int? TrailId { get; set; }

        [Column("started_at")]
        public DateTime StartedAt { get; set; }

        [Column("completed_at")]
        public DateTime? CompletedAt { get; set; }

        [Column("distance_km")]
        public decimal? DistanceKm { get; set; }

        [Column("duration")]
        public TimeSpan? Duration { get; set; }

        [Column("geom")]
        public Geometry? Geom { get; set; }

        public User? User { get; set; }
        public Trail? Trail { get; set; }
    }
}
