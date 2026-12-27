using EnglishCentral.Application.Features.Academic.RoomAssets.DTOs;
using EnglishCentral.Application.Interfaces;
using EnglishCentral.Domain.Entities.Academic;
using EnglishCentral.Shared.Results;
using MediatR;

namespace EnglishCentral.Application.Features.Academic.RoomAssets.Queries.GetRoomAssets;

public sealed class GetRoomAssetsQueryHandler : IRequestHandler<GetRoomAssetsQuery, Result<IReadOnlyList<RoomAssetResponse>>>
{
    private readonly IGenericRepository<RoomAsset> _repository;

    public GetRoomAssetsQueryHandler(IGenericRepository<RoomAsset> repository) => _repository = repository;

    public async Task<Result<IReadOnlyList<RoomAssetResponse>>> Handle(GetRoomAssetsQuery request, CancellationToken ct)
    {
        var assets = await _repository.ListAsync(
            x => x.RoomId == request.RoomId,
            ct,
            orderBy: x => x.OrderBy(a => a.Name));

        return Result<IReadOnlyList<RoomAssetResponse>>.Success(
            assets.Select(x => x.ToResponse()).ToList());
    }
}
