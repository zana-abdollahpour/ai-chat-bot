import { ArrowUp } from 'lucide-react';
import { useForm } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import type { ChatFormData } from './use-chat-messages';

interface ChatInputProps {
  onSubmit: (data: ChatFormData) => void;
}

export function ChatInput({ onSubmit }: ChatInputProps) {
  const { register, handleSubmit, reset, formState } = useForm<ChatFormData>({
    validate: (data) => data.formValues.prompt.trim().length > 0,
  });

  const handleFormSubmit = handleSubmit((data: ChatFormData): void => {
    reset({ prompt: '' });
    onSubmit(data);
  });

  const handleKeyDown = (e: React.KeyboardEvent<HTMLFormElement>): void => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleFormSubmit();
    }
  };

  return (
    <form
      onSubmit={handleFormSubmit}
      onKeyDown={handleKeyDown}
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
  );
}
