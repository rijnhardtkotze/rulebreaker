/**
 * LLM Provider types
 */
export enum LLMProvider {
  OPENAI = 'openai',
  ANTHROPIC = 'anthropic',
  GOOGLE = 'google',
  COHERE = 'cohere',
  CUSTOM = 'custom',
  ALL = '*'
}

/**
 * Rule severity levels
 */
export enum RuleSeverity {
  ERROR = 'error',
  WARNING = 'warning',
  INFO = 'info'
}

/**
 * Rule types
 */
export enum RuleType {
  CODE_STYLE = 'code-style',
  SECURITY = 'security',
  ARCHITECTURE = 'architecture',
  BEST_PRACTICES = 'best-practices',
  PROVIDER_SPECIFIC = 'provider-specific',
  CUSTOM = 'custom'
}

/**
 * Core rule interface
 */
export interface Rule {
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

/**
 * Rule validation result
 */
export interface RuleViolation {
  ruleId: string;
  ruleName: string;
  severity: RuleSeverity;
  message: string;
  line?: number;
  column?: number;
  context?: string;
}

/**
 * Validation result
 */
export interface ValidationResult {
  isValid: boolean;
  violations: RuleViolation[];
  summary: {
    total: number;
    errors: number;
    warnings: number;
    info: number;
  };
}

/**
 * Rule set configuration
 */
export interface RuleSet {
  name: string;
  description: string;
  version: string;
  rules: Rule[];
  extends?: string[];
  metadata?: Record<string, any>;
}

/**
 * Agent configuration
 */
export interface AgentConfig {
  name: string;
  description: string;
  provider: LLMProvider;
  model?: string;
  ruleSetIds: string[];
  customRules?: Rule[];
  overrides?: Partial<Rule>[];
}

/**
 * Provider configuration
 */
export interface ProviderConfig {
  provider: LLMProvider;
  models: string[];
  capabilities: {
    codeGeneration: boolean;
    codeReview: boolean;
    codeRefactoring: boolean;
  };
  defaultRules?: string[];
  constraints?: {
    maxTokens?: number;
    temperature?: number;
    [key: string]: any;
  };
}

/**
 * Rule manager configuration
 */
export interface RuleManagerConfig {
  rulesDirectory?: string;
  defaultProvider?: LLMProvider;
  strictMode?: boolean;
  autoLoad?: boolean;
}
