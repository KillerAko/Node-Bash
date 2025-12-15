import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from  '@generated/prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { ConnectionString } from 'connection-string';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor() {
    const connectionString = new ConnectionString(process.env.DATABASE_URL);
    const adapter = new PrismaMariaDb({
      host: connectionString.hosts?.[0]?.name,
      port: connectionString.hosts?.[0]?.port,
      user: connectionString.user,
      password: connectionString.password,
      database: connectionString.path?.[0],
      connectionLimit: 5,
    });
    super({ adapter });
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}