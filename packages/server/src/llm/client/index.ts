import type { LlmClient } from './client.interface';

import { openAiClient } from './openai.client';
import { ollamaClient } from './ollama.client';
import { huggingFaceClient } from './hugging-face.client';

export const llmClient: LlmClient = openAiClient;
