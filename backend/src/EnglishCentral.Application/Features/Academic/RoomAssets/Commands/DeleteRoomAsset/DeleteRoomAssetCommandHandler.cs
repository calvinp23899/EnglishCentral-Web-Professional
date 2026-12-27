using EnglishCentral.Application.Interfaces;
using EnglishCentral.Domain.Entities.Academic;
using EnglishCentral.Shared.Results;
using MediatR;

namespace EnglishCentral.Application.Features.Academic.RoomAssets.Commands.DeleteRoomAsset;

public sealed class DeleteRoomAssetCommandHandler : IRequestHandler<DeleteRoomAssetCommand, Result<bool>>
{
    private readonly IGenericRepository<RoomAsset> _repository;

    public DeleteRoomAssetCommandHandler(IGenericRepository<RoomAsset> repository) => _repository = repository;

    public async Task<Result<bool>> Handle(DeleteRoomAssetCommand request, CancellationToken ct)
    {
        var asset = await _repository.GetByIdAsync(request.Id, ct);
        if (asset is null || asset.RoomId != request.RoomId)
            return Result<bool>.Failure("Room asset is not found.", 404);

        _repository.SoftDelete(asset);
        return Result<bool>.Success(true);
    }
}
