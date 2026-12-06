import type { LlmClient } from './client.interface';

import { openAiClient } from './openai.client';

export const llmClient: LlmClient = openAiClient;
