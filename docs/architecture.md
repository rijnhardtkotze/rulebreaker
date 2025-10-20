# Architecture

## Overview

RuleBreaker is designed with a modular architecture that separates concerns and makes it easy to extend and customize.

## Core Components

### 1. Rule Manager (`RuleManager`)

The central component that manages all rules, rule sets, agents, and providers.

**Responsibilities:**
- Store and retrieve rules
- Manage rule sets and their relationships
- Validate code against rules
- Load/export rules from/to files
- Coordinate between agents and providers

### 2. Types (`types.ts`)

Defines all TypeScript interfaces and enums used throughout the system.

**Key Types:**
- `Rule`: Individual rule definition
- `RuleSet`: Collection of related rules
- `AgentConfig`: Agent-specific configuration
- `ProviderConfig`: Provider-specific configuration
- `ValidationResult`: Result of code validation

### 3. Provider Adapters

Adapters for different LLM providers, ensuring consistent interface across all providers.

**Structure:**
```
providers/
├── base-provider.ts      # Base adapter interface
├── openai-adapter.ts     # OpenAI implementation
├── anthropic-adapter.ts  # Anthropic implementation
├── google-adapter.ts     # Google implementation
└── index.ts              # Provider factory
```

**Provider Adapter Pattern:**
- Each provider implements `IProviderAdapter`
- `formatPromptWithRules()`: Format prompts with rule instructions
- `validateResponse()`: Validate LLM responses
- Provider-specific optimizations and constraints

### 4. Rules Storage

Rules are stored in JSON or YAML files for easy editing and version control.

**Structure:**
```
rules/
├── security-rules.json
├── code-style-rules.json
├── architecture-rules.json
└── custom-rules.yaml
```

## Data Flow

```
User Request
    ↓
Rule Manager
    ↓
┌───────────┬──────────┬────────────┐
│  Rules    │  Agent   │  Provider  │
│  Loading  │  Config  │  Adapter   │
└───────────┴──────────┴────────────┘
    ↓
Rule Selection & Filtering
    ↓
Code Validation
    ↓
Validation Result
```

## Extension Points

### Adding a New Provider

1. Create a new adapter extending `BaseProviderAdapter`
2. Implement `formatPromptWithRules()` and `validateResponse()`
3. Register with `ProviderFactory`

```typescript
class MyProviderAdapter extends BaseProviderAdapter {
  constructor() {
    super({
      provider: LLMProvider.CUSTOM,
      models: ['my-model'],
      capabilities: { /* ... */ }
    });
  }

  formatPromptWithRules(prompt: string, rules: string[]): string {
    // Custom formatting
  }
}

ProviderFactory.registerAdapter(LLMProvider.CUSTOM, new MyProviderAdapter());
```

### Adding Custom Rules

1. Create a new rule set JSON/YAML file
2. Define rules following the `Rule` interface
3. Load with `ruleManager.loadRulesFromFile()`

### Creating Custom Agents

1. Define an `AgentConfig` object
2. Specify rule sets and custom rules
3. Register with `ruleManager.registerAgent()`

## Design Patterns

### Factory Pattern
- `ProviderFactory` creates provider adapters

### Strategy Pattern
- Different validation strategies per rule type

### Repository Pattern
- `RuleManager` acts as repository for rules

### Adapter Pattern
- Provider adapters normalize different LLM interfaces

## Security Considerations

- Rules are validated before execution
- No arbitrary code execution in patterns
- File system access is restricted to configured directories
- Input validation on all public methods
