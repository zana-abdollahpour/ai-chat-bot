import type { ErrorRequestHandler } from 'express';
import { Exception } from '.';

const exceptionHandlerMiddleware: ErrorRequestHandler = (
  err,
  _req,
  res,
  _next
) => {
  if (err instanceof Exception) {
    res.status(err.statusCode).json({ error: err.message });
    return;
  }

  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
};

export default exceptionHandlerMiddleware;
