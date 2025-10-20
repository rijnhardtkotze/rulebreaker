export { BaseProviderAdapter, IProviderAdapter } from './base-provider';
export { OpenAIAdapter } from './openai-adapter';
export { AnthropicAdapter } from './anthropic-adapter';
export { GoogleAdapter } from './google-adapter';

import { LLMProvider } from '../types';
import { IProviderAdapter } from './base-provider';
import { OpenAIAdapter } from './openai-adapter';
import { AnthropicAdapter } from './anthropic-adapter';
import { GoogleAdapter } from './google-adapter';

/**
 * Provider factory
 */
export class ProviderFactory {
  private static adapters: Map<LLMProvider, IProviderAdapter> = new Map([
    [LLMProvider.OPENAI, new OpenAIAdapter()],
    [LLMProvider.ANTHROPIC, new AnthropicAdapter()],
    [LLMProvider.GOOGLE, new GoogleAdapter()]
  ]);

  static getAdapter(provider: LLMProvider): IProviderAdapter {
    const adapter = this.adapters.get(provider);
    if (!adapter) {
      throw new Error(`Provider adapter not found for: ${provider}`);
    }
    return adapter;
  }

  static registerAdapter(provider: LLMProvider, adapter: IProviderAdapter): void {
    this.adapters.set(provider, adapter);
  }

  static getAllAdapters(): Map<LLMProvider, IProviderAdapter> {
    return this.adapters;
  }
}
