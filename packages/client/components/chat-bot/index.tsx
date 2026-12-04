import { useEffect, useRef, useState } from 'react';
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
  const conversationIdRef = useRef(crypto.randomUUID());
  const lastMessageRef = useRef<HTMLDivElement>(null);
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

  const onCopyMessage = (
    e: React.ClipboardEvent<HTMLParagraphElement>
  ): void => {
    const selection = window.getSelection()?.toString().trim();
    if (selection) {
      e.preventDefault();
      e.target;
      e.clipboardData.setData('text/plain', selection);
    }
  };

  useEffect(() => {
    if (lastMessageRef.current) {
      lastMessageRef.current.scrollIntoView({ behavior: 'smooth' });
    }
    return () => {};
  }, [messages]);

  return (
    <div>
      <div className="mb-10 flex h-full flex-col gap-3 overflow-y-auto">
        {messages.map((msg, index) => (
          <div
            {...(index === messages.length - 1 && { ref: lastMessageRef })}
            onCopy={onCopyMessage}
            key={index + msg.role}
            className={cn(
              'rounded-xl px-3 py-1',
              msg.role === 'user'
                ? 'self-end bg-blue-600 text-white'
                : 'bg-gray-100 text-black'
            )}
          >
            <ReactMarkdown>{msg.content}</ReactMarkdown>
          </div>
        ))}

        {isBotTyping && (
          <div className="flex gap-1 self-start rounded-xl bg-gray-200 px-3 py-3">
            <div className="size-2 animate-pulse rounded-full bg-gray-800 delay-0" />
            <div className="size-2 animate-pulse rounded-full bg-gray-800 delay-200" />
            <div className="size-2 animate-pulse rounded-full bg-gray-800 delay-400" />
          </div>
        )}
        {error && <p className="text-red-500">{error}</p>}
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
