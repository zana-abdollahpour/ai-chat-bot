import dayjs from 'dayjs';

import { type Review } from '@/src/generated/prisma/client';
import { prisma } from '@/src/database/prisma';

class ReviewRepository {
  private readonly prisma = prisma;

  async getProductReviewsById(
    productId: number,
    take?: number
  ): Promise<Review[]> {
    return await this.prisma.review.findMany({
      where: { productId },
      orderBy: { createdAt: 'desc' },
      take: take,
    });
  }

  async getProductReviewSummary(productId: number): Promise<string | null> {
    const summary = await this.prisma.summary.findUnique({
      where: {
        productId,
        AND: [{ productId }, { expiresAt: { gt: new Date() } }],
      },
      select: { content: true },
    });

    return summary?.content || null;
  }

  async storeProductReviewSummary(productId: number, summary: string) {
    const now = new Date();
    const expiresAt = dayjs().add(7, 'days').toDate();

    const upsertData = {
      content: summary,
      generatedAt: now,
      expiresAt: expiresAt,
      productId: productId,
    };

    return await this.prisma.summary.upsert({
      where: { id: productId },
      create: upsertData,
      update: upsertData,
    });
  }
}

export const reviewRepository = new ReviewRepository();
