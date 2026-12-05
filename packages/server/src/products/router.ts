import express from 'express';

import { productsController } from './controller';

const productsRouter = express.Router();

productsRouter.get('/:id/reviews', productsController.getProductReviewsById);

export default productsRouter;
