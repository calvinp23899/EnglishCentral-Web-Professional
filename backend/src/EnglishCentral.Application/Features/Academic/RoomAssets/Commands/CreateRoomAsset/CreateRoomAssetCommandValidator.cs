using FluentValidation;

namespace EnglishCentral.Application.Features.Academic.RoomAssets.Commands.CreateRoomAsset;

public sealed class CreateRoomAssetCommandValidator : AbstractValidator<CreateRoomAssetCommand>
{
    public CreateRoomAssetCommandValidator()
    {
        RuleFor(x => x.RoomId).GreaterThan(0);
        RuleFor(x => x.Name).NotEmpty().MaximumLength(255);
        RuleFor(x => x.Quantity).GreaterThan(0);
        RuleFor(x => x.Notes).MaximumLength(2000);
    }
}
