import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { PrismaClient, type User } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor(config: ConfigService) {
    const url = config.get("DATABASE_URL");
    if (!url) {
      throw new Error(
        "DATABASE_URL is not set on the environment. add it to your .env file"
      );
    }
    super({
      adapter: new PrismaPg({ url }),
    });
  }
  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}

type ReturnUser = Omit<User, "password">;
export type { User, ReturnUser };
