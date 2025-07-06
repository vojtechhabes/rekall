import {
  IsInt,
  IsOptional,
  IsString,
  Length,
  NotEquals,
  ValidateIf,
} from "class-validator";
import { BaseResponseDto } from "../../utils/bases.js";

class CreateCardDto {
  @IsString()
  @Length(1, 500)
  front!: string;

  @IsString()
  @Length(1, 500)
  back!: string;

  @IsInt()
  @IsOptional()
  order?: number;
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

  @NotEquals(null)
  @ValidateIf((_, value) => value !== undefined)
  @IsInt()
  order?: number;
}

class ResponseCardDto extends BaseResponseDto {
  @IsString()
  front!: string;

  @IsString()
  back!: string;
}

class SearchResponseCardDto extends ResponseCardDto {
  @IsString()
  setId!: string;
}

export { CreateCardDto, UpdateCardDto, ResponseCardDto, SearchResponseCardDto };
