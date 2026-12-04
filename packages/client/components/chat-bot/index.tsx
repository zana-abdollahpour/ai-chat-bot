import { useRef, useState } from 'react';
import ky from 'ky';

import { TypingIndicator } from './typing-indicator';
import { ErrorIndicator } from './error-indicator';
import { ChatMessages, type Message } from './chat-messages';
import { ChatInput, type ChatFormData } from './chat-input';

interface ChatResponse {
  message: string;
}

export function ChatBot() {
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

  return (
    <div>
      <div className="mb-10 flex h-full flex-col gap-3 overflow-y-auto">
        <ChatMessages messages={messages} />
        {isBotTyping && <TypingIndicator />}
        {error && <ErrorIndicator>{error}</ErrorIndicator>}
      </div>

      <ChatInput onSubmit={onSubmit} />
    </div>
  );
}
