import type { ConversationRepositoryPort } from './conversation.repository.port';
import { inMemoryConversationStorage } from './in-memory-conversation.repository';

export const conversationRepository: ConversationRepositoryPort =
  inMemoryConversationStorage;
