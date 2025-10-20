# Rule Definition Guide

## Rule Structure

A rule is defined by the following properties:

```typescript
interface Rule {
  id: string;              // Unique identifier
  name: string;            // Human-readable name
  description: string;     // Detailed description
  type: RuleType;          // Rule category
  severity: RuleSeverity;  // Error, warning, or info
  providers: LLMProvider[] | ['*'];  // Applicable providers
  agents: string[] | ['*']; // Applicable agents
  enabled: boolean;        // Enable/disable rule
  pattern?: string;        // Regex pattern to detect violations
  antiPattern?: string;    // Regex pattern that should exist
  message: string;         // Violation message
  metadata?: Record<string, any>; // Additional data
}
```

## Rule Types

### 1. Security Rules (`security`)

Rules that enforce security best practices.

**Example:**
```json
{
  "id": "no-eval",
  "name": "No eval() usage",
  "description": "Prohibits the use of eval() function",
  "type": "security",
  "severity": "error",
  "providers": ["*"],
  "agents": ["*"],
  "enabled": true,
  "pattern": "eval\\s*\\(",
  "message": "Use of eval() is prohibited due to security risks"
}
```

### 2. Code Style Rules (`code-style`)

Rules for formatting and coding conventions.

**Example:**
```json
{
  "id": "no-var",
  "name": "No var declarations",
  "description": "Use let or const instead of var",
  "type": "code-style",
  "severity": "warning",
  "providers": ["*"],
  "agents": ["*"],
  "enabled": true,
  "pattern": "\\bvar\\s+",
  "message": "Use 'let' or 'const' instead of 'var'"
}
```

### 3. Architecture Rules (`architecture`)

Rules for architectural patterns and structure.

**Example:**
```json
{
  "id": "no-global-state",
  "name": "Avoid global state",
  "description": "Minimize use of global variables",
  "type": "architecture",
  "severity": "warning",
  "providers": ["*"],
  "agents": ["*"],
  "enabled": true,
  "message": "Avoid global state. Encapsulate within classes or modules"
}
```

### 4. Best Practices Rules (`best-practices`)

General best practice guidelines.

**Example:**
```json
{
  "id": "require-error-handling",
  "name": "Error handling required",
  "description": "All async operations should have error handling",
  "type": "best-practices",
  "severity": "warning",
  "providers": ["*"],
  "agents": ["*"],
  "enabled": true,
  "pattern": "await\\s+\\w+.*(?!try|catch)",
  "message": "Add proper error handling for async operations"
}
```

## Severity Levels

### Error (`error`)
Critical violations that must be fixed. Code validation will fail.

### Warning (`warning`)
Important issues that should be addressed but don't fail validation.

### Info (`info`)
Suggestions and informational messages.

## Pattern Matching

### Pattern Property

The `pattern` property defines a regex that, when matched, indicates a violation.

**Example:**
```json
{
  "pattern": "console\\.log\\(",
  "message": "Remove console.log from production code"
}
```

### Anti-Pattern Property

The `antiPattern` property defines a regex that should exist. If it doesn't match, it's a violation.

**Example:**
```json
{
  "antiPattern": "validate.*input",
  "message": "Input validation is required"
}
```

## Provider and Agent Targeting

### Wildcard (`*`)

Apply to all providers or agents:
```json
{
  "providers": ["*"],
  "agents": ["*"]
}
```

### Specific Targets

Apply to specific providers or agents:
```json
{
  "providers": ["openai", "anthropic"],
  "agents": ["code-generator", "refactoring-agent"]
}
```

## Rule Set Structure

Group related rules into rule sets:

```json
{
  "name": "security-rules",
  "description": "Security-focused rules",
  "version": "1.0.0",
  "rules": [
    { /* rule 1 */ },
    { /* rule 2 */ }
  ],
  "extends": ["base-rules"],
  "metadata": {
    "author": "Security Team",
    "category": "security"
  }
}
```

## Best Practices

1. **Use Clear IDs**: Use kebab-case for rule IDs (e.g., `no-eval`, `require-validation`)

2. **Write Descriptive Messages**: Messages should explain why the rule exists and how to fix violations

3. **Test Patterns**: Test regex patterns thoroughly to avoid false positives/negatives

4. **Document Metadata**: Use metadata to add context, references, or additional information

5. **Version Rule Sets**: Always version your rule sets for tracking changes

6. **Organize by Type**: Group rules by type in separate files for better organization

## Examples

See the `rules/` directory for complete examples:
- `security-rules.json`
- `code-style-rules.json`
- `architecture-rules.json`
