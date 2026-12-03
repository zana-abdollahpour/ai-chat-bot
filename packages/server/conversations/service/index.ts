import type { ConversationServicePort } from './conversation.service.port';
import { openAIconversationService } from './openai.conversation.service';

export const conversationService: ConversationServicePort =
  openAIconversationService;
