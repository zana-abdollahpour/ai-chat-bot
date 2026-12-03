import type { ConversationRepositoryPort } from './conversation.repository.port';

class InMemoryConversationStorage implements ConversationRepositoryPort {
  private conversations = new Map<string, string>();

  getLastResponseId(conversationId: string): string | undefined {
    return this.conversations.get(conversationId);
  }

  setLastResponseId(conversationId: string, responseId: string): string {
    this.conversations.set(conversationId, responseId);
    return responseId;
  }
}

export const inMemoryConversationStorage = new InMemoryConversationStorage();
