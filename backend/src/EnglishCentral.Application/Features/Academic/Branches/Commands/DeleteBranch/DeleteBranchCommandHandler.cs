using EnglishCentral.Application.Interfaces.Academic;
using EnglishCentral.Domain.Entities.Academic;
using EnglishCentral.Shared.Results;
using MediatR;

namespace EnglishCentral.Application.Features.Academic.Branches.Commands.DeleteBranch;

public sealed class DeleteBranchCommandHandler : IRequestHandler<DeleteBranchCommand, Result<bool>>
{
    private readonly IAcademicRepository<Branch> _repository;

    public DeleteBranchCommandHandler(IAcademicRepository<Branch> repository) => _repository = repository;

    public async Task<Result<bool>> Handle(DeleteBranchCommand request, CancellationToken ct)
    {
        var branch = await _repository.GetByIdAsync(request.Id, ct);
        if (branch is null)
            return Result<bool>.Failure("Branch is not found.", 404);
        if (branch.IsSystemDefault)
            return Result<bool>.Failure("System default branch cannot be deleted.", 409);

        branch.IsDeleted = true;
        branch.DeletedAt = DateTimeOffset.UtcNow;
        branch.UpdatedAt = DateTimeOffset.UtcNow;
        return Result<bool>.Success(true);
    }
}
