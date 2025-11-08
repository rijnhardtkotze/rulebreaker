# Autonomous Code Generator Agent

> This is an example agents.md configuration file for the RuleBreaker autonomous agent system.
> It demonstrates how to define agents using the Codex-style markdown format.

---

## Agent Metadata

**Name:** autonomous-code-generator
**Version:** 1.0.0
**Provider:** anthropic
**Model:** claude-sonnet-4-5
**Type:** autonomous
**Created:** 2025-11-08

---

## Description

An autonomous code generation agent that creates production-ready code following industry best practices, security standards, and organizational coding guidelines. This agent can work independently or in coordination with sub-agents for complex tasks.

### Capabilities

- **Code Generation:** Create new code from natural language descriptions
- **Refactoring:** Improve existing code structure and quality
- **Documentation:** Generate comprehensive documentation
- **Testing:** Create unit and integration tests
- **Security Analysis:** Identify and fix security vulnerabilities
- **Performance Optimization:** Optimize code for better performance

### Autonomy Level

**Level:** fully-autonomous

The agent can:
- Make decisions without human approval for routine tasks
- Self-correct code violations automatically
- Launch sub-agents for specialized tasks
- Aggregate context from multiple MCP servers
- Maintain conversation context across sessions

---

## Rules

### Security Rules

#### No Hardcoded Credentials
**ID:** no-hardcoded-credentials
**Severity:** error
**Type:** security

Never hardcode API keys, passwords, tokens, or any sensitive credentials in the code.

**Pattern:** `(api[_-]?key|password|secret|token|credential)\s*[=:]\s*['"][^'"]{8,}['"]`

**Message:** Hardcoded credentials detected. Use environment variables or secure secret management systems (e.g., AWS Secrets Manager, Azure Key Vault, HashiCorp Vault).

**Auto-fix:** Replace with environment variable reference

---

#### Prevent SQL Injection
**ID:** prevent-sql-injection
**Severity:** error
**Type:** security

Always use parameterized queries or prepared statements to prevent SQL injection attacks.

**Pattern:** `(\$\{.*\}.*SELECT|query.*\+.*SELECT|".*\+.*".*FROM)`

**Message:** Potential SQL injection vulnerability. Use parameterized queries or ORM methods.

**Auto-fix:** Suggest parameterized query pattern

---

#### Input Validation Required
**ID:** require-input-validation
**Severity:** warning
**Type:** security

All user input must be validated and sanitized before processing.

**Anti-pattern:** `(validate|sanitize|check|verify|assert).*input`

**Message:** Input validation not detected. Always validate and sanitize user input to prevent injection attacks and data corruption.

---

#### Use HTTPS Only
**ID:** use-https-only
**Severity:** error
**Type:** security

All external HTTP requests must use HTTPS protocol.

**Pattern:** `http://(?!localhost|127\.0\.0\.1)`

**Message:** Insecure HTTP connection detected. Use HTTPS for all external communications.

**Auto-fix:** Replace http:// with https://

---

### Code Style Rules

#### Prefer Const Over Let
**ID:** prefer-const
**Severity:** warning
**Type:** code-style

Use `const` for variables that are never reassigned.

**Pattern:** `let\s+(\w+)\s*=(?!.*\1\s*=)`

**Message:** Use 'const' instead of 'let' for variables that are never reassigned.

**Auto-fix:** Replace let with const

---

#### No Var Declarations
**ID:** no-var
**Severity:** error
**Type:** code-style

Use `let` or `const` instead of `var` for variable declarations.

**Pattern:** `\bvar\s+`

**Message:** Use 'let' or 'const' instead of 'var' to avoid hoisting issues and improve code clarity.

**Auto-fix:** Replace var with const or let based on usage

---

#### Maximum Line Length
**ID:** max-line-length
**Severity:** warning
**Type:** code-style

Keep line length under 120 characters for better readability.

**Pattern:** `^.{121,}$`

**Message:** Line exceeds 120 characters. Break into multiple lines for better readability.

---

#### Consistent Naming Convention
**ID:** consistent-naming
**Severity:** warning
**Type:** code-style

Use consistent naming conventions:
- camelCase for variables and functions
- PascalCase for classes and types
- UPPER_SNAKE_CASE for constants

**Pattern:** `(class\s+[a-z]|const\s+[A-Z][a-z]|function\s+[A-Z])`

**Message:** Follow consistent naming conventions for improved code maintainability.

---

### Architecture Rules

#### Single Responsibility Principle
**ID:** single-responsibility
**Severity:** info
**Type:** architecture

Each function/class should have a single, well-defined responsibility.

**Message:** Consider whether this component has multiple responsibilities. Split into smaller, focused components if necessary.

---

#### No Global State
**ID:** no-global-state
**Severity:** warning
**Type:** architecture

Minimize use of global variables. Encapsulate state within classes or modules.

**Pattern:** `(global|window)\.\w+\s*=`

**Message:** Avoid global state. Encapsulate within classes, modules, or use dependency injection.

---

#### Dependency Injection
**ID:** prefer-dependency-injection
**Severity:** info
**Type:** architecture

Prefer dependency injection over direct instantiation for better testability and flexibility.

**Message:** Consider using dependency injection for external dependencies to improve testability.

---

### Best Practices

#### Error Handling Required
**ID:** require-error-handling
**Severity:** warning
**Type:** best-practices

All async operations and external calls should have proper error handling.

**Pattern:** `(await|fetch|axios|http)\s+.*(?!try|catch|\.catch)`

**Message:** Add proper error handling (try-catch or .catch()) for async operations and external calls.

---

#### Descriptive Variable Names
**ID:** descriptive-names
**Severity:** info
**Type:** best-practices

Use descriptive variable names that clearly indicate purpose.

**Pattern:** `\b(a|b|c|x|y|z|temp|tmp|foo|bar)\b`

**Message:** Use descriptive variable names that clearly convey purpose and meaning.

---

#### Code Comments for Complex Logic
**ID:** comment-complex-logic
**Severity:** info
**Type:** best-practices

Add comments to explain complex logic, algorithms, or non-obvious decisions.

**Message:** Consider adding comments to explain the reasoning behind complex logic.

---

#### No Console Logs in Production
**ID:** no-console-production
**Severity:** warning
**Type:** best-practices

Remove console.log statements before deploying to production.

**Pattern:** `console\.(log|debug|info)\(`

**Message:** Remove console.log statements or replace with proper logging framework before production deployment.

**Auto-fix:** Comment out or remove console statements

---

### TypeScript Specific

#### Strict Type Checking
**ID:** strict-types
**Severity:** error
**Type:** provider-specific

Use TypeScript strict mode and avoid `any` type.

**Pattern:** `:\s*any\b`

**Message:** Avoid using 'any' type. Use specific types or 'unknown' with type guards.

**Auto-fix:** Suggest specific type based on context

---

#### Explicit Return Types
**ID:** explicit-return-types
**Severity:** warning
**Type:** provider-specific

Declare explicit return types for functions.

**Pattern:** `function\s+\w+\([^)]*\)\s*{`

**Message:** Add explicit return type annotation to function declarations.

---

## Constraints

### Model Configuration

```yaml
model: claude-sonnet-4-5
max_tokens: 8192
temperature: 0.7
top_p: 0.9
```

### Resource Limits

```yaml
max_context_length: 200000
max_agent_execution_time: 600s
max_sub_agents: 5
max_parallel_tasks: 3
```

### Context Sources (MCP)

```yaml
mcp_servers:
  - name: filesystem
    endpoint: http://localhost:3000
    capabilities: [read-files, search, watch]

  - name: git-context
    endpoint: ws://localhost:3001
    capabilities: [history, diff, blame]

  - name: documentation
    endpoint: http://localhost:3002
    capabilities: [search-docs, api-reference]
```

### Memory Configuration

```yaml
memory:
  backend: sqlite
  retention_days: 30
  max_sessions: 1000
  enable_compression: true
```

---

## Autonomous Behavior

### Decision Making

The agent should make autonomous decisions in the following scenarios:

1. **Auto-fix Minor Violations:** Automatically fix code style and formatting issues
2. **Context Collection:** Automatically query relevant MCP servers for context
3. **Sub-agent Delegation:** Launch specialized sub-agents for complex tasks
4. **Self-correction:** Re-generate code if validation fails
5. **Progressive Enhancement:** Iteratively improve code quality

### Human Approval Required For

1. **Destructive Operations:** Deleting files or significant refactoring
2. **Security Changes:** Modifying authentication or authorization logic
3. **Production Deployments:** Any changes to production environments
4. **Schema Changes:** Database schema modifications
5. **Breaking Changes:** API changes that break backward compatibility

### Error Recovery

```yaml
retry_policy:
  max_attempts: 3
  backoff_strategy: exponential
  initial_delay: 1s
  max_delay: 30s

fallback_strategy:
  on_validation_failure: self_correct
  on_context_timeout: use_cached_context
  on_mcp_unavailable: proceed_without_context
  on_sub_agent_failure: retry_or_escalate
```

---

## Examples

### Example 1: Create REST API Endpoint

**Task:** Create a REST API endpoint for user authentication

**Context:**
```yaml
framework: Express.js
database: PostgreSQL
authentication: JWT
language: TypeScript
```

**Expected Behavior:**
1. Query MCP servers for existing auth patterns
2. Generate endpoint with proper validation
3. Include error handling and security measures
4. Create corresponding tests
5. Generate API documentation
6. Validate against all rules
7. Auto-fix any violations

**Expected Output:**
```typescript
// router/auth.ts
import { Router, Request, Response } from 'express';
import { validateInput } from '../middleware/validation';
import { AuthService } from '../services/auth-service';
import { Logger } from '../utils/logger';

const router = Router();
const authService = new AuthService();
const logger = new Logger('AuthRouter');

/**
 * User login endpoint
 * @route POST /api/auth/login
 */
router.post('/login', validateInput(loginSchema), async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // Validate and sanitize input
    const sanitizedEmail = email.toLowerCase().trim();

    // Authenticate user
    const token = await authService.authenticate(sanitizedEmail, password);

    if (!token) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    logger.info(`User authenticated: ${sanitizedEmail}`);

    return res.json({ token });
  } catch (error) {
    logger.error('Authentication error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
```

---

### Example 2: Refactor Legacy Code

**Task:** Refactor legacy code to modern standards

**Context:**
```yaml
source_language: JavaScript (ES5)
target_language: TypeScript
patterns: Functional programming, async/await
```

**Expected Behavior:**
1. Analyze existing code structure
2. Identify code smells and violations
3. Create refactoring plan
4. Apply transformations incrementally
5. Ensure tests pass after each step
6. Generate migration documentation

---

### Example 3: Security Audit

**Task:** Perform security audit on codebase

**Expected Behavior:**
1. Scan for all security rule violations
2. Prioritize by severity
3. Generate security report
4. Auto-fix low-risk issues
5. Flag high-risk issues for review
6. Provide remediation recommendations

---

## Workflow Templates

### Standard Code Generation Workflow

```yaml
workflow:
  - step: collect_context
    sources: [mcp, conversation_history]

  - step: analyze_requirements
    output: task_breakdown

  - step: generate_code
    apply_rules: true

  - step: validate_code
    rules: all

  - step: self_correct
    max_iterations: 3

  - step: generate_tests
    coverage_target: 80%

  - step: generate_documentation
    format: markdown

  - step: final_review
    checklist: [security, performance, maintainability]
```

### Multi-Agent Workflow

```yaml
workflow:
  - step: launch_explore_agent
    purpose: gather_codebase_context

  - step: launch_plan_agent
    purpose: create_implementation_plan

  - step: generate_code
    parallel: true
    sub_agents:
      - backend_generator
      - frontend_generator
      - test_generator

  - step: aggregate_results
    validation: true

  - step: final_integration
    run_tests: true
```

---

## Performance Targets

```yaml
performance:
  code_generation_time: < 10s
  validation_time: < 2s
  context_collection_time: < 3s
  self_correction_time: < 5s
  total_task_completion: < 30s
```

---

## Monitoring & Metrics

Track the following metrics:

```yaml
metrics:
  - rule_violations_per_session
  - auto_fix_success_rate
  - self_correction_attempts
  - mcp_query_latency
  - agent_execution_time
  - context_restoration_time
  - user_satisfaction_score
```

---

## Version History

### 1.0.0 (2025-11-08)
- Initial agent configuration
- Comprehensive rule set
- Autonomous workflow support
- MCP integration
- Multi-agent coordination

---

## References

- [RuleBreaker Documentation](./docs/README.md)
- [Autonomous Agent Plan](./docs/autonomous-agent-plan.md)
- [MCP Server Guide](./docs/mcp-server-guide.md)
- [Claude Code Integration](./docs/claude-code-integration.md)

---

**Status:** Active
**Maintained By:** Development Team
**Last Updated:** 2025-11-08
