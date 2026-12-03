import dotenv from 'dotenv';
import express from 'express';
import z from 'zod';
import type { Request, Response } from 'express';

import { conversationService } from './conversations/service';

dotenv.config();
const port = process.env.PORT || 3000;

const app = express();
app.use(express.json());

const chatSchema = z.object({
  prompt: z
    .string()
    .trim()
    .min(1, 'prompt is required')
    .max(1000, 'prompt is too long (max 1000 characters)'),

  conversationId: z.uuid(),
});

app.get('/', (req: Request, res: Response) => {
  res.send('hi from server!');
});

app.get('/api/hello', (req: Request, res: Response) => {
  res.json({
    message: 'Hello from server',
  });
});

app.post('/api/chat', async (req: Request, res: Response) => {
  const parseResult = chatSchema.safeParse(req.body);

  if (!parseResult.success) {
    return res.status(400).json(z.treeifyError(parseResult.error));
  }

  try {
    const { prompt, conversationId } = req.body;

    const response = await conversationService.sendMessage(
      prompt,
      conversationId
    );

    res.json({ message: response.message });
  } catch (err) {
    return res.status(500).json({ err: 'Failed to generate a response' });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
