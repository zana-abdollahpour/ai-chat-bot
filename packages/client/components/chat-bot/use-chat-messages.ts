import { useRef, useState } from 'react';
import ky from 'ky';

export interface Message {
  content: string;
  role: 'user' | 'bot';
}

export interface ChatFormData {
  prompt: string;
}

export interface ChatResponse {
  message: string;
}

export function useChatMessages() {
  const conversationIdRef = useRef(crypto.randomUUID());
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [error, setError] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);

  const onSubmit = async (data: ChatFormData) => {
    try {
      setMessages((cur) => [...cur, { content: data.prompt, role: 'user' }]);
      setIsBotTyping(true);
      setError('');

      const response = await ky
        .post('/api/chat', {
          json: {
            prompt: data.prompt,
            conversationId: conversationIdRef.current,
          },
        })
        .json<ChatResponse>();

      setMessages((cur) => [
        ...cur,
        { content: response.message, role: 'bot' },
      ]);
    } catch (err) {
      console.error(err);
      setError('Something went wrong, try again!');
    } finally {
      setIsBotTyping(false);
    }
  };

  return { isBotTyping, messages, error, onSubmit };
}
