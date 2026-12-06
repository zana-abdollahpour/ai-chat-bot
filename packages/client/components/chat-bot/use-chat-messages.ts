import { useRef, useState } from 'react';

import { apiClient } from '@/lib/api-client';

import { useChatAudio } from './use-chat-audio';
import type { ChatFormData, ChatResponse, Message } from './types';

export function useChatMessages() {
  const conversationIdRef = useRef(crypto.randomUUID());
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [error, setError] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const { playPopSound, playNotificationSound } = useChatAudio();

  const onSubmit = async (data: ChatFormData) => {
    try {
      setMessages((cur) => [...cur, { content: data.prompt, role: 'user' }]);
      setIsBotTyping(true);
      setError('');
      playPopSound();

      const response = await apiClient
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
      playNotificationSound();
    } catch (err) {
      console.error(err);
      setError('Something went wrong, try again!');
    } finally {
      setIsBotTyping(false);
    }
  };

  return { isBotTyping, messages, error, onSubmit };
}
