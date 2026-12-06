import dotenv from 'dotenv';
import express from 'express';

import routes from './routes';
import exceptionHandlerMiddleware from './exceptions/middleware';

dotenv.config();
const port = process.env.PORT || 3000;
const globalPrefix = process.env.GLOBAL_PREFIX || '/api';

const app = express();
app.use(express.json());

app.use(globalPrefix, routes);

app.use(exceptionHandlerMiddleware);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
