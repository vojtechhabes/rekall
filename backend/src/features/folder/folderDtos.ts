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
import { BaseResponseDto } from "../../utils/bases.js";
import { Type } from "class-transformer";

import { ReducedSetDto } from "../set/setDtos.js";

class CreateFolderDto {
  @IsString()
  @Length(1, 100)
  name!: string;

  @IsOptional()
  @IsString()
  @IsHexColor()
  color: string | null = null;

  @IsOptional()
  @IsString()
  emoji: string | null = null;

  @IsOptional()
  @IsString()
  parentFolderId: string | null = null;
}

class UpdateFolderDto {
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
  emoji?: string | null;

  @IsOptional()
  @IsString()
  parentFolderId?: string | null;
}

class ResponseFolderDto extends BaseResponseDto {
  @IsString()
  id!: string;

  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  color: string | null = null;

  @IsOptional()
  @IsString()
  emoji: string | null = null;

  @IsOptional()
  @IsString()
  parentFolderId: string | null = null;
}

class ReducedFolderDto extends BaseResponseDto {
  @IsString()
  id!: string;

  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  color: string | null = null;

  @IsOptional()
  @IsString()
  emoji: string | null = null;
}

class FolderContentDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ReducedSetDto)
  sets: ReducedSetDto[] = [];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ReducedFolderDto)
  folders: ReducedFolderDto[] = [];
}

export {
  CreateFolderDto,
  UpdateFolderDto,
  ResponseFolderDto,
  ReducedFolderDto,
  FolderContentDto,
};
