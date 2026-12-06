using EnglishCentral.Application.Features.CRM.Leads.Commands.CreateLead;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace EnglishCentral.API.Controllers.Public.CRM
{
    [Route("api/public/crm/leads")]
    [ApiController]
    [AllowAnonymous]
    public class LeadsController : ControllerBase
    {
        private const long WebsiteContactLeadSourceId = 1;
        private const long DefaultAssignedToUserId = 1;

        private readonly IMediator _mediator;

        public LeadsController(IMediator mediator)
        {
            _mediator = mediator;
        }

        [HttpPost("insert")]
        public async Task<IActionResult> Create(
            [FromBody] CreatePublicLeadRequest request,
            CancellationToken ct)
        {
            var result = await _mediator.Send(
                new CreateLeadCommand(
                    request.FullName,
                    request.PhoneNumber,
                    request.Email,
                    WebsiteContactLeadSourceId,
                    DefaultAssignedToUserId,
                    request.InterestedCourseId,
                    request.DemandNote,
                    request.UtmSource,
                    request.UtmMedium,
                    request.UtmCampaign,
                    request.ReferrerUrl,
                    request.LandingPageUrl,
                    request.NextFollowUpAt),
                ct);

            return StatusCode(result.StatusCode, result);
        }
    }

    public sealed record CreatePublicLeadRequest(
        string FullName,
        string PhoneNumber,
        string? Email,
        long? InterestedCourseId,
        string? DemandNote,
        string? UtmSource,
        string? UtmMedium,
        string? UtmCampaign,
        string? ReferrerUrl,
        string? LandingPageUrl,
        DateTimeOffset? NextFollowUpAt);
}
