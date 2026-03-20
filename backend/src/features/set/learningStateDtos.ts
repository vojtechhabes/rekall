import { IsArray, IsNumber, IsString } from "class-validator";
import { BaseResponseDto } from "../../utils/bases.js";

class UpdateLearningStateDto {
  @IsArray()
  @IsString({ each: true })
  queue!: string[];

  @IsNumber()
  currentCardIndex!: number;

  @IsArray()
  @IsString({ each: true })
  stillLearning!: string[];

  @IsArray()
  @IsString({ each: true })
  learned!: string[];

  @IsArray()
  @IsString({ each: true })
  actionsHistory!: string[];

  @IsNumber()
  learningMode!: number;
}

class ResponseLearningStateDto extends BaseResponseDto {
  @IsArray()
  @IsString({ each: true })
  queue!: string[];

  @IsNumber()
  currentCardIndex!: number;

  @IsArray()
  @IsString({ each: true })
  stillLearning!: string[];

  @IsArray()
  @IsString({ each: true })
  learned!: string[];

  @IsArray()
  @IsString({ each: true })
  actionsHistory!: string[];

  @IsNumber()
  learningMode!: number;
}

export { UpdateLearningStateDto, ResponseLearningStateDto };
