import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { ArrowUp } from 'lucide-react';
import ky from 'ky';

import { Button } from '@/components/ui/button';

import { TypingIndicator } from './typing-indicator';
import { ErrorIndicator } from './error-indicator';
import { ChatMessages, type Message } from './chat-messages';

interface ChatFormData {
  prompt: string;
}

interface ChatResponse {
  message: string;
}

export function ChatBot() {
  const conversationIdRef = useRef(crypto.randomUUID());
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [error, setError] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const { register, handleSubmit, reset, formState } = useForm<ChatFormData>({
    validate: (data) => data.formValues.prompt.trim().length > 0,
  });

  const onSubmit = async (data: ChatFormData) => {
    try {
      setMessages((cur) => [...cur, { content: data.prompt, role: 'user' }]);
      setIsBotTyping(true);
      setError('');

      reset({ prompt: '' });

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

  const onClose = (e: React.KeyboardEvent<HTMLFormElement>): void => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(onSubmit)();
    }
  };

  return (
    <div>
      <div className="mb-10 flex h-full flex-col gap-3 overflow-y-auto">
        <ChatMessages messages={messages} />
        {isBotTyping && <TypingIndicator />}
        {error && <ErrorIndicator>{error}</ErrorIndicator>}
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        onKeyDown={onClose}
        className="flex flex-col items-end gap-2 rounded-3xl border-2 p-4"
      >
        <textarea
          {...register('prompt', { required: true })}
          autoFocus
          maxLength={1000}
          placeholder="Ask Anything..."
          className="w-full resize-none focus:outline-0"
        />
        <Button
          disabled={!formState.isValid}
          className="aspect-square size-9 rounded-full"
        >
          <ArrowUp />
        </Button>
      </form>
    </div>
  );
}
