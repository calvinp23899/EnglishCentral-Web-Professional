using EnglishCentral.Application.Features.Academic.Branches.DTOs;
using EnglishCentral.Application.Interfaces.Academic;
using EnglishCentral.Domain.Entities.Academic;
using EnglishCentral.Shared.Common.PaginationHelpers;
using EnglishCentral.Shared.Results;
using MediatR;

namespace EnglishCentral.Application.Features.Academic.Branches.Queries.GetBranches;

public sealed class GetBranchesQueryHandler : IRequestHandler<GetBranchesQuery, Result<PagedResult<BranchResponse>>>
{
    private readonly IAcademicRepository<Branch> _repository;

    public GetBranchesQueryHandler(IAcademicRepository<Branch> repository) => _repository = repository;

    public async Task<Result<PagedResult<BranchResponse>>> Handle(GetBranchesQuery request, CancellationToken ct)
    {
        var branches = await _repository.ListAsync(q => q, ct);
        var query = branches.AsEnumerable();
        if (!string.IsNullOrWhiteSpace(request.Keyword))
        {
            var keyword = request.Keyword.Trim();
            query = query.Where(x => x.Code.Contains(keyword, StringComparison.OrdinalIgnoreCase)
                || x.Name.Contains(keyword, StringComparison.OrdinalIgnoreCase));
        }
        if (request.IsActive.HasValue)
            query = query.Where(x => x.IsActive == request.IsActive.Value);

        var total = query.Count();
        var items = query.OrderByDescending(x => x.Id)
            .Skip((request.Page - 1) * request.PageSize)
            .Take(request.PageSize)
            .Select(x => x.ToResponse())
            .ToList();

        return Result<PagedResult<BranchResponse>>.Success(
            PagedResult<BranchResponse>.Create(items, request.Page, request.PageSize, total));
    }
}
