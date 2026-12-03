import express from 'express';
import type { Request, Response } from 'express';

const healthCheckRouter = express.Router();

healthCheckRouter.get('/', (_req: Request, res: Response) => {
  res.send('Hi from server! Running...');
});

export default healthCheckRouter;
