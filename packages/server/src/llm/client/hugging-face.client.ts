import { randomUUIDv7 } from 'bun';
import { InferenceClient } from '@huggingface/inference';

import type {
  GenerateTextOptions,
  GenerateTextResult,
  LlmClient,
} from './client.interface';

class HuggingFaceClient implements LlmClient {
  private readonly client = new InferenceClient(process.env.HF_TOKEN);

  async generateText(
    options: GenerateTextOptions
  ): Promise<GenerateTextResult> {
    const output = await this.client.textGeneration({
      model: options.model || 'facebook/bart-large-cnn',
      inputs: options.prompt,
      provider: 'hf-inference',
    });

    return { id: randomUUIDv7(), output: output.generated_text };
  }

  async summarizeText(
    options: GenerateTextOptions
  ): Promise<GenerateTextResult> {
    const output = await this.client.summarization({
      model: options.model || 'facebook/bart-large-cnn',
      inputs: options.prompt,
      provider: 'hf-inference',
    });

    return { id: randomUUIDv7(), output: output.summary_text };
  }
}

export const huggingFaceClient = new HuggingFaceClient();
