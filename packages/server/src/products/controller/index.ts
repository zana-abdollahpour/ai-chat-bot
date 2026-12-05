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
    return res.json(reviews);
  }
}

export const productsController = new ProductsController();
