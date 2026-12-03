import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response } from 'express';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req: Request, res: Response) => {
  res.send('hi from server!');
});

app.get('/api/hello', (req: Request, res: Response) => {
  res.json({
    message: 'Hello from server',
  });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
