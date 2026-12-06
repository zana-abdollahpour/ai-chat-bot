import fs from 'node:fs';
import path from 'node:path';
import OpenAI from 'openai';

import promptTemplate from '@/src/prompts/chat-bot.txt';

import { conversationRepository } from '../repository';
import type {
  ConversationResponse,
  ConversationServicePort,
} from './conversation.service.port';

class OpenAIConversationService implements ConversationServicePort {
  private readonly apiKey = process.env.OPENAI_API_KEY;
  private readonly client = new OpenAI({ apiKey: this.apiKey });
  private readonly parkInfo = fs.readFileSync(
    path.join(import.meta.dirname, '..', 'prompts', 'wonder-world.md'),
    'utf-8'
  );
  private readonly instructions = promptTemplate.replace(
    '{{parkInfo}}',
    this.parkInfo
  );

  async sendMessage(
    prompt: string,
    conversationId: string
  ): Promise<ConversationResponse> {
    const response = await this.client.responses.create({
      model: 'gpt-5.4-mini-2026-03-17',
      input: prompt,
      instructions: this.instructions,
      temperature: 0.2,
      max_output_tokens: 400,
      previous_response_id:
        conversationRepository.getLastResponseId(conversationId),
    });

    conversationRepository.setLastResponseId(conversationId, response.id);

    return {
      id: response.id,
      message: response.output_text,
    };
  }

  async summarizeProductReviews(prompt: string): Promise<string> {
    const summaryResponse = await this.client.responses.create({
      model: 'gpt-5.4-mini-2026-03-17',
      input: prompt,
      temperature: 0.2,
      max_output_tokens: 600,
    });

    return summaryResponse.output_text;
  }
}

export const openAIconversationService = new OpenAIConversationService();
