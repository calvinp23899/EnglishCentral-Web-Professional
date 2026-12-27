using EnglishCentral.Application.Features.Academic.Branches.DTOs;
using EnglishCentral.Application.Interfaces.Academic;
using EnglishCentral.Domain.Entities.Academic;
using EnglishCentral.Shared.Results;
using MediatR;

namespace EnglishCentral.Application.Features.Academic.Branches.Commands.UpdateBranch;

public sealed class UpdateBranchCommandHandler : IRequestHandler<UpdateBranchCommand, Result<BranchResponse>>
{
    private readonly IAcademicRepository<Branch> _repository;

    public UpdateBranchCommandHandler(IAcademicRepository<Branch> repository) => _repository = repository;

    public async Task<Result<BranchResponse>> Handle(UpdateBranchCommand request, CancellationToken ct)
    {
        var branch = await _repository.GetByIdAsync(request.Id, ct);
        if (branch is null)
            return Result<BranchResponse>.Failure("Branch is not found.", 404);

        var code = request.Code.Trim();
        if (await _repository.ExistsAsync(x => x.Id != request.Id && x.Code == code, ct))
            return Result<BranchResponse>.Failure("Branch code already exists.", 409);

        branch.Code = code;
        branch.Name = request.Name.Trim();
        branch.Address = request.Address?.Trim();
        branch.PhoneNumber = request.PhoneNumber?.Trim();
        branch.IsActive = request.IsActive;
        branch.UpdatedAt = DateTimeOffset.UtcNow;

        return Result<BranchResponse>.Success(branch.ToResponse());
    }
}
