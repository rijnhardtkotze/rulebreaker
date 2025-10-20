import { RuleManager, LLMProvider } from '../src';

/**
 * Basic usage example
 */
async function basicUsage() {
  // Create a rule manager
  const ruleManager = new RuleManager({
    rulesDirectory: './rules',
    defaultProvider: LLMProvider.ANTHROPIC,
    strictMode: true
  });

  // Load rules from files
  await ruleManager.loadRulesFromFile('./rules/security-rules.json');
  await ruleManager.loadRulesFromFile('./rules/code-style-rules.json');

  // Or load all rules from a directory
  await ruleManager.loadRulesFromDirectory('./rules');

  // Get all rules
  const allRules = ruleManager.getAllRules();
  console.log(`Loaded ${allRules.length} rules`);

  // Get rules for a specific provider
  const anthropicRules = ruleManager.getRulesForProvider(LLMProvider.ANTHROPIC);
  console.log(`Anthropic rules: ${anthropicRules.length}`);

  // Validate code against rules
  const codeToValidate = `
    const apiKey = "sk-1234567890abcdef";
    var oldStyleVar = "bad";
    eval("some code");
  `;

  const validation = ruleManager.validateCode(codeToValidate, anthropicRules);

  console.log('\nValidation Results:');
  console.log(`Valid: ${validation.isValid}`);
  console.log(`Total violations: ${validation.summary.total}`);
  console.log(`Errors: ${validation.summary.errors}`);
  console.log(`Warnings: ${validation.summary.warnings}`);

  if (validation.violations.length > 0) {
    console.log('\nViolations:');
    validation.violations.forEach(v => {
      console.log(`- [${v.severity}] ${v.ruleName}: ${v.message}`);
      if (v.line) {
        console.log(`  Line ${v.line}: ${v.context}`);
      }
    });
  }
}

// Run the example
basicUsage().catch(console.error);
