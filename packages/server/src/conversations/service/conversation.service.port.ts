export interface ConversationResponse {
  id: string;
  message: string;
}

export interface ConversationServicePort {
  sendMessage(
    prompt: string,
    conversationId: string
  ): Promise<ConversationResponse>;
}
