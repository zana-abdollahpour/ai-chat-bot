export interface ConversationRepositoryPort {
  getLastResponseId(conversationId: string): string | undefined;
  setLastResponseId(conversationId: string, responseId: string): string;
}
