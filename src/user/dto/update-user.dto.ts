import { IsString, MinLength, IsEmail, IsOptional } from "class-validator";
import { PartialType } from "@nestjs/mapped-types";
import { CreateUserDto } from "./create-user.dto";

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @IsString()
  @IsOptional()
  @MinLength(3)
  readonly name: string;
  @IsEmail()
  @IsOptional()
  readonly email: string;
}
