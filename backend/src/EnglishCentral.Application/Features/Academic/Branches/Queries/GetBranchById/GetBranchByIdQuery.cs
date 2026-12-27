using EnglishCentral.Application.Features.Academic.Branches.DTOs;
using EnglishCentral.Shared.Results;
using MediatR;

namespace EnglishCentral.Application.Features.Academic.Branches.Queries.GetBranchById;

public sealed record GetBranchByIdQuery(long Id) : IRequest<Result<BranchResponse>>;
