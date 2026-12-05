export interface ChatResponse {
  message: string;
}

export interface ChatFormData {
  prompt: string;
}

export interface Message {
  content: string;
  role: 'user' | 'bot';
}
