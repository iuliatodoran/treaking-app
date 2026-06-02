using System.ComponentModel.DataAnnotations.Schema;
using NetTopologySuite.Geometries;

namespace AdminWildWay.Api.Models
{
    [Table("points", Schema = "wildway")]
    public class Point
    {
        [Column("id")]
        public int Id { get; set; }

        [Column("trail_id")]
        public int TrailId { get; set; }

        [Column("name")]
        public string Name { get; set; } = "";

        [Column("description")]
        public string? Description { get; set; }

        [Column("category")]
        public string? Category { get; set; }

        [Column("geom")]
        public Geometry? Geom { get; set; }

        public Trail? Trail { get; set; }
    }
}
