import {
  IsString,
  IsOptional,
  Length,
  IsHexColor,
  NotEquals,
  ValidateIf,
  IsArray,
  ValidateNested,
} from "class-validator";
import { Type } from "class-transformer";
import { BaseResponseDto } from "../../utils/bases.js";

class CreateSetDto {
  @IsString()
  @Length(1, 100)
  name!: string;

  @IsOptional()
  @IsString()
  @IsHexColor()
  color: string | null = null;

  @IsOptional()
  @IsString()
  parentFolderId: string | null = null;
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

  @IsOptional()
  @IsString()
  parentFolderId?: string | null;
}

class ResponseSetDto extends BaseResponseDto {
  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  color: string | null = null;

  @IsOptional()
  @IsString()
  parentFolderId: string | null = null;
}

class ReducedSetDto extends BaseResponseDto {
  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  color: string | null = null;
}

class ExportCardDto {
  @IsString()
  @Length(1, 1000)
  front!: string;

  @IsString()
  @Length(1, 1000)
  back!: string;
}

class ExportSetDto {
  @IsString()
  @Length(1, 100)
  name!: string;

  @IsOptional()
  @IsString()
  @IsHexColor()
  color: string | null = null;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ExportCardDto)
  cards!: ExportCardDto[];
}

class ImportSetDto {
  @IsString()
  @Length(1, 100)
  name!: string;

  @IsOptional()
  @IsString()
  @IsHexColor()
  color: string | null = null;

  @IsOptional()
  @IsString()
  parentFolderId?: string | null;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ExportCardDto)
  cards!: ExportCardDto[];
}

class ImportSetByTextDto {
  @IsString()
  @Length(1, 100)
  name!: string;

  @IsOptional()
  @IsString()
  @IsHexColor()
  color: string | null = null;

  @IsOptional()
  @IsString()
  parentFolderId?: string | null;

  @IsString()
  text!: string;

  @IsString()
  cardSeparator!: string;

  @IsString()
  frontBackSeparator!: string;
}

export {
  CreateSetDto,
  UpdateSetDto,
  ResponseSetDto,
  ReducedSetDto,
  ExportSetDto,
  ExportCardDto,
  ImportSetDto,
  ImportSetByTextDto,
};
