using EnglishCentral.Application.Features.Dashboard.AdminDashboard.Queries.GetOverview;
using EnglishCentral.Infrastructure.Authorization;
using EnglishCentral.Shared.Constants;
using MediatR;
using Microsoft.AspNetCore.Mvc;

namespace EnglishCentral.API.Controllers.AdminDashboard;

[Route("api/admin-dashboard")]
[ApiController]
    [HasPermission(SystemPermissions.AdminDashboardRead)]
public sealed class AdminDashboardController : ControllerBase
{
    private readonly IMediator _mediator;

    public AdminDashboardController(IMediator mediator)
    {
        _mediator = mediator;
    }

    [HttpGet("overview")]
    public async Task<IActionResult> GetOverview([FromQuery] int? year, CancellationToken ct)
    {
        var result = await _mediator.Send(new GetAdminDashboardOverviewQuery(year), ct);
        return Ok(result);
    }
}
