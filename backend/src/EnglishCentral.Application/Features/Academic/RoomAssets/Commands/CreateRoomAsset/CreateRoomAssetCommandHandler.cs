using EnglishCentral.Application.Features.Academic.RoomAssets.DTOs;
using EnglishCentral.Application.Interfaces;
using EnglishCentral.Application.Interfaces.Academic;
using EnglishCentral.Domain.Entities.Academic;
using EnglishCentral.Shared.Results;
using MediatR;

namespace EnglishCentral.Application.Features.Academic.RoomAssets.Commands.CreateRoomAsset;

public sealed class CreateRoomAssetCommandHandler : IRequestHandler<CreateRoomAssetCommand, Result<RoomAssetResponse>>
{
    private readonly IGenericRepository<RoomAsset> _repository;
    private readonly IAcademicRepository<Room> _roomRepository;

    public CreateRoomAssetCommandHandler(IGenericRepository<RoomAsset> repository, IAcademicRepository<Room> roomRepository)
    {
        _repository = repository;
        _roomRepository = roomRepository;
    }

    public async Task<Result<RoomAssetResponse>> Handle(CreateRoomAssetCommand request, CancellationToken ct)
    {
        if (await _roomRepository.GetByIdAsync(request.RoomId, ct) is null)
            return Result<RoomAssetResponse>.Failure("Room is not found.", 404);

        var asset = new RoomAsset
        {
            RoomId = request.RoomId,
            Name = request.Name.Trim(),
            Quantity = request.Quantity,
            Notes = request.Notes?.Trim()
        };

        await _repository.AddAsync(asset, ct);
        return Result<RoomAssetResponse>.Success(asset.ToResponse(), 201);
    }
}
