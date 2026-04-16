using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace StoreApi.Migrations
{
    /// <inheritdoc />
    public partial class SeedData : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "Categories",
                columns: new[] { "Id", "Name", "Slug" },
                values: new object[,]
                {
                    { 1, "Electronics", "electronics" },
                    { 2, "Clothing", "clothing" },
                    { 3, "Books", "books" }
                });

            migrationBuilder.InsertData(
                table: "Products",
                columns: new[] { "Id", "CategoryId", "Description", "ImageUrl", "Name", "Price", "Slug" },
                values: new object[,]
                {
                    { 1, 1, "Ergonomic wireless mouse with USB receiver", "/images/wireless-mouse.jpg", "Wireless Mouse", 29.99m, "wireless-mouse" },
                    { 2, 1, "RGB mechanical keyboard with blue switches", "/images/mechanical-keyboard.jpg", "Mechanical Keyboard", 79.99m, "mechanical-keyboard" },
                    { 3, 2, "Soft cotton t-shirt available in multiple colors", "/images/cotton-tshirt.jpg", "Cotton T-Shirt", 19.99m, "cotton-t-shirt" },
                    { 4, 3, "Comprehensive guide to the C# programming language", "/images/csharp-in-depth.jpg", "C# in Depth", 39.99m, "csharp-in-depth" }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 1);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 2);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 3);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 4);

            migrationBuilder.DeleteData(
                table: "Categories",
                keyColumn: "Id",
                keyValue: 1);

            migrationBuilder.DeleteData(
                table: "Categories",
                keyColumn: "Id",
                keyValue: 2);

            migrationBuilder.DeleteData(
                table: "Categories",
                keyColumn: "Id",
                keyValue: 3);
        }
    }
}
