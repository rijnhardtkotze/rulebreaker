import { LLMProvider, ProviderConfig } from '../types';

/**
 * Base provider adapter interface
 */
export interface IProviderAdapter {
  getProvider(): LLMProvider;
  getConfig(): ProviderConfig;
  formatPromptWithRules(prompt: string, rules: string[]): string;
  validateResponse(response: string): boolean;
}

/**
 * Base provider adapter class
 */
export abstract class BaseProviderAdapter implements IProviderAdapter {
  protected config: ProviderConfig;

  constructor(config: ProviderConfig) {
    this.config = config;
  }

  getProvider(): LLMProvider {
    return this.config.provider;
  }

  getConfig(): ProviderConfig {
    return this.config;
  }

  /**
   * Format prompt with rules - to be implemented by specific providers
   */
  abstract formatPromptWithRules(prompt: string, rules: string[]): string;

  /**
   * Validate response - to be implemented by specific providers
   */
  validateResponse(response: string): boolean {
    return true; // Default implementation
  }

  /**
   * Helper to create rule instructions
   */
  protected createRuleInstructions(rules: string[]): string {
    if (rules.length === 0) {
      return '';
    }

    return `\n\nPlease follow these rules:\n${rules.map((rule, i) => `${i + 1}. ${rule}`).join('\n')}`;
  }
}
