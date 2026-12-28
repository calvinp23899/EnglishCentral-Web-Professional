using EnglishCentral.Application.Features.Academic.ClassSchedules.DTOs;
using EnglishCentral.Application.Interfaces.Academic;
using EnglishCentral.Domain.Entities.Academic;
using EnglishCentral.Shared.Results;
using MediatR;

namespace EnglishCentral.Application.Features.Academic.ClassSchedules.Queries.GetClassSchedulesByUserId;

public sealed class GetClassSchedulesByUserIdQueryHandler
    : IRequestHandler<GetClassSchedulesByUserIdQuery, Result<IReadOnlyList<ClassScheduleResponse>>>
{
    private readonly IAcademicRepository<ClassSchedule> _repository;

    public GetClassSchedulesByUserIdQueryHandler(IAcademicRepository<ClassSchedule> repository)
    {
        _repository = repository;
    }

    public async Task<Result<IReadOnlyList<ClassScheduleResponse>>> Handle(
        GetClassSchedulesByUserIdQuery request,
        CancellationToken ct)
    {
        var query = _repository.Query()
            .Where(x => x.Class.Teacher.UserId == request.UserId);

        if (request.Date.HasValue)
        {
            var date = request.Date.Value;
            query = query.Where(x => x.EffectiveFrom <= date
                && x.EffectiveTo >= date
                && x.DayOfWeek == date.DayOfWeek);
        }
        else if (request.FromDate.HasValue || request.ToDate.HasValue)
        {
            var fromDate = request.FromDate ?? request.ToDate!.Value;
            var toDate = request.ToDate ?? request.FromDate!.Value;
            query = query.Where(x => x.EffectiveFrom <= toDate
                && x.EffectiveTo >= fromDate);
        }

        query = query.OrderBy(x => x.DayOfWeek).ThenBy(x => x.StartTime);

        var schedules = await _repository.ListAsync(_ => query, ct);
        var items = schedules.Select(x => x.ToResponse()).ToList();

        return Result<IReadOnlyList<ClassScheduleResponse>>.Success(items);
    }
}
