import {
  IsInt,
  IsOptional,
  IsString,
  Length,
  NotEquals,
  ValidateIf,
  ValidateNested,
} from "class-validator";
import { Type } from "class-transformer";
import { BaseResponseDto } from "../../utils/bases.js";
import { ReducedSetDto } from "../set/setDtos.js";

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
  @ValidateNested()
  @Type(() => ReducedSetDto)
  set!: ReducedSetDto;
}

export { CreateCardDto, UpdateCardDto, ResponseCardDto, SearchResponseCardDto };
