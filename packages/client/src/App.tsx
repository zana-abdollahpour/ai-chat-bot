import { Activity, useEffect, useState } from 'react';

import { Button } from '@/components/ui/button';
import { ChatBot } from '@/components/chat-bot';
import { ReviewList } from '@/components/reviews/review-list';

type Tab = 'reviews' | 'chatbot';

function readTabFromUrl(): Tab {
  const tab = new URLSearchParams(window.location.search).get('tab');
  return tab === 'chatbot' ? 'chatbot' : 'reviews';
}

export default function App() {
  const [renderTarget, setRenderTarget] = useState<Tab>(readTabFromUrl);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get('tab') !== renderTarget) {
      url.searchParams.set('tab', renderTarget);
      window.history.replaceState({}, '', url);
    }
  }, [renderTarget]);

  return (
    <div className="flex h-dvh flex-col gap-4 p-4">
      <div className="mx-auto flex gap-2">
        <Button
          variant={renderTarget === 'reviews' ? 'default' : 'outline'}
          onClick={() => setRenderTarget('reviews')}
        >
          Reviews
        </Button>
        <Button
          variant={renderTarget === 'chatbot' ? 'default' : 'outline'}
          onClick={() => setRenderTarget('chatbot')}
        >
          Chatbot
        </Button>
      </div>

      <div className="min-h-0 flex-1">
        <Activity mode={renderTarget === 'reviews' ? 'visible' : 'hidden'}>
          <ReviewList productId={1} />
        </Activity>
        <Activity mode={renderTarget === 'chatbot' ? 'visible' : 'hidden'}>
          <ChatBot />
        </Activity>
      </div>
    </div>
  );
}
