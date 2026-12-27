using EnglishCentral.Application.Features.Academic.Branches.DTOs;
using EnglishCentral.Shared.Results;
using MediatR;

namespace EnglishCentral.Application.Features.Academic.Branches.Commands.CreateBranch;

public sealed record CreateBranchCommand(
    string Name,
    string? Address,
    string? PhoneNumber,
    bool IsActive = true) : IRequest<Result<BranchResponse>>;
