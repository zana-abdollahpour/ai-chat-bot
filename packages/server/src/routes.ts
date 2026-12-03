import express from 'express';

import conversationsRouter from './conversations/router';
import healthCheckRouter from './health-check/router';

const routes = express.Router();

routes.use('/chat', conversationsRouter);
routes.use('/health-check', healthCheckRouter);

export default routes;
