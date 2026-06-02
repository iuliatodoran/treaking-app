using System.ComponentModel.DataAnnotations.Schema;
using NetTopologySuite.Geometries;

namespace AdminWildWay.Api.Models
{
    [Table("trails", Schema = "wildway")]
    public class Trail
    {
        [Column("id")]
        public int Id { get; set; }

        [Column("name")]
        public string Name { get; set; } = string.Empty;

        [Column("description")]
        public string? Description { get; set; }

        [Column("difficulty")]
        public string Difficulty { get; set; } = string.Empty;

        [Column("length")]
        public decimal? Length { get; set; }

        [Column("elevation")]
        public int? Elevation { get; set; }

        [Column("time_estimated")]
        public TimeSpan? TimeEstimated { get; set; }

        [Column("location")]
        public string? Location { get; set; }

        [Column("created_at")]
        public DateTime CreatedAt { get; set; }

        [Column("updated_at")]
        public DateTime UpdatedAt { get; set; }

        [Column("geom")]
        public LineString? Geom { get; set; }
    }
}
