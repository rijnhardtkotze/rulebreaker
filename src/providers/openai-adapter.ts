import { BaseProviderAdapter } from './base-provider';
import { LLMProvider, ProviderConfig } from '../types';

/**
 * OpenAI provider adapter
 */
export class OpenAIAdapter extends BaseProviderAdapter {
  constructor() {
    const config: ProviderConfig = {
      provider: LLMProvider.OPENAI,
      models: ['gpt-4', 'gpt-4-turbo', 'gpt-3.5-turbo'],
      capabilities: {
        codeGeneration: true,
        codeReview: true,
        codeRefactoring: true
      },
      constraints: {
        maxTokens: 4096,
        temperature: 0.7
      }
    };
    super(config);
  }

  formatPromptWithRules(prompt: string, rules: string[]): string {
    const ruleInstructions = this.createRuleInstructions(rules);
    return `${prompt}${ruleInstructions}

Remember to strictly adhere to all the rules mentioned above when generating code.`;
  }

  validateResponse(response: string): boolean {
    // OpenAI-specific validation
    return response.length > 0;
  }
}
