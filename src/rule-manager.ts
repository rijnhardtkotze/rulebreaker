import * as fs from 'fs/promises';
import * as path from 'path';
import * as yaml from 'yaml';
import {
  Rule,
  RuleSet,
  AgentConfig,
  ProviderConfig,
  LLMProvider,
  RuleManagerConfig,
  ValidationResult,
  RuleViolation,
  RuleSeverity
} from './types';

/**
 * Main rule manager class
 */
export class RuleManager {
  private rules: Map<string, Rule> = new Map();
  private ruleSets: Map<string, RuleSet> = new Map();
  private agentConfigs: Map<string, AgentConfig> = new Map();
  private providerConfigs: Map<LLMProvider, ProviderConfig> = new Map();
  private config: RuleManagerConfig;

  constructor(config: RuleManagerConfig = {}) {
    this.config = {
      rulesDirectory: './rules',
      defaultProvider: LLMProvider.OPENAI,
      strictMode: false,
      autoLoad: false,
      ...config
    };
  }

  /**
   * Add a single rule
   */
  addRule(rule: Rule): void {
    this.rules.set(rule.id, rule);
  }

  /**
   * Add multiple rules
   */
  addRules(rules: Rule[]): void {
    rules.forEach(rule => this.addRule(rule));
  }

  /**
   * Get a rule by ID
   */
  getRule(id: string): Rule | undefined {
    return this.rules.get(id);
  }

  /**
   * Get all rules
   */
  getAllRules(): Rule[] {
    return Array.from(this.rules.values());
  }

  /**
   * Add a rule set
   */
  addRuleSet(ruleSet: RuleSet): void {
    this.ruleSets.set(ruleSet.name, ruleSet);
    this.addRules(ruleSet.rules);
  }

  /**
   * Get a rule set
   */
  getRuleSet(name: string): RuleSet | undefined {
    return this.ruleSets.get(name);
  }

  /**
   * Register an agent configuration
   */
  registerAgent(agentConfig: AgentConfig): void {
    this.agentConfigs.set(agentConfig.name, agentConfig);
  }

  /**
   * Register a provider configuration
   */
  registerProvider(providerConfig: ProviderConfig): void {
    this.providerConfigs.set(providerConfig.provider, providerConfig);
  }

  /**
   * Get rules for a specific agent and provider
   */
  getRulesForAgent(agentName: string, provider?: LLMProvider): Rule[] {
    const agentConfig = this.agentConfigs.get(agentName);
    if (!agentConfig) {
      return [];
    }

    const targetProvider = provider || agentConfig.provider;
    const rules: Rule[] = [];

    // Get rules from rule sets
    agentConfig.ruleSetIds.forEach(ruleSetId => {
      const ruleSet = this.ruleSets.get(ruleSetId);
      if (ruleSet) {
        rules.push(...ruleSet.rules);
      }
    });

    // Add custom rules
    if (agentConfig.customRules) {
      rules.push(...agentConfig.customRules);
    }

    // Filter by provider and agent
    const filteredRules = rules.filter(rule => {
      const providerMatch = rule.providers.includes(targetProvider) ||
                           rule.providers.includes(LLMProvider.ALL);
      const agentMatch = rule.agents.includes(agentName) ||
                        rule.agents.includes('*');
      return providerMatch && agentMatch && rule.enabled;
    });

    // Apply overrides
    if (agentConfig.overrides) {
      agentConfig.overrides.forEach(override => {
        const index = filteredRules.findIndex(r => r.id === override.id);
        if (index !== -1) {
          filteredRules[index] = { ...filteredRules[index], ...override };
        }
      });
    }

    return filteredRules;
  }

  /**
   * Get rules for a specific provider
   */
  getRulesForProvider(provider: LLMProvider): Rule[] {
    return this.getAllRules().filter(rule => {
      return rule.providers.includes(provider) ||
             rule.providers.includes(LLMProvider.ALL);
    });
  }

  /**
   * Validate code against rules
   */
  validateCode(code: string, rules: Rule[]): ValidationResult {
    const violations: RuleViolation[] = [];

    rules.forEach(rule => {
      if (!rule.enabled) {
        return;
      }

      // Check for pattern violations
      if (rule.pattern) {
        const regex = new RegExp(rule.pattern, 'gm');
        const lines = code.split('\n');

        lines.forEach((line, index) => {
          const match = regex.exec(line);
          if (match) {
            violations.push({
              ruleId: rule.id,
              ruleName: rule.name,
              severity: rule.severity,
              message: rule.message,
              line: index + 1,
              column: match.index,
              context: line.trim()
            });
          }
        });
      }

      // Check for anti-pattern violations (code should NOT match)
      if (rule.antiPattern) {
        const regex = new RegExp(rule.antiPattern, 'gm');
        const match = regex.test(code);
        if (!match) {
          violations.push({
            ruleId: rule.id,
            ruleName: rule.name,
            severity: rule.severity,
            message: rule.message
          });
        }
      }
    });

    const summary = {
      total: violations.length,
      errors: violations.filter(v => v.severity === RuleSeverity.ERROR).length,
      warnings: violations.filter(v => v.severity === RuleSeverity.WARNING).length,
      info: violations.filter(v => v.severity === RuleSeverity.INFO).length
    };

    return {
      isValid: summary.errors === 0,
      violations,
      summary
    };
  }

  /**
   * Load rules from a JSON file
   */
  async loadRulesFromFile(filePath: string): Promise<void> {
    const content = await fs.readFile(filePath, 'utf-8');
    const ext = path.extname(filePath);

    let data: RuleSet;
    if (ext === '.yaml' || ext === '.yml') {
      data = yaml.parse(content);
    } else {
      data = JSON.parse(content);
    }

    this.addRuleSet(data);
  }

  /**
   * Load all rules from a directory
   */
  async loadRulesFromDirectory(dirPath: string): Promise<void> {
    const files = await fs.readdir(dirPath);
    const ruleFiles = files.filter(f =>
      f.endsWith('.json') || f.endsWith('.yaml') || f.endsWith('.yml')
    );

    for (const file of ruleFiles) {
      await this.loadRulesFromFile(path.join(dirPath, file));
    }
  }

  /**
   * Export rules to JSON
   */
  exportRules(): string {
    const data = {
      rules: this.getAllRules(),
      ruleSets: Array.from(this.ruleSets.values()),
      agents: Array.from(this.agentConfigs.values()),
      providers: Array.from(this.providerConfigs.values())
    };
    return JSON.stringify(data, null, 2);
  }

  /**
   * Export rules to YAML
   */
  exportRulesToYaml(): string {
    const data = {
      rules: this.getAllRules(),
      ruleSets: Array.from(this.ruleSets.values()),
      agents: Array.from(this.agentConfigs.values()),
      providers: Array.from(this.providerConfigs.values())
    };
    return yaml.stringify(data);
  }

  /**
   * Clear all rules
   */
  clear(): void {
    this.rules.clear();
    this.ruleSets.clear();
    this.agentConfigs.clear();
    this.providerConfigs.clear();
  }
}
