import fs from 'node:fs';
import path from 'node:path';

import { llmClient } from '@/src/llm/client';

import promptTemplate from '../prompts/chat-bot.txt';
import { conversationRepository } from '../repository';
import type {
  ConversationResponse,
  ConversationServicePort,
} from './conversation.service.port';

class OpenAIConversationService implements ConversationServicePort {
  private readonly llmClient = llmClient;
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
    const response = await this.llmClient.generateText({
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
}

export const openAIconversationService = new OpenAIConversationService();
