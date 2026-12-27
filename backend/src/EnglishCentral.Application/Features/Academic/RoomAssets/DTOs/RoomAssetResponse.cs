using EnglishCentral.Domain.Entities.Academic;

namespace EnglishCentral.Application.Features.Academic.RoomAssets.DTOs;

public sealed record RoomAssetResponse(long Id, long RoomId, string Name, int Quantity, string? Notes);

public static class RoomAssetMapping
{
    public static RoomAssetResponse ToResponse(this RoomAsset asset) =>
        new(asset.Id, asset.RoomId, asset.Name, asset.Quantity, asset.Notes);
}
