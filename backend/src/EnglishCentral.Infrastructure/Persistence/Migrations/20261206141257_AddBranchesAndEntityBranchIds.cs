using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace EnglishCentral.Infrastructure.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class AddBranchesAndEntityBranchIds : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<long>(
                name: "BranchId",
                schema: "academic",
                table: "teachers",
                type: "bigint",
                nullable: true);

            migrationBuilder.AddColumn<long>(
                name: "BranchId",
                schema: "academic",
                table: "students",
                type: "bigint",
                nullable: true);

            migrationBuilder.AddColumn<long>(
                name: "BranchId",
                schema: "academic",
                table: "rooms",
                type: "bigint",
                nullable: true);

            migrationBuilder.CreateTable(
                name: "branches",
                schema: "academic",
                columns: table => new
                {
                    Id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    Code = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    Name = table.Column<string>(type: "character varying(255)", maxLength: 255, nullable: false),
                    Address = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: true),
                    PhoneNumber = table.Column<string>(type: "character varying(30)", maxLength: 30, nullable: true),
                    IsActive = table.Column<bool>(type: "boolean", nullable: false),
                    PublicId = table.Column<Guid>(type: "uuid", nullable: false),
                    CreatedAt = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: false),
                    CreatedBy = table.Column<long>(type: "bigint", nullable: true),
                    UpdatedAt = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: true),
                    UpdatedBy = table.Column<long>(type: "bigint", nullable: true),
                    DeletedAt = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: true),
                    DeletedBy = table.Column<long>(type: "bigint", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_branches", x => x.Id);
                });

            migrationBuilder.CreateIndex(
                name: "IX_teachers_BranchId",
                schema: "academic",
                table: "teachers",
                column: "BranchId");

            migrationBuilder.CreateIndex(
                name: "IX_students_BranchId",
                schema: "academic",
                table: "students",
                column: "BranchId");

            migrationBuilder.CreateIndex(
                name: "IX_rooms_BranchId",
                schema: "academic",
                table: "rooms",
                column: "BranchId");

            migrationBuilder.CreateIndex(
                name: "IX_branches_Code",
                schema: "academic",
                table: "branches",
                column: "Code",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_branches_IsActive",
                schema: "academic",
                table: "branches",
                column: "IsActive");

            migrationBuilder.CreateIndex(
                name: "IX_branches_PublicId",
                schema: "academic",
                table: "branches",
                column: "PublicId",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "branches",
                schema: "academic");

            migrationBuilder.DropIndex(
                name: "IX_teachers_BranchId",
                schema: "academic",
                table: "teachers");

            migrationBuilder.DropIndex(
                name: "IX_students_BranchId",
                schema: "academic",
                table: "students");

            migrationBuilder.DropIndex(
                name: "IX_rooms_BranchId",
                schema: "academic",
                table: "rooms");

            migrationBuilder.DropColumn(
                name: "BranchId",
                schema: "academic",
                table: "teachers");

            migrationBuilder.DropColumn(
                name: "BranchId",
                schema: "academic",
                table: "students");

            migrationBuilder.DropColumn(
                name: "BranchId",
                schema: "academic",
                table: "rooms");
        }
    }
}
