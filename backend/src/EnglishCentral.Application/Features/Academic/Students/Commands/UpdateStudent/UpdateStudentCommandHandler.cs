using EnglishCentral.Application.Features.Academic.Students.DTOs;
using EnglishCentral.Application.Interfaces.Academic;
using EnglishCentral.Application.Interfaces.Identity;
using EnglishCentral.Domain.Entities.Academic;
using EnglishCentral.Shared.Results;
using MediatR;

namespace EnglishCentral.Application.Features.Academic.Students.Commands.UpdateStudent
{
    public class UpdateStudentCommandHandler : IRequestHandler<UpdateStudentCommand, Result<StudentResponse>>
    {
        private readonly IStudentRepository _studentRepository;
        private readonly IPasswordService _passwordService;
        private readonly IAcademicRepository<Branch> _branchRepository;

        public UpdateStudentCommandHandler(
            IStudentRepository studentRepository,
            IPasswordService passwordService,
            IAcademicRepository<Branch> branchRepository)
        {
            _studentRepository = studentRepository;
            _passwordService = passwordService;
            _branchRepository = branchRepository;
        }

        public async Task<Result<StudentResponse>> Handle(UpdateStudentCommand request, CancellationToken ct)
        {
            var student = await _studentRepository.GetByStudentIdIncludedAccountAsync(request.Id, false, ct);
            if (student is null)
            {
                return Result<StudentResponse>.Failure("Student is not found.", 404);
            }
            if (request.BranchId.HasValue
                && await _branchRepository.FirstOrDefaultAsync(
                    x => x.Id == request.BranchId.Value && x.IsActive, ct) is null)
                return Result<StudentResponse>.Failure("Branch is not found or inactive.", 404);

            if (request.BranchId.HasValue)
                student.BranchId = request.BranchId;
            student.FullName = request.FullName.Trim();
            student.DateOfBirth = request.DateOfBirth;
            student.Gender = request.Gender;
            student.Email = request.Email?.Trim();
            student.PhoneNumber = request.PhoneNumber?.Trim();
            student.Address = request.Address?.Trim();
            student.ParentName = request.ParentName?.Trim();
            student.ParentPhoneNumber = request.ParentPhoneNumber?.Trim();
            student.Status = request.Status;
            student.Notes = request.Notes?.Trim();
            if (request.NewPassword != null && student.User != null)
            {
                student.User.PasswordHash = _passwordService.Hash(request.NewPassword);
            }
            return Result<StudentResponse>.Success(student.ToResponse());
        }
    }
}
