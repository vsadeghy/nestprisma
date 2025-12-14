import { IsString, MinLength, IsEmail } from "class-validator";
import { PartialType } from "@nestjs/mapped-types";
import { CreateUserDto } from "./create-user.dto";

export class LoginUserDto extends PartialType(CreateUserDto) {
  @IsEmail()
  readonly email: string;
  @IsString()
  @MinLength(8)
  readonly password: string;
}
