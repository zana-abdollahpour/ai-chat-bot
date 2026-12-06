import fs from 'node:fs';
import path from 'node:path';

import promptTemplate from '@/src/llm/prompts/chat-bot.txt';
import { llmClient } from '@/src/llm/client';

import { conversationRepository } from '../repository';
import type {
  ConversationResponse,
  ConversationServicePort,
} from './conversation.service.port';

class OpenAIConversationService implements ConversationServicePort {
  private readonly client = llmClient;
  private readonly parkInfo = fs.readFileSync(
    path.join(
      import.meta.dirname,
      '..',
      '..',
      'llm',
      'prompts',
      'wonder-world.md'
    ),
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
    const response = await this.client.generateText({
      model: 'gpt-5.4-mini-2026-03-17',
      prompt: prompt,
      instructions: this.instructions,
      temperature: 0.2,
      maxTokens: 400,
      previousResponseId:
        conversationRepository.getLastResponseId(conversationId),
    });

    conversationRepository.setLastResponseId(conversationId, response.id);

    return {
      id: response.id,
      message: response.output,
    };
  }

  async summarizeProductReviews(prompt: string): Promise<string> {
    const summaryResponse = await this.client.generateText({
      model: 'gpt-5.4-mini-2026-03-17',
      prompt: prompt,
      temperature: 0.2,
      maxTokens: 600,
    });

    return summaryResponse.output;
  }
}

export const openAIconversationService = new OpenAIConversationService();
