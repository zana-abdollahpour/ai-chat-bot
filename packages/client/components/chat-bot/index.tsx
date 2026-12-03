import { ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ChatBot() {
  return (
    <div className="flex flex-col items-end gap-2 rounded-3xl border-2 p-4">
      <textarea
        maxLength={1000}
        placeholder="Ask Anything..."
        className="w-full resize-none focus:outline-0"
      />

      <Button className="aspect-square size-9 rounded-full">
        <ArrowUp />
      </Button>
    </div>
  );
}
