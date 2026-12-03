import z from 'zod';
import type { Request, Response } from 'express';

import { conversationService } from '../service';
import { conversationDtoSchema } from '../dtos/conversation.dto';

class ConversationController {
  async sendMessage(req: Request, res: Response) {
    const parseResult = conversationDtoSchema.safeParse(req.body);

    if (!parseResult.success) {
      return res.status(400).json(z.treeifyError(parseResult.error));
    }

    const conversationDto = parseResult.data;

    try {
      const { prompt, conversationId } = conversationDto;

      const response = await conversationService.sendMessage(
        prompt,
        conversationId
      );

      res.json({ message: response.message });
    } catch (err) {
      return res.status(500).json({ err: 'Failed to generate a response' });
    }
  }
}

export const conversationController = new ConversationController();
