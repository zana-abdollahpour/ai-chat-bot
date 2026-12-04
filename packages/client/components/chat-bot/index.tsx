import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { ArrowUp } from 'lucide-react';
import ky from 'ky';

import { Button } from '@/components/ui/button';

interface ChatFormData {
  prompt: string;
}

interface ChatResponse {
  message: string;
}

export function ChatBot() {
  const conversationId = useRef(crypto.randomUUID());
  const [messages, setMessages] = useState<string[]>([]);
  const { register, handleSubmit, reset, formState } = useForm<ChatFormData>({
    validate: (data) => data.formValues.prompt.trim().length > 0,
  });

  const onSubmit = async (data: ChatFormData) => {
    setMessages((cur) => [...cur, data.prompt]);

    reset();

    const response = await ky
      .post('/api/chat', {
        json: {
          prompt: data.prompt,
          conversationId: conversationId.current,
        },
      })
      .json<ChatResponse>();

    setMessages((cur) => [...cur, response.message]);
  };

  const onClose = (e: React.KeyboardEvent<HTMLFormElement>): void => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(onSubmit)();
    }
  };

  return (
    <div>
      <div>
        {messages.map((msg, index) => (
          <p key={index}>{msg}</p>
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
