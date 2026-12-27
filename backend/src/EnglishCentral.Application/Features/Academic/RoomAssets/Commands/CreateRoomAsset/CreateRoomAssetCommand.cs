using EnglishCentral.Application.Features.Academic.RoomAssets.DTOs;
using EnglishCentral.Shared.Results;
using MediatR;

namespace EnglishCentral.Application.Features.Academic.RoomAssets.Commands.CreateRoomAsset;

public sealed record CreateRoomAssetCommand(
    long RoomId,
    string Name,
    int Quantity,
    string? Notes) : IRequest<Result<RoomAssetResponse>>;
