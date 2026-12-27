using EnglishCentral.Application.Features.Academic.Branches.DTOs;
using EnglishCentral.Shared.Common.PaginationHelpers;
using EnglishCentral.Shared.Results;
using MediatR;

namespace EnglishCentral.Application.Features.Academic.Branches.Queries.GetBranches;

public sealed record GetBranchesQuery : IRequest<Result<PagedResult<BranchResponse>>>
{
    public int Page { get; init; } = 1;
    public int PageSize { get; init; } = 20;
    public string? Keyword { get; init; }
    public bool? IsActive { get; init; }
}
