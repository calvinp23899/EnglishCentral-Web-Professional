using EnglishCentral.Shared.Results;
using MediatR;

namespace EnglishCentral.Application.Features.Academic.RoomAssets.Commands.DeleteRoomAsset;

public sealed record DeleteRoomAssetCommand(long RoomId, long Id) : IRequest<Result<bool>>;
