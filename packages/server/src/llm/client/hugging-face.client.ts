import { randomUUIDv7 } from 'bun';
import { InferenceClient } from '@huggingface/inference';

import type {
  GenerateTextOptions,
  GenerateTextResult,
  LlmClient,
} from './client.interface';

class HuggingFaceClient implements LlmClient {
  private readonly client = new InferenceClient(process.env.HF_TOKEN);
  private readonly model = 'tinyllama';

  async generateText(
    options: GenerateTextOptions
  ): Promise<GenerateTextResult> {
    const output = await this.client.textGeneration({
      model: this.model,
      inputs: options.prompt,
      provider: 'hf-inference',
    });

    return { id: randomUUIDv7(), output: output.generated_text };
  }

  async summarizeText(
    options: GenerateTextOptions
  ): Promise<GenerateTextResult> {
    const output = await this.client.summarization({
      model: this.model,
      inputs: options.prompt,
      provider: 'hf-inference',
    });

    return { id: randomUUIDv7(), output: output.summary_text };
  }
}

export const huggingFaceClient = new HuggingFaceClient();
