import { BaseProviderAdapter } from './base-provider';
import { LLMProvider, ProviderConfig } from '../types';

/**
 * Anthropic (Claude) provider adapter
 */
export class AnthropicAdapter extends BaseProviderAdapter {
  constructor() {
    const config: ProviderConfig = {
      provider: LLMProvider.ANTHROPIC,
      models: ['claude-3-opus', 'claude-3-sonnet', 'claude-3-haiku', 'claude-2.1'],
      capabilities: {
        codeGeneration: true,
        codeReview: true,
        codeRefactoring: true
      },
      constraints: {
        maxTokens: 4096,
        temperature: 1.0
      }
    };
    super(config);
  }

  formatPromptWithRules(prompt: string, rules: string[]): string {
    const ruleInstructions = this.createRuleInstructions(rules);
    return `${prompt}${ruleInstructions}

Please ensure all generated code complies with the rules specified above. Think step by step to ensure compliance.`;
  }

  validateResponse(response: string): boolean {
    // Anthropic-specific validation
    return response.length > 0;
  }
}
