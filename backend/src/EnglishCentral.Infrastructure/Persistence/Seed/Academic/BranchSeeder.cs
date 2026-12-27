using EnglishCentral.Domain.Entities.Academic;
using EnglishCentral.Infrastructure.Persistence.Context;
using EnglishCentral.Shared.Constants;
using Microsoft.EntityFrameworkCore;

namespace EnglishCentral.Infrastructure.Persistence.Seed.Academic;

internal static class BranchSeeder
{
    private const string DefaultBranchCode = "CS1";
    private const string OnlineBranchCode = "CS_ONLINE";

    public static async Task SeedAsync(ApplicationDbContext context)
    {
        var defaultBranch = await context.Branches.FirstOrDefaultAsync(x => x.Code == DefaultBranchCode);
        if (defaultBranch is null)
        {
            await context.Branches.AddAsync(new Branch
            {
                Code = DefaultBranchCode,
                Name = "Cơ sở 1",
                IsActive = true,
                IsSystemDefault = true,
                CreatedBy = SystemDefault.DefaultSystemNumber
            });
        }
        else if (!defaultBranch.IsSystemDefault)
        {
            defaultBranch.IsSystemDefault = true;
        }

        if (!await context.Branches.AnyAsync(x => x.Code == OnlineBranchCode))
        {
            await context.Branches.AddAsync(new Branch
            {
                Code = OnlineBranchCode,
                Name = "CS Online",
                IsActive = true,
                IsSystemDefault = true,
                CreatedBy = SystemDefault.DefaultSystemNumber
            });
        }

        await context.SaveChangesAsync();
    }
}
