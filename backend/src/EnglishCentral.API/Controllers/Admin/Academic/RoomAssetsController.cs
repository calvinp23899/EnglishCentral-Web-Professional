using EnglishCentral.Application.Features.Academic.RoomAssets.Commands.CreateRoomAsset;
using EnglishCentral.Application.Features.Academic.RoomAssets.Commands.DeleteRoomAsset;
using EnglishCentral.Application.Features.Academic.RoomAssets.Commands.UpdateRoomAsset;
using EnglishCentral.Application.Features.Academic.RoomAssets.Queries.GetRoomAssets;
using EnglishCentral.Infrastructure.Authorization;
using EnglishCentral.Shared.Constants;
using MediatR;
using Microsoft.AspNetCore.Mvc;

namespace EnglishCentral.API.Controllers.Admin.Academic;

[Route("api/admin/academic/rooms/{roomId:long}/assets")]
[ApiController]
public sealed class RoomAssetsController : AdminBaseController
{
    private readonly IMediator _mediator;

    public RoomAssetsController(IMediator mediator) => _mediator = mediator;

    [HttpGet("get-list")]
    [HasPermission(SystemPermissions.RoomAssetRead)]
    public async Task<IActionResult> GetList(long roomId, CancellationToken ct)
    {
        var result = await _mediator.Send(new GetRoomAssetsQuery(roomId), ct);
        return StatusCode(result.StatusCode, result);
    }

    [HttpPost("insert")]
    [HasPermission(SystemPermissions.RoomAssetCreate)]
    public async Task<IActionResult> Create(long roomId, CreateRoomAssetCommand command, CancellationToken ct)
    {
        var result = await _mediator.Send(command with { RoomId = roomId }, ct);
        return StatusCode(result.StatusCode, result);
    }

    [HttpPut("{id:long}/update")]
    [HasPermission(SystemPermissions.RoomAssetUpdate)]
    public async Task<IActionResult> Update(long roomId, long id, UpdateRoomAssetCommand command, CancellationToken ct)
    {
        var result = await _mediator.Send(command with { RoomId = roomId, Id = id }, ct);
        return StatusCode(result.StatusCode, result);
    }

    [HttpDelete("{id:long}/delete")]
    [HasPermission(SystemPermissions.RoomAssetDelete)]
    public async Task<IActionResult> Delete(long roomId, long id, CancellationToken ct)
    {
        var result = await _mediator.Send(new DeleteRoomAssetCommand(roomId, id), ct);
        return StatusCode(result.StatusCode, result);
    }
}
