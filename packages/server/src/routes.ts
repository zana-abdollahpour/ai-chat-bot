import express from 'express';

import healthCheckRouter from './health-check/router';
import conversationsRouter from './conversations/router';
import productsRouter from './products/router';

const routes = express.Router();

routes.use('/health-check', healthCheckRouter);
routes.use('/chat', conversationsRouter);
routes.use('/products', productsRouter);

export default routes;
