# Contributing to RuleBreaker

Thank you for your interest in contributing to RuleBreaker! This document provides guidelines for contributing to the project.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/rulebreaker.git`
3. Install dependencies: `npm install`
4. Create a branch: `git checkout -b feature/your-feature-name`

## Development Setup

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Run tests
npm test

# Lint code
npm run lint

# Format code
npm run format
```

## Project Structure

```
rulebreaker/
├── src/                  # Source code
│   ├── types.ts         # Type definitions
│   ├── rule-manager.ts  # Core rule manager
│   ├── providers/       # Provider adapters
│   └── __tests__/       # Tests
├── rules/               # Example rule sets
├── examples/            # Usage examples
├── docs/                # Documentation
└── dist/                # Compiled output
```

## Contribution Guidelines

### Code Style

- Follow TypeScript best practices
- Use meaningful variable and function names
- Add JSDoc comments for public APIs
- Keep functions small and focused
- Write tests for new features

### Commit Messages

Follow conventional commits:

- `feat: add new feature`
- `fix: fix bug`
- `docs: update documentation`
- `test: add tests`
- `refactor: refactor code`
- `chore: update dependencies`

### Pull Requests

1. Update documentation if needed
2. Add tests for new features
3. Ensure all tests pass
4. Update CHANGELOG.md
5. Create a pull request with a clear description

### Adding a New Provider

1. Create a new adapter in `src/providers/`
2. Extend `BaseProviderAdapter`
3. Implement required methods
4. Register in `ProviderFactory`
5. Add tests
6. Update documentation

Example:
```typescript
export class NewProviderAdapter extends BaseProviderAdapter {
  constructor() {
    super({
      provider: LLMProvider.CUSTOM,
      models: ['model-1'],
      capabilities: { /* ... */ }
    });
  }

  formatPromptWithRules(prompt: string, rules: string[]): string {
    // Implementation
  }
}
```

### Adding New Rules

1. Create or update a rule set file in `rules/`
2. Follow the rule schema
3. Test the rule patterns
4. Document the rule purpose
5. Add examples

### Testing

- Write unit tests for all new code
- Ensure test coverage stays above 70%
- Test edge cases and error conditions
- Use descriptive test names

```typescript
describe('RuleManager', () => {
  it('should add a rule successfully', () => {
    // Test implementation
  });
});
```

### Documentation

- Update README.md for major changes
- Add API documentation for new methods
- Include usage examples
- Update architecture docs if structure changes

## Code Review Process

1. All contributions require code review
2. Address review comments promptly
3. Keep pull requests focused and small
4. Squash commits before merging

## Questions?

- Open an issue for bugs or feature requests
- Start a discussion for questions
- Check existing issues before creating new ones

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
