using Microsoft.EntityFrameworkCore;
using AdminWildWay.Api.Models;
using NetTopologySuite.Geometries;

namespace AdminWildWay.Api.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<User> Users { get; set; }
        public DbSet<Trail> Trails { get; set; }
        public DbSet<Models.Point> Points { get; set; }
        public DbSet<Log> Logs { get; set; }
        public DbSet<Review> Reviews { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.HasDefaultSchema("wildway");

            // Mapare explicita
            modelBuilder.Entity<Trail>().ToTable("trails");

            // Mapam coloana geom ca LineString
            modelBuilder.Entity<Trail>()
                .Property(t => t.Geom)
                .HasColumnType("geometry (LineString, 4326)");
        }
    }
}