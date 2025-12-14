import { IsString, MinLength, IsEmail } from "class-validator";
export class CreateUserDto {
  @IsString()
  @MinLength(3)
  readonly name: string;
  @IsEmail()
  readonly email: string;
  @IsString()
  @MinLength(8)
  readonly password: string;
}
