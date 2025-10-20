# API Reference

## RuleManager

Main class for managing rules, rule sets, agents, and providers.

### Constructor

```typescript
constructor(config?: RuleManagerConfig)
```

**Parameters:**
- `config` (optional): Configuration options
  - `rulesDirectory`: Directory containing rule files (default: `'./rules'`)
  - `defaultProvider`: Default LLM provider (default: `LLMProvider.OPENAI`)
  - `strictMode`: Enable strict validation (default: `false`)
  - `autoLoad`: Automatically load rules on init (default: `false`)

### Methods

#### addRule

```typescript
addRule(rule: Rule): void
```

Add a single rule to the manager.

#### addRules

```typescript
addRules(rules: Rule[]): void
```

Add multiple rules at once.

#### getRule

```typescript
getRule(id: string): Rule | undefined
```

Retrieve a specific rule by ID.

#### getAllRules

```typescript
getAllRules(): Rule[]
```

Get all registered rules.

#### addRuleSet

```typescript
addRuleSet(ruleSet: RuleSet): void
```

Add a rule set (automatically adds all contained rules).

#### getRuleSet

```typescript
getRuleSet(name: string): RuleSet | undefined
```

Retrieve a rule set by name.

#### registerAgent

```typescript
registerAgent(agentConfig: AgentConfig): void
```

Register an agent configuration.

#### registerProvider

```typescript
registerProvider(providerConfig: ProviderConfig): void
```

Register a provider configuration.

#### getRulesForAgent

```typescript
getRulesForAgent(agentName: string, provider?: LLMProvider): Rule[]
```

Get all applicable rules for a specific agent and provider.

**Returns:** Filtered and merged rules based on agent configuration.

#### getRulesForProvider

```typescript
getRulesForProvider(provider: LLMProvider): Rule[]
```

Get all rules applicable to a specific provider.

#### validateCode

```typescript
validateCode(code: string, rules: Rule[]): ValidationResult
```

Validate code against a set of rules.

**Returns:** Validation result with violations and summary.

#### loadRulesFromFile

```typescript
async loadRulesFromFile(filePath: string): Promise<void>
```

Load rules from a JSON or YAML file.

#### loadRulesFromDirectory

```typescript
async loadRulesFromDirectory(dirPath: string): Promise<void>
```

Load all rule files from a directory.

#### exportRules

```typescript
exportRules(): string
```

Export all rules, rule sets, agents, and providers as JSON string.

#### exportRulesToYaml

```typescript
exportRulesToYaml(): string
```

Export all rules, rule sets, agents, and providers as YAML string.

#### clear

```typescript
clear(): void
```

Clear all rules, rule sets, agents, and providers.

## ProviderFactory

Factory for creating and managing provider adapters.

### Methods

#### getAdapter

```typescript
static getAdapter(provider: LLMProvider): IProviderAdapter
```

Get the adapter for a specific provider.

#### registerAdapter

```typescript
static registerAdapter(provider: LLMProvider, adapter: IProviderAdapter): void
```

Register a custom provider adapter.

#### getAllAdapters

```typescript
static getAllAdapters(): Map<LLMProvider, IProviderAdapter>
```

Get all registered adapters.

## Provider Adapters

### IProviderAdapter Interface

```typescript
interface IProviderAdapter {
  getProvider(): LLMProvider;
  getConfig(): ProviderConfig;
  formatPromptWithRules(prompt: string, rules: string[]): string;
  validateResponse(response: string): boolean;
}
```

### BaseProviderAdapter

Abstract base class for provider adapters.

#### formatPromptWithRules

```typescript
abstract formatPromptWithRules(prompt: string, rules: string[]): string
```

Format a prompt with rule instructions for the specific provider.

#### validateResponse

```typescript
validateResponse(response: string): boolean
```

Validate a response from the provider (default implementation returns `true`).

### Built-in Adapters

- **OpenAIAdapter**: Adapter for OpenAI GPT models
- **AnthropicAdapter**: Adapter for Anthropic Claude models
- **GoogleAdapter**: Adapter for Google PaLM/Gemini models

## Types

### LLMProvider

```typescript
enum LLMProvider {
  OPENAI = 'openai',
  ANTHROPIC = 'anthropic',
  GOOGLE = 'google',
  COHERE = 'cohere',
  CUSTOM = 'custom',
  ALL = '*'
}
```

### RuleSeverity

```typescript
enum RuleSeverity {
  ERROR = 'error',
  WARNING = 'warning',
  INFO = 'info'
}
```

### RuleType

```typescript
enum RuleType {
  CODE_STYLE = 'code-style',
  SECURITY = 'security',
  ARCHITECTURE = 'architecture',
  BEST_PRACTICES = 'best-practices',
  PROVIDER_SPECIFIC = 'provider-specific',
  CUSTOM = 'custom'
}
```

### Rule

```typescript
interface Rule {
  id: string;
  name: string;
  description: string;
  type: RuleType;
  severity: RuleSeverity;
  providers: LLMProvider[] | ['*'];
  agents: string[] | ['*'];
  enabled: boolean;
  pattern?: string;
  antiPattern?: string;
  message: string;
  metadata?: Record<string, any>;
}
```

### ValidationResult

```typescript
interface ValidationResult {
  isValid: boolean;
  violations: RuleViolation[];
  summary: {
    total: number;
    errors: number;
    warnings: number;
    info: number;
  };
}
```

### RuleViolation

```typescript
interface RuleViolation {
  ruleId: string;
  ruleName: string;
  severity: RuleSeverity;
  message: string;
  line?: number;
  column?: number;
  context?: string;
}
```

## Usage Example

```typescript
import { RuleManager, LLMProvider } from 'rulebreaker';

const ruleManager = new RuleManager();
await ruleManager.loadRulesFromDirectory('./rules');

const rules = ruleManager.getRulesForProvider(LLMProvider.ANTHROPIC);
const validation = ruleManager.validateCode(code, rules);

if (!validation.isValid) {
  console.log('Violations:', validation.violations);
}
```
