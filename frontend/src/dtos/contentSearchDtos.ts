import { IsString, ValidateNested } from "class-validator";
import { Type } from "class-transformer";
import BaseResponseDto from "./baseResponseDto.js";
import { ReducedSetDto } from "./setDtos.js";

class SearchResultCardDto extends BaseResponseDto {
  @IsString()
  front!: string;

  @IsString()
  back!: string;

  @ValidateNested()
  @Type(() => ReducedSetDto)
  set!: ReducedSetDto;
}

class ResponseContentSearchDto {
  @IsString()
  quickAnswer!: string;

  @ValidateNested({ each: true })
  @Type(() => SearchResultCardDto)
  cards!: SearchResultCardDto[];
}

export { SearchResultCardDto, ResponseContentSearchDto };
