export interface GenerateTextOptions {
  prompt: string;
  model?: string;
  temperature?: number;
  maxTokens?: number;
  instructions?: string;
  previousResponseId?: string;
}

export interface GenerateTextResult {
  id: string;
  output: string;
}

export interface LlmClient {
  generateText(options: GenerateTextOptions): Promise<GenerateTextResult>;
  summarizeText(options: GenerateTextOptions): Promise<GenerateTextResult>;
}
