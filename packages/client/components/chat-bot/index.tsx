import { TypingIndicator } from './typing-indicator';
import { ErrorIndicator } from './error-indicator';
import { ChatMessages } from './chat-messages';
import { ChatInput } from './chat-input';

import { useChat } from './use-chat';

export function ChatBot() {
  const { messages, isBotTyping, error, onSubmit } = useChat();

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
