using EnglishCentral.Domain.Common;

namespace EnglishCentral.Domain.Entities.Academic;

public class RoomAsset : BaseEntity
{
    public string Name { get; set; } = default!;
    public int Quantity { get; set; }
    public string? Notes { get; set; }
    public long RoomId { get; set; }
    public Room Room { get; set; } = default!;
}
