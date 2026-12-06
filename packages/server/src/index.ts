import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';

import routes from './routes';
import exceptionHandlerMiddleware from './exceptions/middleware';

dotenv.config();
const port = process.env.PORT || 3000;
const globalPrefix = process.env.GLOBAL_PREFIX || '/api';

const app = express();
app.use(express.json());

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true);

      const isLocalhost =
        /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(origin);

      if (isLocalhost) return callback(null, true);

      return callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    maxAge: 600,
  })
);

app.use(globalPrefix, routes);

app.use(exceptionHandlerMiddleware);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
