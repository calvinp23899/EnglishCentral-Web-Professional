using EnglishCentral.Application.Features.Academic.RoomAssets.DTOs;
using EnglishCentral.Application.Interfaces;
using EnglishCentral.Domain.Entities.Academic;
using EnglishCentral.Shared.Results;
using MediatR;

namespace EnglishCentral.Application.Features.Academic.RoomAssets.Commands.UpdateRoomAsset;

public sealed class UpdateRoomAssetCommandHandler : IRequestHandler<UpdateRoomAssetCommand, Result<RoomAssetResponse>>
{
    private readonly IGenericRepository<RoomAsset> _repository;

    public UpdateRoomAssetCommandHandler(IGenericRepository<RoomAsset> repository) => _repository = repository;

    public async Task<Result<RoomAssetResponse>> Handle(UpdateRoomAssetCommand request, CancellationToken ct)
    {
        var asset = await _repository.GetByIdAsync(request.Id, ct);
        if (asset is null || asset.RoomId != request.RoomId)
            return Result<RoomAssetResponse>.Failure("Room asset is not found.", 404);

        asset.Name = request.Name.Trim();
        asset.Quantity = request.Quantity;
        asset.Notes = request.Notes?.Trim();
        asset.UpdatedAt = DateTimeOffset.UtcNow;
        _repository.Update(asset);

        return Result<RoomAssetResponse>.Success(asset.ToResponse());
    }
}
