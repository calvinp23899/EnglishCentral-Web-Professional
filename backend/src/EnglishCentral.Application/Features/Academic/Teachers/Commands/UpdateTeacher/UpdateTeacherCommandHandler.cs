using EnglishCentral.Application.Features.Academic.Teachers.DTOs;
using EnglishCentral.Application.Interfaces.Academic.ITeacher;
using EnglishCentral.Application.Interfaces.Academic;
using EnglishCentral.Application.Interfaces.Identity;
using EnglishCentral.Domain.Entities.Academic;
using EnglishCentral.Shared.Results;
using MediatR;

namespace EnglishCentral.Application.Features.Academic.Teachers.Commands.UpdateTeacher
{
    public class UpdateTeacherCommandHandler : IRequestHandler<UpdateTeacherCommand, Result<TeacherResponse>>
    {
        private readonly ITeacherRepository _repo;
        private readonly IAcademicRepository<Branch> _branchRepository;
        private readonly IPasswordService _passwordService;

        public UpdateTeacherCommandHandler(
            ITeacherRepository repo,
            IAcademicRepository<Branch> branchRepository,
            IPasswordService passwordService)
        {
            _repo = repo;
            _branchRepository = branchRepository;
            _passwordService = passwordService;
        }

        public async Task<Result<TeacherResponse>> Handle(UpdateTeacherCommand request, CancellationToken ct)
        {
            var teacher = await _repo.GetByTeacherIdIncludedAccountAsync(
                    request.TeacherId,
                    ct);

            if (teacher is null)
            {
                return Result<TeacherResponse>
                    .Failure(
                        "Teacher not found",
                        404);
            }
            if (request.BranchId.HasValue
                && await _branchRepository.FirstOrDefaultAsync(
                    x => x.Id == request.BranchId.Value && x.IsActive, ct) is null)
                return Result<TeacherResponse>.Failure("Branch is not found or inactive.", 404);

            if (request.BranchId.HasValue)
                teacher.BranchId = request.BranchId;

            teacher.FullName = request.FullName;
            teacher.Email = request.Email;
            teacher.PhoneNumber = request.PhoneNumber;
            teacher.DateOfBirth = request.DateOfBirth;
            teacher.Gender = request.Gender;
            teacher.Address = request.Address;
            teacher.NationalId = request.NationalId;
            teacher.NationalIdIssuedDate = request.NationalIdIssuedDate;
            teacher.NationalIdIssuedPlace = request.NationalIdIssuedPlace;
            teacher.Specialization = request.Specialization;
            teacher.Bio = request.Bio;
            teacher.Degree = request.Degree;
            teacher.YearsOfExperience = request.YearsOfExperience;
            teacher.CertificationsJson = request.Certifications;
            teacher.HireDate = request.HireDate;
            teacher.ContractType = request.ContractType;
            teacher.ContractEndDate = request.ContractEndDate;
            teacher.Status = request.Status;
            teacher.SalaryType = request.SalaryType;
            teacher.BaseSalary = request.BaseSalary;
            teacher.HourlyRate = request.HourlyRate;
            teacher.BankAccountNumber = request.BankAccountNumber;
            teacher.BankName = request.BankName;
            teacher.TaxCode = request.TaxCode;

            if (!string.IsNullOrWhiteSpace(request.NewPassword))
            {
                if (teacher.User is null)
                    return Result<TeacherResponse>.Failure("Teacher account is not found.", 400);

                teacher.User.PasswordHash = _passwordService.Hash(request.NewPassword);
            }

            return Result<TeacherResponse>
                .Success(
                    teacher.ToResponse());
        }
    }
}
