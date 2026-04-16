using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace StoreApi.Migrations
{
    /// <inheritdoc />
    public partial class UpdateSeedData : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Categories",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "Name", "Slug" },
                values: new object[] { "Tops", "tops" });

            migrationBuilder.UpdateData(
                table: "Categories",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "Name", "Slug" },
                values: new object[] { "Bottoms", "bottoms" });

            migrationBuilder.UpdateData(
                table: "Categories",
                keyColumn: "Id",
                keyValue: 3,
                columns: new[] { "Name", "Slug" },
                values: new object[] { "Outerwear", "outerwear" });

            migrationBuilder.InsertData(
                table: "Categories",
                columns: new[] { "Id", "Name", "Slug" },
                values: new object[,]
                {
                    { 4, "Dresses", "dresses" },
                    { 5, "Accessories", "accessories" }
                });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "Description", "ImageUrl", "Name", "Price", "Slug" },
                values: new object[] { "Soft, breathable organic cotton t-shirt in a relaxed fit.", "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600", "Classic Cotton Tee", 45.00m, "classic-cotton-tee" });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "CategoryId", "Description", "ImageUrl", "Name", "Price", "Slug" },
                values: new object[] { 2, "Flowing linen trousers with an elastic waist for effortless comfort.", "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600", "Linen Wide Pants", 89.00m, "linen-wide-pants" });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 3,
                columns: new[] { "CategoryId", "Description", "ImageUrl", "Name", "Price", "Slug" },
                values: new object[] { 3, "Timeless overcoat crafted from premium wool blend fabric.", "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600", "Wool Blend Coat", 245.00m, "wool-blend-coat" });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 4,
                columns: new[] { "CategoryId", "Description", "ImageUrl", "Name", "Price", "Slug" },
                values: new object[] { 1, "Luxuriously soft cashmere knit in a classic crew neck silhouette.", "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600", "Cashmere Sweater", 195.00m, "cashmere-sweater" });

            migrationBuilder.InsertData(
                table: "Products",
                columns: new[] { "Id", "CategoryId", "Description", "ImageUrl", "Name", "Price", "Slug" },
                values: new object[,]
                {
                    { 5, 2, "High-waisted vintage-wash denim with a comfortable straight leg.", "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600", "Relaxed Denim", 120.00m, "relaxed-denim" },
                    { 6, 1, "Elegant silk blouse with subtle draping and mother-of-pearl buttons.", "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=600", "Silk Blouse", 165.00m, "silk-blouse" },
                    { 7, 1, "Lightweight merino cardigan perfect for layering.", "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600", "Merino Wool Cardigan", 135.00m, "merino-wool-cardigan" },
                    { 8, 2, "Feminine pleated skirt with an elegant drape and hidden side zipper.", "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600", "Pleated Midi Skirt", 98.00m, "pleated-midi-skirt" },
                    { 9, 3, "Classic leather moto jacket with silver hardware.", "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600", "Leather Jacket", 395.00m, "leather-jacket" },
                    { 10, 1, "Relaxed linen shirt with classic stripes.", "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600", "Striped Linen Shirt", 78.00m, "striped-linen-shirt" },
                    { 11, 2, "Perfectly tailored wool trousers with a modern slim fit.", "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600", "Tailored Trousers", 145.00m, "tailored-trousers" },
                    { 13, 3, "Iconic double-breasted trench with belted waist.", "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600", "Trench Coat", 285.00m, "trench-coat" },
                    { 14, 1, "Cozy ribbed turtleneck in soft merino blend.", "https://images.unsplash.com/photo-1617127365659-c47fa864b8bc?w=600", "Turtleneck Sweater", 88.00m, "turtleneck-sweater" },
                    { 15, 2, "High-waisted linen shorts with a comfortable fit.", "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600", "Linen Shorts", 65.00m, "linen-shorts" },
                    { 17, 1, "Crisp cotton poplin shirt with a classic collar.", "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600", "Button-Down Shirt", 72.00m, "button-down-shirt" },
                    { 19, 3, "Modern cropped blazer with structured shoulders.", "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600", "Cropped Blazer", 225.00m, "cropped-blazer" },
                    { 12, 4, "Versatile wrap dress in a flowing fabric with a flattering silhouette.", "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600", "Wrap Dress", 168.00m, "wrap-dress" },
                    { 16, 4, "Floor-length dress with delicate print and empire waist.", "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600", "Maxi Dress", 185.00m, "maxi-dress" },
                    { 18, 4, "Elegant silk slip dress with adjustable straps.", "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600", "Midi Slip Dress", 158.00m, "midi-slip-dress" }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Categories",
                keyColumn: "Id",
                keyValue: 5);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 5);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 6);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 7);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 8);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 9);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 10);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 11);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 12);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 13);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 14);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 15);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 16);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 17);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 18);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 19);

            migrationBuilder.DeleteData(
                table: "Categories",
                keyColumn: "Id",
                keyValue: 4);

            migrationBuilder.UpdateData(
                table: "Categories",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "Name", "Slug" },
                values: new object[] { "Electronics", "electronics" });

            migrationBuilder.UpdateData(
                table: "Categories",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "Name", "Slug" },
                values: new object[] { "Clothing", "clothing" });

            migrationBuilder.UpdateData(
                table: "Categories",
                keyColumn: "Id",
                keyValue: 3,
                columns: new[] { "Name", "Slug" },
                values: new object[] { "Books", "books" });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "Description", "ImageUrl", "Name", "Price", "Slug" },
                values: new object[] { "Ergonomic wireless mouse with USB receiver", "/images/wireless-mouse.jpg", "Wireless Mouse", 29.99m, "wireless-mouse" });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "CategoryId", "Description", "ImageUrl", "Name", "Price", "Slug" },
                values: new object[] { 1, "RGB mechanical keyboard with blue switches", "/images/mechanical-keyboard.jpg", "Mechanical Keyboard", 79.99m, "mechanical-keyboard" });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 3,
                columns: new[] { "CategoryId", "Description", "ImageUrl", "Name", "Price", "Slug" },
                values: new object[] { 2, "Soft cotton t-shirt available in multiple colors", "/images/cotton-tshirt.jpg", "Cotton T-Shirt", 19.99m, "cotton-t-shirt" });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 4,
                columns: new[] { "CategoryId", "Description", "ImageUrl", "Name", "Price", "Slug" },
                values: new object[] { 3, "Comprehensive guide to the C# programming language", "/images/csharp-in-depth.jpg", "C# in Depth", 39.99m, "csharp-in-depth" });
        }
    }
}
