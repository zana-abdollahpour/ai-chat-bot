import type { Review } from '@/src/generated/prisma/client';

import { reviewRepository } from '../repository/review.repository';

class ReviewsService {
  private readonly reviewRepository = reviewRepository;

  async getProductReviewsById(productId: number): Promise<Review[]> {
    return await this.reviewRepository.getProductReviewsById(productId);
  }
}

export const reviewsService = new ReviewsService();
