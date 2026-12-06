import express from 'express';

import { productsController } from './controller';

const productsRouter = express.Router();

productsRouter.get('/:id/reviews', productsController.getProductReviewsById);
productsRouter.post(
  '/:id/reviews/summary',
  productsController.summarizeReviews
);

export default productsRouter;
