import { PrismaPg } from '@prisma/adapter-pg';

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
}

export const reviewRepository = new ReviewRepository();
