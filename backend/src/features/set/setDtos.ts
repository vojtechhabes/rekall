import {
  IsString,
  IsOptional,
  Length,
  IsHexColor,
  NotEquals,
  ValidateIf,
} from "class-validator";
import { BaseResponseDto } from "../../utils/bases.js";

class CreateSetDto {
  @IsString()
  @Length(1, 100)
  name!: string;

  @IsOptional()
  @IsString()
  @IsHexColor()
  color: string | null = null;
}

class UpdateSetDto {
  @NotEquals(null)
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @Length(1, 100)
  name?: string;

  @IsOptional()
  @IsString()
  @IsHexColor()
  color?: string | null;
}

class ResponseSetDto extends BaseResponseDto {
  @IsString()
  id!: string;

  @IsString()
  name!: string;

  @IsOptional()
  color: string | null = null;
}

export { CreateSetDto, UpdateSetDto, ResponseSetDto };
