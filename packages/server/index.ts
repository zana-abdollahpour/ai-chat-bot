import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response } from 'express';

import { conversationController } from './conversations/controller';

dotenv.config();
const port = process.env.PORT || 3000;

const app = express();
app.use(express.json());

app.get('/api/health-check', (_req: Request, res: Response) => {
  res.send('Hi from server! Running...');
});

app.post('/api/chat', conversationController.sendMessage);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
