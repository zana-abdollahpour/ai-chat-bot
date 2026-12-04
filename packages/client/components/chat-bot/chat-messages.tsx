import { useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';

import { cn } from '@/lib/utils';

export interface Message {
  content: string;
  role: 'user' | 'bot';
}

interface ChatMessagesProps {
  messages: Message[];
}

export function ChatMessages({ messages }: ChatMessagesProps) {
  const lastMessageRef = useRef<HTMLDivElement>(null);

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
    <div className="flex flex-col gap-3">
      {messages.map((msg, index) => (
        <div
          {...(index === messages.length - 1 && { ref: lastMessageRef })}
          onCopy={onCopyMessage}
          key={index + msg.role}
          className={cn(
            'rounded-xl px-3 py-1',
            msg.role === 'user' && 'self-end bg-blue-600 text-white',
            msg.role === 'bot' && 'bg-gray-100 text-black'
          )}
        >
          <ReactMarkdown>{msg.content}</ReactMarkdown>
        </div>
      ))}
    </div>
  );
}
