using EnglishCentral.Application.Features.Academic.Branches.Commands.CreateBranch;
using EnglishCentral.Application.Features.Academic.Branches.Commands.DeleteBranch;
using EnglishCentral.Application.Features.Academic.Branches.Commands.UpdateBranch;
using EnglishCentral.Application.Features.Academic.Branches.Queries.GetBranchById;
using EnglishCentral.Application.Features.Academic.Branches.Queries.GetBranches;
using EnglishCentral.Infrastructure.Authorization;
using EnglishCentral.Shared.Constants;
using MediatR;
using Microsoft.AspNetCore.Mvc;

namespace EnglishCentral.API.Controllers.Admin.Academic;

[Route("api/admin/academic/branches")]
[ApiController]
public sealed class BranchesController : AdminBaseController
{
    private readonly IMediator _mediator;
    public BranchesController(IMediator mediator) => _mediator = mediator;

    [HttpGet("get-list")]
    [HasPermission(SystemPermissions.BranchRead)]
    public async Task<IActionResult> GetList([FromQuery] GetBranchesQuery query, CancellationToken ct)
    {
        var result = await _mediator.Send(query, ct);
        return StatusCode(result.StatusCode, result);
    }

    [HttpGet("{id:long}/get-by-id")]
    [HasPermission(SystemPermissions.BranchRead)]
    public async Task<IActionResult> GetById(long id, CancellationToken ct)
    {
        var result = await _mediator.Send(new GetBranchByIdQuery(id), ct);
        return StatusCode(result.StatusCode, result);
    }

    [HttpPost("insert")]
    [HasPermission(SystemPermissions.BranchCreate)]
    public async Task<IActionResult> Create(CreateBranchCommand command, CancellationToken ct)
    {
        var result = await _mediator.Send(command, ct);
        return StatusCode(result.StatusCode, result);
    }

    [HttpPut("{id:long}/update")]
    [HasPermission(SystemPermissions.BranchUpdate)]
    public async Task<IActionResult> Update(long id, UpdateBranchCommand command, CancellationToken ct)
    {
        var result = await _mediator.Send(command with { Id = id }, ct);
        return StatusCode(result.StatusCode, result);
    }

    [HttpDelete("{id:long}/delete")]
    [HasPermission(SystemPermissions.BranchDelete)]
    public async Task<IActionResult> Delete(long id, CancellationToken ct)
    {
        var result = await _mediator.Send(new DeleteBranchCommand(id), ct);
        return StatusCode(result.StatusCode, result);
    }
}
