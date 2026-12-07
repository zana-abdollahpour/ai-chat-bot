import { randomUUIDv7 } from 'bun';
import { Ollama } from 'ollama';

import type {
  GenerateTextOptions,
  GenerateTextResult,
  LlmClient,
} from './client.interface';

class OllamaClient implements LlmClient {
  private readonly client = new Ollama();

  async generateText(
    options: GenerateTextOptions
  ): Promise<GenerateTextResult> {
    const output = await this.client.chat({
      model: options.model || 'tinyllama',
      messages: [
        {
          role: 'user',
          content: options.prompt,
        },
      ],
    });

    return { id: randomUUIDv7(), output: output.message.content };
  }

  async summarizeText(
    options: GenerateTextOptions
  ): Promise<GenerateTextResult> {
    return await this.generateText(options);
  }
}

export const ollamaClient = new OllamaClient();
