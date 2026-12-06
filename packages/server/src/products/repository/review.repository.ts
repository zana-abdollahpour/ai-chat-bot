import { PrismaPg } from '@prisma/adapter-pg';
import dayjs from 'dayjs';

import { PrismaClient, type Review } from '@/src/generated/prisma/client';

class ReviewRepository {
  private readonly adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
  });
  private readonly prismaClient = new PrismaClient({
    adapter: this.adapter,
  });

  async getProductReviewsById(
    productId: number,
    take?: number
  ): Promise<Review[]> {
    return await this.prismaClient.review.findMany({
      where: { productId },
      orderBy: { createdAt: 'desc' },
      take: take,
    });
  }

  async storeReviewSummary(productId: number, summary: string) {
    const now = new Date();
    const expiresAt = dayjs().add(7, 'days').toDate();

    const upsertData = {
      content: summary,
      generatedAt: now,
      expiresAt: expiresAt,
      productId: productId,
    };

    return await this.prismaClient.summary.upsert({
      where: { id: productId },
      create: upsertData,
      update: upsertData,
    });
  }
}

export const reviewRepository = new ReviewRepository();
