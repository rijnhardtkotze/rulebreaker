import { RuleManager, LLMProvider, ProviderFactory } from '../src';

/**
 * Example of integrating with different LLM providers
 */
async function providerIntegrationExample() {
  const ruleManager = new RuleManager();

  // Load rules
  await ruleManager.loadRulesFromDirectory('./rules');

  // Get provider adapters
  const openAIAdapter = ProviderFactory.getAdapter(LLMProvider.OPENAI);
  const anthropicAdapter = ProviderFactory.getAdapter(LLMProvider.ANTHROPIC);
  const googleAdapter = ProviderFactory.getAdapter(LLMProvider.GOOGLE);

  // Define a code generation prompt
  const basePrompt = 'Generate a function that validates user email addresses';

  // Get rules for each provider
  const openAIRules = ruleManager.getRulesForProvider(LLMProvider.OPENAI);
  const anthropicRules = ruleManager.getRulesForProvider(LLMProvider.ANTHROPIC);
  const googleRules = ruleManager.getRulesForProvider(LLMProvider.GOOGLE);

  // Convert rules to string descriptions
  const openAIRuleStrings = openAIRules.map(r => `${r.name}: ${r.message}`);
  const anthropicRuleStrings = anthropicRules.map(r => `${r.name}: ${r.message}`);
  const googleRuleStrings = googleRules.map(r => `${r.name}: ${r.message}`);

  // Format prompts for each provider
  const openAIPrompt = openAIAdapter.formatPromptWithRules(basePrompt, openAIRuleStrings);
  const anthropicPrompt = anthropicAdapter.formatPromptWithRules(basePrompt, anthropicRuleStrings);
  const googlePrompt = googleAdapter.formatPromptWithRules(basePrompt, googleRuleStrings);

  console.log('OpenAI Prompt:');
  console.log(openAIPrompt);
  console.log('\n' + '='.repeat(80) + '\n');

  console.log('Anthropic Prompt:');
  console.log(anthropicPrompt);
  console.log('\n' + '='.repeat(80) + '\n');

  console.log('Google Prompt:');
  console.log(googlePrompt);
  console.log('\n' + '='.repeat(80) + '\n');

  // Display provider configurations
  console.log('Provider Configurations:');
  console.log('\nOpenAI:', openAIAdapter.getConfig());
  console.log('\nAnthropic:', anthropicAdapter.getConfig());
  console.log('\nGoogle:', googleAdapter.getConfig());

  // Example: Simulate code generation and validation
  const generatedCode = `
    function validateEmail(email: string): boolean {
      const regex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
      return regex.test(email);
    }
  `;

  // Validate with OpenAI rules
  const validation = ruleManager.validateCode(generatedCode, openAIRules);
  console.log('\nValidation Results:');
  console.log(`Valid: ${validation.isValid}`);
  console.log(`Violations: ${validation.summary.total}`);
}

// Run the example
providerIntegrationExample().catch(console.error);
