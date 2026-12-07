import { TypingIndicator } from './typing-indicator';
import { ErrorIndicator } from '../common/error-indicator';
import { ChatMessages } from './chat-messages';
import { ChatInput } from './chat-input';

import { useChatMessages } from './use-chat-messages';

export function ChatBot() {
  const { messages, isBotTyping, error, onSubmit } = useChatMessages();

  return (
    <div>
      <div className="mb-10 flex h-full flex-col gap-3 overflow-y-auto">
        <ChatMessages messages={messages} />
        <TypingIndicator show={isBotTyping} />
        <ErrorIndicator error={error} />
      </div>

      <ChatInput onSubmit={onSubmit} />
    </div>
  );
}
