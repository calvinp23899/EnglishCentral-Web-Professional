using EnglishCentral.Application.Features.Academic.RoomAssets.DTOs;
using EnglishCentral.Shared.Results;
using MediatR;

namespace EnglishCentral.Application.Features.Academic.RoomAssets.Commands.UpdateRoomAsset;

public sealed record UpdateRoomAssetCommand(
    long RoomId,
    long Id,
    string Name,
    int Quantity,
    string? Notes) : IRequest<Result<RoomAssetResponse>>;
