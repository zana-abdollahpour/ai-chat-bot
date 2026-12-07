import { useRef, useState } from 'react';
import { useMutation } from '@tanstack/react-query';

import { apiClient } from '@/lib/api-client';

import { useChatAudio } from './use-chat-audio';
import type { ChatFormData, ChatResponse, Message } from './types';

async function sendChatMessage(
  prompt: string,
  conversationId: string
): Promise<ChatResponse> {
  return apiClient
    .post('/api/chat', {
      json: { prompt, conversationId },
    })
    .json<ChatResponse>();
}

export function useChatMessages() {
  const conversationIdRef = useRef(crypto.randomUUID());
  const [messages, setMessages] = useState<Message[]>([]);
  const { playPopSound, playNotificationSound } = useChatAudio();

  const { mutate, isPending, error, reset } = useMutation({
    mutationFn: (data: ChatFormData) =>
      sendChatMessage(data.prompt, conversationIdRef.current),

    onMutate: (data) => {
      reset();
      playPopSound();
      setMessages((cur) => [...cur, { content: data.prompt, role: 'user' }]);
    },

    onSuccess: (response) => {
      setMessages((cur) => [
        ...cur,
        { content: response.message, role: 'bot' },
      ]);
      playNotificationSound();
    },

    onError: (err) => {
      console.error(err);
    },
  });

  const onSubmit = (data: ChatFormData) => mutate(data);

  return {
    isBotTyping: isPending,
    messages,
    error: error ? 'Something went wrong, try again!' : '',
    onSubmit,
  };
}
