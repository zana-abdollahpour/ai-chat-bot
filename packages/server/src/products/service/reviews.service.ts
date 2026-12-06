import type { Review } from '@/src/generated/prisma/client';

import { reviewRepository } from '../repository/review.repository';

class ReviewsService {
  private readonly reviewRepository = reviewRepository;

  async getProductReviewsById(productId: number): Promise<Review[]> {
    return await this.reviewRepository.getProductReviewsById(productId);
  }

  async getProductReviewsSummaryById(productId: number) {
    const last10Reviews = await this.reviewRepository.getProductReviewsById(
      productId,
      10
    );
    const joinedReviews = last10Reviews.reduce(
      (acc, cur) => acc + cur.content + '\n\n',
      ''
    );

    const summary = 'TODO: summarize with a LLM';

    return summary;
  }
}

export const reviewsService = new ReviewsService();
