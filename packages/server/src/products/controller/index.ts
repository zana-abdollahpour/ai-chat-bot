import type { Request, Response } from 'express';

import { reviewsService } from '../service/reviews.service';

class ProductsController {
  async getProductReviewsById(req: Request, res: Response) {
    const productId = Number(req.params.id);

    if (productId <= 0 || isNaN(productId)) {
      return res.status(400).json({
        error: 'Invalid Product Id',
      });
    }

    const reviews = await reviewsService.getProductReviewsById(productId);
    const summary =
      await reviewsService.getProductReviewsSummaryById(productId);

    return res.json({ summary, reviews });
  }

  async summarizeReviews(req: Request, res: Response) {
    const productId = Number(req.params.id);

    if (productId <= 0 || isNaN(productId)) {
      return res.status(400).json({
        error: 'Invalid Product Id',
      });
    }

    const summary =
      await reviewsService.getProductReviewsSummaryById(productId);

    return res.json({ summary });
  }
}

export const productsController = new ProductsController();
