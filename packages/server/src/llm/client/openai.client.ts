import OpenAI from 'openai';
import type {
  GenerateTextOptions,
  GenerateTextResult,
  LlmClient,
} from './client.interface';

class OpenAiClient implements LlmClient {
  private readonly apiKey = process.env.OPENAI_API_KEY;
  private readonly client = new OpenAI({ apiKey: this.apiKey });

  async generateText(
    options: GenerateTextOptions
  ): Promise<GenerateTextResult> {
    const response = await this.client.responses.create({
      model: options.model || 'gpt-5.4-mini-2026-03-17',
      input: options.prompt,
      temperature: options.temperature,
      max_output_tokens: options.maxTokens,
      instructions: options.instructions,
      previous_response_id: options.previousResponseId,
    });

    return { id: response.id, output: response.output_text };
  }

  async summarizeText(
    options: GenerateTextOptions
  ): Promise<GenerateTextResult> {
    return await this.generateText(options);
  }
}

export const openAiClient = new OpenAiClient();
