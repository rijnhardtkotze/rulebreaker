# RuleBreaker

A comprehensive rule management system for agentic code generation across different LLM providers and agents.

## 🚀 Autonomous Agent Engine (In Development)

RuleBreaker is evolving into a **generalist autonomous rule engine** with support for:
- ✨ **Claude Code Integration**: Native support for Claude Code agents and sub-agents
- 🔌 **MCP Server Support**: Connect to Model Context Protocol servers for external context
- 💾 **Open Memory**: Stateless context persistence across sessions
- 📝 **agents.md Configuration**: Codex-style agent definition files
- 🤖 **Autonomous Operation**: Intelligent decision-making and self-correction

**📋 See the implementation plan:** [docs/PLAN_SUMMARY.md](docs/PLAN_SUMMARY.md)

---

## Current Features

- **Multi-Provider Support**: Works with OpenAI, Anthropic, Google, and other LLM providers
- **Agent-Specific Rules**: Define different rule sets for different agents
- **Rule Types**: Support for code style, security, architectural patterns, and best practices
- **Validation Engine**: Validate code against defined rules
- **Flexible Storage**: File-based rule storage with JSON/YAML support
- **Type-Safe**: Built with TypeScript for complete type safety
- **Extensible**: Easy to add custom rules and providers

## Installation

```bash
npm install rulebreaker
```

## Quick Start

```typescript
import { RuleManager, LLMProvider } from 'rulebreaker';

// Initialize the rule manager
const ruleManager = new RuleManager();

// Load rules from file
await ruleManager.loadRulesFromFile('./rules/my-rules.json');

// Get rules for a specific provider and agent
const rules = ruleManager.getRulesForAgent('code-generator', LLMProvider.ANTHROPIC);

// Validate code against rules
const validation = ruleManager.validateCode(code, rules);
if (!validation.isValid) {
  console.log('Validation errors:', validation.errors);
}
```

## Rule Structure

Rules are defined in JSON or YAML format:

```json
{
  "id": "no-eval",
  "name": "Prohibit eval usage",
  "description": "Prevents the use of eval() for security reasons",
  "type": "security",
  "severity": "error",
  "providers": ["openai", "anthropic", "google"],
  "agents": ["*"],
  "pattern": "eval\\(",
  "message": "Use of eval() is prohibited for security reasons"
}
```

## Rule Types

- **code-style**: Formatting and style conventions
- **security**: Security-related constraints
- **architecture**: Architectural patterns and structure
- **best-practices**: General best practices
- **provider-specific**: Provider-specific constraints

## Supported LLM Providers

- OpenAI (GPT-4, GPT-3.5, etc.)
- Anthropic (Claude)
- Google (PaLM, Gemini)
- Cohere
- Custom providers (extensible)

## Documentation

### Planning & Architecture
- **[Plan Summary](docs/PLAN_SUMMARY.md)** - Quick overview of autonomous agent features
- **[Detailed Plan](docs/autonomous-agent-plan.md)** - Complete architecture and specifications
- **[Implementation Roadmap](docs/implementation-roadmap.md)** - Timeline and deliverables
- **[agents.md Example](agents.md)** - Sample agent configuration file

### Current Documentation
- [Architecture](docs/architecture.md)
- [Rule Definition Guide](docs/rule-definition.md)
- [Provider Integration](docs/provider-integration.md)
- [API Reference](docs/api-reference.md)

## Examples

See the `examples/` directory for usage examples:

- [Basic Usage](examples/basic-usage.ts)
- [Custom Rules](examples/custom-rules.ts)
- [Provider-Specific Rules](examples/provider-rules.ts)

## Contributing

Contributions are welcome! Please read the contributing guidelines before submitting PRs.

## License

MIT
