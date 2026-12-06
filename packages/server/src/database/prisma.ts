import { PrismaClient } from '@/src/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

class Prisma {
  private readonly adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
  });
  private readonly client =
    globalForPrisma.prisma ??
    new PrismaClient({
      adapter: this.adapter,
      log:
        process.env.NODE_ENV === 'development'
          ? ['query', 'error', 'warn']
          : ['error'],
    });

  constructor() {
    if (process.env.NODE_ENV !== 'production') {
      globalForPrisma.prisma = this.client;
    }
  }

  getClient() {
    return this.client;
  }
}

export const prisma = new Prisma().getClient();
