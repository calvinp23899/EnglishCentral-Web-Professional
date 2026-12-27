using EnglishCentral.Application.Features.Academic.Branches.DTOs;
using EnglishCentral.Shared.Results;
using MediatR;

namespace EnglishCentral.Application.Features.Academic.Branches.Commands.UpdateBranch;

public sealed record UpdateBranchCommand(
    long Id,
    string Code,
    string Name,
    string? Address,
    string? PhoneNumber,
    bool IsActive) : IRequest<Result<BranchResponse>>;
