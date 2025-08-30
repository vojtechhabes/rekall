import {
  IsString,
  Length,
  IsEmail,
  ValidateNested,
  IsDate,
  IsIn,
} from "class-validator";
import { Type } from "class-transformer";
import { BaseResponseDto } from "../../utils/bases.js";

class RegisterDto {
  @IsEmail()
  email!: string;

  @IsString()
  @Length(8, 100)
  password!: string;
}

class LoginDto {
  @IsEmail()
  email!: string;

  @IsString()
  @Length(8, 100)
  password!: string;
}

class RefreshTokenDto {
  @IsString()
  refreshToken!: string;
}

class UpdatePasswordDto {
  @IsString()
  @Length(8, 100)
  newPassword!: string;

  @IsString()
  @Length(8, 100)
  password!: string;
}

class UpdateEmailDto {
  @IsEmail()
  newEmail!: string;

  @IsString()
  @Length(8, 100)
  password!: string;
}

class ResponseUserDto extends BaseResponseDto {
  @IsEmail()
  email!: string;

  @IsDate()
  lastActiveAt!: Date;

  @IsIn(["none", "subscription", "one-time"])
  paymentType!: "none" | "subscription" | "one-time";
}

class ResponseAuthDto {
  @IsString()
  refreshToken!: string;

  @IsString()
  accessToken!: string;

  @ValidateNested()
  @Type(() => ResponseUserDto)
  user!: ResponseUserDto;
}

export {
  RegisterDto,
  LoginDto,
  RefreshTokenDto,
  UpdatePasswordDto,
  UpdateEmailDto,
  ResponseAuthDto,
  ResponseUserDto,
};
