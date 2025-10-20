import { RuleManager, LLMProvider, AgentConfig, Rule, RuleType, RuleSeverity } from '../src';

/**
 * Example of creating and using custom agents with specific rule sets
 */
async function customAgentExample() {
  const ruleManager = new RuleManager();

  // Load base rules
  await ruleManager.loadRulesFromDirectory('./rules');

  // Define a custom rule for this agent
  const customRule: Rule = {
    id: 'require-typescript',
    name: 'Require TypeScript',
    description: 'All code must be TypeScript, not JavaScript',
    type: RuleType.CUSTOM,
    severity: RuleSeverity.ERROR,
    providers: [LLMProvider.ALL],
    agents: ['typescript-generator'],
    enabled: true,
    antiPattern: '\\.ts$',
    message: 'Code must be TypeScript (.ts files) with proper type annotations.'
  };

  // Configure a TypeScript code generator agent
  const typescriptAgent: AgentConfig = {
    name: 'typescript-generator',
    description: 'Generates TypeScript code with strict typing',
    provider: LLMProvider.ANTHROPIC,
    model: 'claude-3-sonnet',
    ruleSetIds: ['security-rules', 'code-style-rules', 'architecture-rules'],
    customRules: [customRule],
    overrides: [
      {
        id: 'prefer-const',
        severity: RuleSeverity.ERROR // Upgrade severity for this agent
      }
    ]
  };

  // Configure a Python code generator agent
  const pythonAgent: AgentConfig = {
    name: 'python-generator',
    description: 'Generates Python code following PEP 8',
    provider: LLMProvider.OPENAI,
    model: 'gpt-4',
    ruleSetIds: ['security-rules'],
    customRules: [
      {
        id: 'pep8-naming',
        name: 'PEP 8 Naming Convention',
        description: 'Follow PEP 8 naming conventions',
        type: RuleType.CODE_STYLE,
        severity: RuleSeverity.WARNING,
        providers: [LLMProvider.ALL],
        agents: ['python-generator'],
        enabled: true,
        pattern: 'class\\s+[a-z]',
        message: 'Class names should use PascalCase (PEP 8).'
      }
    ]
  };

  // Register agents
  ruleManager.registerAgent(typescriptAgent);
  ruleManager.registerAgent(pythonAgent);

  // Get rules for TypeScript agent
  const tsRules = ruleManager.getRulesForAgent('typescript-generator', LLMProvider.ANTHROPIC);
  console.log(`TypeScript agent has ${tsRules.length} rules`);

  // Get rules for Python agent
  const pyRules = ruleManager.getRulesForAgent('python-generator', LLMProvider.OPENAI);
  console.log(`Python agent has ${pyRules.length} rules`);

  // Validate TypeScript code
  const tsCode = `
    let name: string = "test";
    const apiKey = "secret123";
  `;

  const tsValidation = ruleManager.validateCode(tsCode, tsRules);
  console.log('\nTypeScript validation:', tsValidation.summary);

  // Validate Python code
  const pyCode = `
    class myClass:  # Should be MyClass
        pass
  `;

  const pyValidation = ruleManager.validateCode(pyCode, pyRules);
  console.log('Python validation:', pyValidation.summary);
}

// Run the example
customAgentExample().catch(console.error);
