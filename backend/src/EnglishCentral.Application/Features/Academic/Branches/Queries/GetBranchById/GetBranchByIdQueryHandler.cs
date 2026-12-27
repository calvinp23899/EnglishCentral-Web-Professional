using EnglishCentral.Application.Features.Academic.Branches.DTOs;
using EnglishCentral.Application.Interfaces.Academic;
using EnglishCentral.Domain.Entities.Academic;
using EnglishCentral.Shared.Results;
using MediatR;

namespace EnglishCentral.Application.Features.Academic.Branches.Queries.GetBranchById;

public sealed class GetBranchByIdQueryHandler : IRequestHandler<GetBranchByIdQuery, Result<BranchResponse>>
{
    private readonly IAcademicRepository<Branch> _repository;

    public GetBranchByIdQueryHandler(IAcademicRepository<Branch> repository) => _repository = repository;

    public async Task<Result<BranchResponse>> Handle(GetBranchByIdQuery request, CancellationToken ct)
    {
        var branch = await _repository.GetByIdAsync(request.Id, ct);
        return branch is null
            ? Result<BranchResponse>.Failure("Branch is not found.", 404)
            : Result<BranchResponse>.Success(branch.ToResponse());
    }
}
