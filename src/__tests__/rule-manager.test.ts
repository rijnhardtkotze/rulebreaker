import { RuleManager } from '../rule-manager';
import { LLMProvider, RuleType, RuleSeverity, Rule } from '../types';

describe('RuleManager', () => {
  let ruleManager: RuleManager;

  beforeEach(() => {
    ruleManager = new RuleManager();
  });

  describe('addRule', () => {
    it('should add a rule', () => {
      const rule: Rule = {
        id: 'test-rule',
        name: 'Test Rule',
        description: 'A test rule',
        type: RuleType.CUSTOM,
        severity: RuleSeverity.WARNING,
        providers: [LLMProvider.ALL],
        agents: ['*'],
        enabled: true,
        message: 'Test message'
      };

      ruleManager.addRule(rule);
      const retrieved = ruleManager.getRule('test-rule');

      expect(retrieved).toEqual(rule);
    });
  });

  describe('addRules', () => {
    it('should add multiple rules', () => {
      const rules: Rule[] = [
        {
          id: 'rule-1',
          name: 'Rule 1',
          description: 'First rule',
          type: RuleType.SECURITY,
          severity: RuleSeverity.ERROR,
          providers: [LLMProvider.ALL],
          agents: ['*'],
          enabled: true,
          message: 'Message 1'
        },
        {
          id: 'rule-2',
          name: 'Rule 2',
          description: 'Second rule',
          type: RuleType.CODE_STYLE,
          severity: RuleSeverity.INFO,
          providers: [LLMProvider.ALL],
          agents: ['*'],
          enabled: true,
          message: 'Message 2'
        }
      ];

      ruleManager.addRules(rules);

      expect(ruleManager.getAllRules()).toHaveLength(2);
      expect(ruleManager.getRule('rule-1')).toEqual(rules[0]);
      expect(ruleManager.getRule('rule-2')).toEqual(rules[1]);
    });
  });

  describe('getRulesForProvider', () => {
    it('should return rules for a specific provider', () => {
      const rules: Rule[] = [
        {
          id: 'openai-rule',
          name: 'OpenAI Rule',
          description: 'OpenAI specific',
          type: RuleType.CUSTOM,
          severity: RuleSeverity.WARNING,
          providers: [LLMProvider.OPENAI],
          agents: ['*'],
          enabled: true,
          message: 'OpenAI message'
        },
        {
          id: 'all-rule',
          name: 'All Providers Rule',
          description: 'All providers',
          type: RuleType.CUSTOM,
          severity: RuleSeverity.WARNING,
          providers: [LLMProvider.ALL],
          agents: ['*'],
          enabled: true,
          message: 'All providers message'
        },
        {
          id: 'anthropic-rule',
          name: 'Anthropic Rule',
          description: 'Anthropic specific',
          type: RuleType.CUSTOM,
          severity: RuleSeverity.WARNING,
          providers: [LLMProvider.ANTHROPIC],
          agents: ['*'],
          enabled: true,
          message: 'Anthropic message'
        }
      ];

      ruleManager.addRules(rules);

      const openAIRules = ruleManager.getRulesForProvider(LLMProvider.OPENAI);
      expect(openAIRules).toHaveLength(2); // openai-rule and all-rule

      const anthropicRules = ruleManager.getRulesForProvider(LLMProvider.ANTHROPIC);
      expect(anthropicRules).toHaveLength(2); // anthropic-rule and all-rule
    });
  });

  describe('validateCode', () => {
    it('should detect pattern violations', () => {
      const rule: Rule = {
        id: 'no-eval',
        name: 'No eval',
        description: 'No eval usage',
        type: RuleType.SECURITY,
        severity: RuleSeverity.ERROR,
        providers: [LLMProvider.ALL],
        agents: ['*'],
        enabled: true,
        pattern: 'eval\\(',
        message: 'eval() is prohibited'
      };

      ruleManager.addRule(rule);

      const code = 'const result = eval("1 + 1");';
      const validation = ruleManager.validateCode(code, [rule]);

      expect(validation.isValid).toBe(false);
      expect(validation.violations).toHaveLength(1);
      expect(validation.violations[0].ruleId).toBe('no-eval');
      expect(validation.summary.errors).toBe(1);
    });

    it('should detect anti-pattern violations', () => {
      const rule: Rule = {
        id: 'require-validation',
        name: 'Require validation',
        description: 'Input must be validated',
        type: RuleType.SECURITY,
        severity: RuleSeverity.WARNING,
        providers: [LLMProvider.ALL],
        agents: ['*'],
        enabled: true,
        antiPattern: 'validate',
        message: 'Input validation is required'
      };

      ruleManager.addRule(rule);

      const code = 'function process(input) { return input; }';
      const validation = ruleManager.validateCode(code, [rule]);

      expect(validation.isValid).toBe(true); // warnings don't make it invalid
      expect(validation.violations).toHaveLength(1);
      expect(validation.summary.warnings).toBe(1);
    });

    it('should return valid for code without violations', () => {
      const rule: Rule = {
        id: 'no-eval',
        name: 'No eval',
        description: 'No eval usage',
        type: RuleType.SECURITY,
        severity: RuleSeverity.ERROR,
        providers: [LLMProvider.ALL],
        agents: ['*'],
        enabled: true,
        pattern: 'eval\\(',
        message: 'eval() is prohibited'
      };

      ruleManager.addRule(rule);

      const code = 'const result = 1 + 1;';
      const validation = ruleManager.validateCode(code, [rule]);

      expect(validation.isValid).toBe(true);
      expect(validation.violations).toHaveLength(0);
      expect(validation.summary.total).toBe(0);
    });

    it('should skip disabled rules', () => {
      const rule: Rule = {
        id: 'no-eval',
        name: 'No eval',
        description: 'No eval usage',
        type: RuleType.SECURITY,
        severity: RuleSeverity.ERROR,
        providers: [LLMProvider.ALL],
        agents: ['*'],
        enabled: false,
        pattern: 'eval\\(',
        message: 'eval() is prohibited'
      };

      ruleManager.addRule(rule);

      const code = 'const result = eval("1 + 1");';
      const validation = ruleManager.validateCode(code, [rule]);

      expect(validation.isValid).toBe(true);
      expect(validation.violations).toHaveLength(0);
    });
  });
});
