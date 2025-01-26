import { IsString, Length, NotEquals, ValidateIf } from "class-validator";
import { BaseResponseDto } from "../../utils/bases.js";

class CreateCardDto {
  @IsString()
  @Length(1, 500)
  front!: string;

  @IsString()
  @Length(1, 500)
  back!: string;
}

class UpdateCardDto {
  @NotEquals(null)
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @Length(1, 500)
  front?: string;

  @NotEquals(null)
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @Length(1, 500)
  back?: string;
}

class ResponseCardDto extends BaseResponseDto {
  @IsString()
  front!: string;

  @IsString()
  back!: string;
}

export { CreateCardDto, UpdateCardDto, ResponseCardDto };
