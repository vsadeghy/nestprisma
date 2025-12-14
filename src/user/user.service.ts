import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from "@nestjs/common";
import bcrypt from "bcrypt";
import { PrismaService, User } from "~/prisma/prisma.service";
import { tryCatch } from "~/utils/trycatch";
import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class UserService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private config: ConfigService
  ) {}
  async create(createUserDto: CreateUserDto): Promise<User> {
    const [userExists, error] = await tryCatch(
      this.prisma.user.findUnique({
        where: { email: createUserDto.email },
      })
    );

    if (error) {
      console.error(error);
      throw new Error("Unexpected error");
    }
    if (userExists) {
      throw new ConflictException(
        `User with title ${createUserDto.email} already exists`
      );
    }
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(createUserDto.password, salt);
    const newUser = await this.prisma.user.create({
      data: { ...createUserDto, password: hashedPassword },
    });
    return newUser;
  }

  async findAll(): Promise<User[]> {
    return this.prisma.user.findMany();
  }

  async findOne(email: string): Promise<User> {
    const [user, error] = await tryCatch(
      this.prisma.user.findUnique({
        where: { email },
      })
    );
    if (error) {
      console.error(error);
      throw new Error("Unexpected error");
    }
    if (!user) {
      throw new NotFoundException(`User with email ${email} not found`);
    }
    return user;
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id);
    const [updatedUser, error] = await tryCatch(
      this.prisma.user.update({ where: user, data: updateUserDto })
    );
    if (error) {
      console.error(error);
      throw new Error("Unexpected error");
    }
    return updatedUser;
  }

  async remove(id: string): Promise<User> {
    const user = await this.findOne(id);
    const [removedUser, error] = await tryCatch(
      this.prisma.user.delete({ where: user })
    );
    if (error) {
      console.error(error);
      throw new Error("Unexpected error");
    }
    return removedUser;
  }

  async register(
    createUserDto: CreateUserDto
  ): Promise<{ access_token: string }> {
    const user = await this.create(createUserDto);
    const payload = { email: user.email, sub: user.id };
    const access_token = await this.jwtService.signAsync(payload);
    return { access_token };
  }

  async login(
    email: string,
    password: string
  ): Promise<{ access_token: string }> {
    const user = await this.findOne(email);
    if (!(await bcrypt.compare(password, user.password))) {
      throw new UnauthorizedException();
    }
    const payload = { email: user.email, sub: user.id };
    const access_token = await this.jwtService.signAsync(payload);
    return { access_token };
  }

  async validateToken(token: string) {
    const [payload, error] = await tryCatch(
      this.jwtService.verifyAsync(token, {
        secret: this.config.get("JWT_SECRET"),
      })
    );
    if (error) {
      // throw new UnauthorizedException();
      return false;
    }
    // return payload;
    return true;
  }
}
