using EnglishCentral.Application.Interfaces.Academic;
using EnglishCentral.Domain.Entities.Academic;
using MediatR;

namespace EnglishCentral.Application.Features.Dashboard.AdminDashboard.Queries.GetOverview;

public sealed record GetAdminDashboardOverviewQuery(int? Year = null)
    : IRequest<AdminDashboardOverviewResponse>;

public sealed class GetAdminDashboardOverviewQueryHandler
    : IRequestHandler<GetAdminDashboardOverviewQuery, AdminDashboardOverviewResponse>
{
    private readonly IAcademicRepository<Student> _studentRepository;
    private readonly IAcademicRepository<Teacher> _teacherRepository;
    private readonly IAcademicRepository<Enrollment> _enrollmentRepository;
    private readonly IAcademicRepository<Attendance> _attendanceRepository;
    private readonly IAcademicRepository<Class> _classRepository;
    private readonly IAcademicRepository<Course> _courseRepository;

    public GetAdminDashboardOverviewQueryHandler(
        IAcademicRepository<Student> studentRepository,
        IAcademicRepository<Teacher> teacherRepository,
        IAcademicRepository<Enrollment> enrollmentRepository,
        IAcademicRepository<Attendance> attendanceRepository,
        IAcademicRepository<Class> classRepository,
        IAcademicRepository<Course> courseRepository)
    {
        _studentRepository = studentRepository;
        _teacherRepository = teacherRepository;
        _enrollmentRepository = enrollmentRepository;
        _attendanceRepository = attendanceRepository;
        _classRepository = classRepository;
        _courseRepository = courseRepository;
    }

    public async Task<AdminDashboardOverviewResponse> Handle(
        GetAdminDashboardOverviewQuery request,
        CancellationToken ct)
    {
        var year = request.Year ?? DateTime.UtcNow.Year;
        if (year is < 2000 or > 2100)
            throw new ArgumentOutOfRangeException(nameof(request.Year), "Year must be between 2000 and 2100.");

        var periodStart = new DateTimeOffset(year, 1, 1, 0, 0, 0, TimeSpan.Zero);
        var periodEnd = periodStart.AddYears(1);
        var previousPeriodStart = periodStart.AddYears(-1);

        var students = await _studentRepository.ListAsync(q => q, ct);
        var teachers = await _teacherRepository.ListAsync(q => q, ct);
        var enrollments = await _enrollmentRepository.ListAsync(q => q, ct);
        var attendances = await _attendanceRepository.ListAsync(
            q => q.Where(x => x.CreatedAt >= periodStart && x.CreatedAt < periodEnd), ct);
        var classes = await _classRepository.ListAsync(q => q, ct);
        var courses = await _courseRepository.ListAsync(q => q, ct);
        var courseById = courses.ToDictionary(x => x.Id);

        var totalStudents = students.Count;
        var totalTeachers = teachers.Count;
        var newStudents = students.Count(x => x.CreatedAt >= periodStart && x.CreatedAt < periodEnd);
        var previousNewStudents = students.Count(x => x.CreatedAt >= previousPeriodStart && x.CreatedAt < periodStart);
        var newTeachers = teachers.Count(x => x.CreatedAt >= periodStart && x.CreatedAt < periodEnd);
        var previousNewTeachers = teachers.Count(x => x.CreatedAt >= previousPeriodStart && x.CreatedAt < periodStart);

        var attendanceTotal = attendances.Count;
        var attendancePresent = attendances.Count(x =>
            x.Status == Domain.Enums.Academic.EAttendanceStatus.Present
            || x.Status == Domain.Enums.Academic.EAttendanceStatus.Late);

        var monthlyEnrollments = enrollments
            .Where(x => x.EnrolledAt >= periodStart && x.EnrolledAt < periodEnd)
            .GroupBy(x => x.EnrolledAt.Month)
            .ToDictionary(x => x.Key, x => x.Count());

        var previousMonthlyEnrollments = enrollments
            .Where(x => x.EnrolledAt >= previousPeriodStart && x.EnrolledAt < periodStart)
            .GroupBy(x => x.EnrolledAt.Month)
            .ToDictionary(x => x.Key, x => x.Count());

        var genderDistribution = students
            .GroupBy(x => x.Gender)
            .Select(x => new CategoryCountResponse(x.Key.ToString(), x.Count()))
            .ToList();

        var levelDistribution = classes
            .Select(x => courseById.TryGetValue(x.CourseId, out var course)
                ? course.Level ?? "Unknown"
                : "Unknown")
            .GroupBy(x => x)
            .Select(x => new CategoryCountResponse(x.Key, x.Count()))
            .OrderByDescending(x => x.Count)
            .ToList();

        var trend = Enumerable.Range(1, 12)
            .Select(month => new MonthlyDashboardValueResponse(
                month,
                $"T{month}",
                monthlyEnrollments.GetValueOrDefault(month),
                previousMonthlyEnrollments.GetValueOrDefault(month)))
            .ToList();

        return new AdminDashboardOverviewResponse(
            year,
            new DashboardSummaryResponse(
                totalStudents,
                totalTeachers,
                newStudents,
                previousNewStudents,
                CalculateGrowthPercent(newStudents, previousNewStudents),
                newTeachers,
                previousNewTeachers,
                CalculateGrowthPercent(newTeachers, previousNewTeachers),
                CalculateRatePercent(attendancePresent, attendanceTotal)),
            trend,
            genderDistribution,
            levelDistribution);
    }

    private static decimal CalculateRatePercent(long numerator, long denominator) =>
        denominator == 0 ? 0 : Math.Round(numerator * 100m / denominator, 2);

    private static decimal? CalculateGrowthPercent(long current, long previous)
    {
        if (previous == 0)
            return current == 0 ? 0 : null;

        return Math.Round((current - previous) * 100m / previous, 2);
    }
}

public sealed record AdminDashboardOverviewResponse(
    int Year,
    DashboardSummaryResponse Summary,
    IReadOnlyList<MonthlyDashboardValueResponse> EnrollmentTrend,
    IReadOnlyList<CategoryCountResponse> StudentGenderDistribution,
    IReadOnlyList<CategoryCountResponse> ClassLevelDistribution);

public sealed record DashboardSummaryResponse(
    long TotalStudents,
    long TotalTeachers,
    int NewStudents,
    int PreviousPeriodNewStudents,
    decimal? NewStudentsGrowthPercent,
    int NewTeachers,
    int PreviousPeriodNewTeachers,
    decimal? NewTeachersGrowthPercent,
    decimal ActivityRatePercent);

public sealed record MonthlyDashboardValueResponse(
    int Month,
    string Label,
    int CurrentYearCount,
    int PreviousYearCount);

public sealed record CategoryCountResponse(string Category, int Count);
