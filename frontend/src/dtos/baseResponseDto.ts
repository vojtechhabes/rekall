import { IsString, IsDate } from "class-validator";

abstract class BaseResponseDto {
  @IsString()
  id!: string;

  @IsDate()
  createdAt!: Date;

  @IsDate()
  updatedAt!: Date;
}

export default BaseResponseDto;
