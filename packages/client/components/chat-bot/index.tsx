import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { ArrowUp } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import ky from 'ky';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ChatFormData {
  prompt: string;
}

interface ChatResponse {
  message: string;
}

interface Message {
  content: string;
  role: 'user' | 'bot';
}

export function ChatBot() {
  const conversationId = useRef(crypto.randomUUID());
  const [messages, setMessages] = useState<Message[]>([]);
  const { register, handleSubmit, reset, formState } = useForm<ChatFormData>({
    validate: (data) => data.formValues.prompt.trim().length > 0,
  });

  const onSubmit = async (data: ChatFormData) => {
    setMessages((cur) => [...cur, { content: data.prompt, role: 'user' }]);

    reset();

    const response = await ky
      .post('/api/chat', {
        json: {
          prompt: data.prompt,
          conversationId: conversationId.current,
        },
      })
      .json<ChatResponse>();

    setMessages((cur) => [...cur, { content: response.message, role: 'bot' }]);
  };

  const onClose = (e: React.KeyboardEvent<HTMLFormElement>): void => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(onSubmit)();
    }
  };

  return (
    <div>
      <div className="mb-10 flex flex-col gap-3">
        {messages.map((msg, index) => (
          <p
            key={index + msg.role}
            className={cn(
              'rounded-xl px-3 py-1',
              msg.role === 'user'
                ? 'self-end bg-blue-600 text-white'
                : 'bg-gray-100 text-black'
            )}
          >
            <ReactMarkdown>{msg.content}</ReactMarkdown>
          </p>
        ))}
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        onKeyDown={onClose}
        className="flex flex-col items-end gap-2 rounded-3xl border-2 p-4"
      >
        <textarea
          {...register('prompt', { required: true })}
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
