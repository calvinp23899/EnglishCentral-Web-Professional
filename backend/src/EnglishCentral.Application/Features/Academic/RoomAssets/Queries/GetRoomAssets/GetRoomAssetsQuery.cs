using EnglishCentral.Application.Features.Academic.RoomAssets.DTOs;
using EnglishCentral.Shared.Results;
using MediatR;

namespace EnglishCentral.Application.Features.Academic.RoomAssets.Queries.GetRoomAssets;

public sealed record GetRoomAssetsQuery(long RoomId) : IRequest<Result<IReadOnlyList<RoomAssetResponse>>>;
