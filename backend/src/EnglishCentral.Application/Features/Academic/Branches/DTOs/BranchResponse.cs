using EnglishCentral.Domain.Entities.Academic;

namespace EnglishCentral.Application.Features.Academic.Branches.DTOs;

public sealed record BranchResponse(
    Guid PublicId,
    long Id,
    string Code,
    string Name,
    string? Address,
    string? PhoneNumber,
    bool IsActive,
    bool IsSystemDefault,
    DateTimeOffset CreatedAt,
    DateTimeOffset? UpdatedAt);

public static class BranchMapping
{
    public static BranchResponse ToResponse(this Branch branch) => new(
        branch.PublicId,
        branch.Id,
        branch.Code,
        branch.Name,
        branch.Address,
        branch.PhoneNumber,
        branch.IsActive,
        branch.IsSystemDefault,
        branch.CreatedAt,
        branch.UpdatedAt);
}
