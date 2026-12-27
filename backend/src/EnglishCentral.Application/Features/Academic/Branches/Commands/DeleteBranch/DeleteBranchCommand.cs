using EnglishCentral.Shared.Results;
using MediatR;

namespace EnglishCentral.Application.Features.Academic.Branches.Commands.DeleteBranch;

public sealed record DeleteBranchCommand(long Id) : IRequest<Result<bool>>;
