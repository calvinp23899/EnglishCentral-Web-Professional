using EnglishCentral.Application.Features.Academic.Branches.DTOs;
using EnglishCentral.Application.Interfaces.Academic;
using EnglishCentral.Domain.Entities.Academic;
using EnglishCentral.Shared.Results;
using EnglishCentral.Shared.Utilities;
using MediatR;

namespace EnglishCentral.Application.Features.Academic.Branches.Commands.CreateBranch;

public sealed class CreateBranchCommandHandler : IRequestHandler<CreateBranchCommand, Result<BranchResponse>>
{
    private readonly IAcademicRepository<Branch> _repository;

    public CreateBranchCommandHandler(IAcademicRepository<Branch> repository) => _repository = repository;

    public async Task<Result<BranchResponse>> Handle(CreateBranchCommand request, CancellationToken ct)
    {
        var code = request.Name.ConvertNameToCode();
        if (await _repository.ExistsAsync(x => x.Code == code, ct))
            return Result<BranchResponse>.Failure("Branch code already exists.", 409);

        var branch = new Branch
        {
            Code = code,
            Name = request.Name.Trim(),
            Address = request.Address?.Trim(),
            PhoneNumber = request.PhoneNumber?.Trim(),
            IsActive = true
        };

        await _repository.AddAsync(branch, ct);
        return Result<BranchResponse>.Success(branch.ToResponse(), 201);
    }
}
