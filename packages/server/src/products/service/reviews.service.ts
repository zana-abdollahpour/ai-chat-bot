import type { Review } from '@/src/generated/prisma/client';

import { reviewRepository } from '../repository/review.repository';
import { conversationService } from '@/src/conversations/service';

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

    const prompt = `
      Summarize the following customer reviews into a short paragraph,
      highlighting key themes, both positive and negative:
      ${joinedReviews}
    `;

    const summary = await conversationService.summarizeProductReviews(prompt);

    return summary;
  }
}

export const reviewsService = new ReviewsService();
