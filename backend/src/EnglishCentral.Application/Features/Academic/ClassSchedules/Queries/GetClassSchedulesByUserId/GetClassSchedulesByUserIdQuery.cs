using EnglishCentral.Application.Features.Academic.ClassSchedules.DTOs;
using EnglishCentral.Shared.Results;
using FluentValidation;
using MediatR;

namespace EnglishCentral.Application.Features.Academic.ClassSchedules.Queries.GetClassSchedulesByUserId;

public sealed record GetClassSchedulesByUserIdQuery(
    long UserId,
    DateOnly? Date = null,
    DateOnly? FromDate = null,
    DateOnly? ToDate = null)
    : IRequest<Result<IReadOnlyList<ClassScheduleResponse>>>;

public sealed class GetClassSchedulesByUserIdQueryValidator
    : AbstractValidator<GetClassSchedulesByUserIdQuery>
{
    public GetClassSchedulesByUserIdQueryValidator()
    {
        RuleFor(x => x.UserId).GreaterThan(0);
        RuleFor(x => x.Date)
            .Null()
            .When(x => x.FromDate.HasValue || x.ToDate.HasValue)
            .WithMessage("Date cannot be combined with FromDate or ToDate.");
        RuleFor(x => x.FromDate)
            .NotNull()
            .When(x => x.ToDate.HasValue);
        RuleFor(x => x.ToDate)
            .GreaterThanOrEqualTo(x => x.FromDate!.Value)
            .When(x => x.FromDate.HasValue && x.ToDate.HasValue);
    }
}
