import type { Review } from '@/src/generated/prisma/client';

import { llmClient } from '@/src/llm/client';

import promptTemplate from '../prompts/summarize-reviews.txt';
import { reviewRepository } from '../repository/review.repository';
import { productsService } from './products.service';
import { NotFoundException } from '@/src/exceptions';

class ReviewsService {
  private readonly llmClient = llmClient;
  private readonly reviewRepository = reviewRepository;
  private readonly productsService = productsService;

  async getProductReviewsById(productId: number): Promise<Review[]> {
    return await this.reviewRepository.getProductReviewsById(productId);
  }

  async getProductReviewsSummaryById(productId: number): Promise<string> {
    const product = await this.productsService.getProductById(productId);

    if (!product) {
      throw new NotFoundException(`Product with id ${productId} not found`);
    }

    const currentSummary =
      await this.reviewRepository.getProductReviewSummary(productId);

    if (currentSummary && currentSummary.expiresAt >= new Date()) {
      return currentSummary.content;
    }

    const lastReviews = await this.reviewRepository.getProductReviewsById(
      productId,
      10
    );

    if (lastReviews.length === 0) {
      throw new NotFoundException(
        `No reviews found to summarize for product with id ${productId}`
      );
    }

    const joinedReviews = lastReviews.reduce(
      (acc, cur) => acc + cur.content + '\n\n',
      ''
    );

    const prompt = promptTemplate.replace('{{reviews}}', joinedReviews);

    const { output: summary } = await this.llmClient.generateText({
      model: 'gpt-5.4-mini-2026-03-17',
      prompt: prompt,
      temperature: 0.2,
      maxTokens: 600,
    });

    await this.reviewRepository.storeProductReviewSummary(productId, summary);

    return summary;
  }
}

export const reviewsService = new ReviewsService();
