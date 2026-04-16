using Microsoft.EntityFrameworkCore;
using StoreApi.Models;

namespace StoreApi.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Product> Products => Set<Product>();
        public DbSet<Category> Categories => Set<Category>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Category>(entity =>
            {
                entity.HasIndex(c => c.Slug).IsUnique();
                entity.Property(c => c.Name).HasMaxLength(100);
                entity.Property(c => c.Slug).HasMaxLength(100);
            });

            modelBuilder.Entity<Product>(entity =>
            {
                entity.HasIndex(p => p.Slug).IsUnique();
                entity.Property(p => p.Name).HasMaxLength(200);
                entity.Property(p => p.Slug).HasMaxLength(200);
                entity.Property(p => p.Price).HasColumnType("decimal(18,2)");

                entity.HasOne(p => p.Category)
                      .WithMany(c => c.Products)
                      .HasForeignKey(p => p.CategoryId)
                      .OnDelete(DeleteBehavior.Cascade);
            });

            // Seed data
            modelBuilder.Entity<Category>().HasData(
                new Category { Id = 1, Name = "Tops", Slug = "tops" },
                new Category { Id = 2, Name = "Bottoms", Slug = "bottoms" },
                new Category { Id = 3, Name = "Outerwear", Slug = "outerwear" },
                new Category { Id = 4, Name = "Dresses", Slug = "dresses" },
                new Category { Id = 5, Name = "Accessories", Slug = "accessories" }
            );

            modelBuilder.Entity<Product>().HasData(
                new Product { Id = 1, Name = "Classic Cotton Tee", Slug = "classic-cotton-tee", Description = "Soft, breathable organic cotton t-shirt in a relaxed fit.", Price = 45.00m, ImageUrl = "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600", CategoryId = 1 },
                new Product { Id = 2, Name = "Linen Wide Pants", Slug = "linen-wide-pants", Description = "Flowing linen trousers with an elastic waist for effortless comfort.", Price = 89.00m, ImageUrl = "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600", CategoryId = 2 },
                new Product { Id = 3, Name = "Wool Blend Coat", Slug = "wool-blend-coat", Description = "Timeless overcoat crafted from premium wool blend fabric.", Price = 245.00m, ImageUrl = "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600", CategoryId = 3 },
                new Product { Id = 4, Name = "Cashmere Sweater", Slug = "cashmere-sweater", Description = "Luxuriously soft cashmere knit in a classic crew neck silhouette.", Price = 195.00m, ImageUrl = "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600", CategoryId = 1 },
                new Product { Id = 5, Name = "Relaxed Denim", Slug = "relaxed-denim", Description = "High-waisted vintage-wash denim with a comfortable straight leg.", Price = 120.00m, ImageUrl = "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600", CategoryId = 2 },
                new Product { Id = 6, Name = "Silk Blouse", Slug = "silk-blouse", Description = "Elegant silk blouse with subtle draping and mother-of-pearl buttons.", Price = 165.00m, ImageUrl = "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=600", CategoryId = 1 },
                new Product { Id = 7, Name = "Merino Wool Cardigan", Slug = "merino-wool-cardigan", Description = "Lightweight merino cardigan perfect for layering.", Price = 135.00m, ImageUrl = "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600", CategoryId = 1 },
                new Product { Id = 8, Name = "Pleated Midi Skirt", Slug = "pleated-midi-skirt", Description = "Feminine pleated skirt with an elegant drape and hidden side zipper.", Price = 98.00m, ImageUrl = "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600", CategoryId = 2 },
                new Product { Id = 9, Name = "Leather Jacket", Slug = "leather-jacket", Description = "Classic leather moto jacket with silver hardware.", Price = 395.00m, ImageUrl = "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600", CategoryId = 3 },
                new Product { Id = 10, Name = "Striped Linen Shirt", Slug = "striped-linen-shirt", Description = "Relaxed linen shirt with classic stripes.", Price = 78.00m, ImageUrl = "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600", CategoryId = 1 },
                new Product { Id = 11, Name = "Tailored Trousers", Slug = "tailored-trousers", Description = "Perfectly tailored wool trousers with a modern slim fit.", Price = 145.00m, ImageUrl = "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600", CategoryId = 2 },
                new Product { Id = 12, Name = "Wrap Dress", Slug = "wrap-dress", Description = "Versatile wrap dress in a flowing fabric with a flattering silhouette.", Price = 168.00m, ImageUrl = "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600", CategoryId = 4 },
                new Product { Id = 13, Name = "Trench Coat", Slug = "trench-coat", Description = "Iconic double-breasted trench with belted waist.", Price = 285.00m, ImageUrl = "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600", CategoryId = 3 },
                new Product { Id = 14, Name = "Turtleneck Sweater", Slug = "turtleneck-sweater", Description = "Cozy ribbed turtleneck in soft merino blend.", Price = 88.00m, ImageUrl = "https://images.unsplash.com/photo-1617127365659-c47fa864b8bc?w=600", CategoryId = 1 },
                new Product { Id = 15, Name = "Linen Shorts", Slug = "linen-shorts", Description = "High-waisted linen shorts with a comfortable fit.", Price = 65.00m, ImageUrl = "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600", CategoryId = 2 },
                new Product { Id = 16, Name = "Maxi Dress", Slug = "maxi-dress", Description = "Floor-length dress with delicate print and empire waist.", Price = 185.00m, ImageUrl = "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600", CategoryId = 4 },
                new Product { Id = 17, Name = "Button-Down Shirt", Slug = "button-down-shirt", Description = "Crisp cotton poplin shirt with a classic collar.", Price = 72.00m, ImageUrl = "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600", CategoryId = 1 },
                new Product { Id = 18, Name = "Midi Slip Dress", Slug = "midi-slip-dress", Description = "Elegant silk slip dress with adjustable straps.", Price = 158.00m, ImageUrl = "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600", CategoryId = 4 },
                new Product { Id = 19, Name = "Cropped Blazer", Slug = "cropped-blazer", Description = "Modern cropped blazer with structured shoulders.", Price = 225.00m, ImageUrl = "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600", CategoryId = 3 }
            );
        }
    }
}
