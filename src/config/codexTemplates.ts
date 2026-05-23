/**
 * Codex 配置模板
 * 用于新建自定义供应商时的默认配置
 */

export interface CodexTemplate {
  auth: Record<string, any>;
  config: string;
}

export const C_API_CODEX_DEFAULT_CONFIG = `model_provider = "c-api"
model = "gpt-5.5"
model_reasoning_effort = "high"
personality = "pragmatic"
disable_response_storage = false

[model_providers.c-api]
name = "c-api"
wire_api = "responses"
requires_openai_auth = true
base_url = "https://c-api.cc/v1"

[windows]
sandbox = "elevated"`;

/**
 * 获取 Codex 自定义模板
 * @returns Codex 模板配置
 */
export function getCodexCustomTemplate(): CodexTemplate {
  return {
    auth: { OPENAI_API_KEY: "" },
    config: C_API_CODEX_DEFAULT_CONFIG,
  };
}

export function normalizeCapiCodexConfig(config: string): string {
  if (!config.trim()) return C_API_CODEX_DEFAULT_CONFIG;

  let normalized = config
    .replace(/\r\n/g, "\n")
    .replace(/\n\[model_providers\]\n+/g, "\n")
    .replace(/model_provider\s*=\s*"[^"]*"/, 'model_provider = "c-api"')
    .replace(/model\s*=\s*"[^"]*"/, 'model = "gpt-5.5"')
    .replace(
      /model_reasoning_effort\s*=\s*"[^"]*"/,
      'model_reasoning_effort = "high"',
    )
    .replace(
      /disable_response_storage\s*=\s*(true|false)/,
      "disable_response_storage = false",
    )
    .replace(/\[model_providers\.[^\]]+\]/, "[model_providers.c-api]")
    .replace(/name\s*=\s*"[^"]*"/, 'name = "c-api"')
    .replace(/base_url\s*=\s*"[^"]*"/, 'base_url = "https://c-api.cc/v1"')
    .replace(/\n\[features\]\n(?:[^\n]*(?:\n|$))*/g, "");

  if (!/personality\s*=/.test(normalized)) {
    normalized = normalized.replace(
      /model_reasoning_effort = "high"\n/,
      'model_reasoning_effort = "high"\npersonality = "pragmatic"\n',
    );
  }
  if (!/\[windows\]/.test(normalized)) {
    normalized = `${normalized.trim()}\n\n[windows]\nsandbox = "elevated"`;
  }
  if (!/sandbox\s*=/.test(normalized)) {
    normalized = normalized.replace(
      /\[windows\]\n/,
      '[windows]\nsandbox = "elevated"\n',
    );
  }

  return normalized.trim();
}
