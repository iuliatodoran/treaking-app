using System.ComponentModel.DataAnnotations.Schema;

namespace AdminWildWay.Api.Models
{
    [Table("reviews", Schema = "wildway")]
    public class Review
    {
        [Column("id")]
        public int Id { get; set; }

        [Column("user_id")]
        public int UserId { get; set; }

        [Column("trail_id")]
        public int TrailId { get; set; }

        [Column("rating")]
        public int Rating { get; set; }

        [Column("comment")]
        public string? Comment { get; set; }

        [Column("created_at")]
        public DateTime CreatedAt { get; set; }

        public User? User { get; set; }
        public Trail? Trail { get; set; }
    }
}
