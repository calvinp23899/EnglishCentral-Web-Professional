using EnglishCentral.Domain.Common;

namespace EnglishCentral.Domain.Entities.Academic;

public class Branch : BaseEntity
{
    public string Code { get; set; } = default!;
    public string Name { get; set; } = default!;
    public string? Address { get; set; }
    public string? PhoneNumber { get; set; }
    public bool IsActive { get; set; } = true;

    public bool IsSystemDefault { get; set; }
}
