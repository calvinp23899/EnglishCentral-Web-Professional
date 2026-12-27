using FluentValidation;

namespace EnglishCentral.Application.Features.Academic.RoomAssets.Commands.UpdateRoomAsset;

public sealed class UpdateRoomAssetCommandValidator : AbstractValidator<UpdateRoomAssetCommand>
{
    public UpdateRoomAssetCommandValidator()
    {
        RuleFor(x => x.RoomId).GreaterThan(0);
        RuleFor(x => x.Id).GreaterThan(0);
        RuleFor(x => x.Name).NotEmpty().MaximumLength(255);
        RuleFor(x => x.Quantity).GreaterThan(0);
        RuleFor(x => x.Notes).MaximumLength(2000);
    }
}
