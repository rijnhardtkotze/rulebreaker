import { BaseProviderAdapter } from './base-provider';
import { LLMProvider, ProviderConfig } from '../types';

/**
 * Google (PaLM/Gemini) provider adapter
 */
export class GoogleAdapter extends BaseProviderAdapter {
  constructor() {
    const config: ProviderConfig = {
      provider: LLMProvider.GOOGLE,
      models: ['gemini-pro', 'gemini-ultra', 'palm-2'],
      capabilities: {
        codeGeneration: true,
        codeReview: true,
        codeRefactoring: true
      },
      constraints: {
        maxTokens: 2048,
        temperature: 0.8
      }
    };
    super(config);
  }

  formatPromptWithRules(prompt: string, rules: string[]): string {
    const ruleInstructions = this.createRuleInstructions(rules);
    return `Task: ${prompt}

Code Generation Rules:${ruleInstructions}

Generate code that follows all the above rules.`;
  }

  validateResponse(response: string): boolean {
    // Google-specific validation
    return response.length > 0;
  }
}
