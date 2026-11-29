export const COMMON_AI_EXTENSIONS: AIExtension[] = [
  {
    name: 'antigravity',
    extensionIds: ['google.antigravity', 'antigravity.antigravity'],
  },
  {
    // Claude Code VSCode extension (Anthropic)
    // Also covers users running `claude` CLI in the integrated terminal
    name: 'claude',
    extensionIds: ['anthropic.claude-code'],
  },
  {
    name: 'codeium',
    extensionIds: ['codeium.codeium'],
  },
  {
    name: 'cody',
    extensionIds: ['sourcegraph.cody-ai'],
  },
  {
    name: 'continue',
    extensionIds: ['continue.continue'],
  },
  {
    name: 'copilot',
    extensionIds: ['github.copilot', 'github.copilot-chat'],
  },
  {
    name: 'factory',
    extensionIds: [],
  },
  {
    name: 'gemini',
    extensionIds: ['google.gemini-code-assist'],
  },
  {
    name: 'openclaw',
    extensionIds: [],
  },
  {
    // OpenCode VSCode extension (SST) — classic terminal-launcher
    // sst-dev.opencode-v2 is the newer beta sidebar variant
    name: 'opencode',
    extensionIds: ['sst-dev.opencode', 'sst-dev.opencode-v2'],
  },
  {
    name: 'supermaven',
    extensionIds: ['supermaven.supermaven'],
  },
  {
    name: 'tabnine',
    extensionIds: ['tabnine.tabnine-vscode'],
  },
  {
    name: 'vscode-ai-toolkit',
    extensionIds: ['ms-vscode.vscode-ai-toolkit'],
  },
];

export const COMMAND_API_KEY = 'axiode.apikey';
export const COMMAND_API_URL = 'axiode.apiurl';
export const COMMAND_CONFIG_FILE = 'axiode.config_file';
export const COMMAND_DASHBOARD = 'axiode.dashboard';
export const COMMAND_DEBUG = 'axiode.debug';
export const COMMAND_DISABLE = 'axiode.disable';
export const COMMAND_LOG_FILE = 'axiode.log_file';
export const COMMAND_PROXY = 'axiode.proxy';
export const COMMAND_STATUS_BAR_CODING_ACTIVITY = 'axiode.status_bar_coding_activity';
export const COMMAND_STATUS_BAR_ENABLED = 'axiode.status_bar_enabled';
export enum LogLevel {
  DEBUG = 0,
  INFO,
  WARN,
  ERROR,
}

export const DEFAULT_API_URL = 'https://axiode-heartbeat-api.axiode.workers.dev/api/v1';
export const TIME_BETWEEN_HEARTBEATS_MS = 120000;
export const SEND_BUFFER_SECONDS = 30;
export const AI_RECENT_PASTES_TIME_MS = 500;
export const SYNC_AI_HEARTBEATS_DEBOUNCE_SECONDS = 120;

export interface Heartbeat {
  time: number;
  entity: string;
  entity_type?: 'file' | 'app' | 'domain';
  local_file?: string;
  is_write: boolean;
  lineno?: number;
  cursorpos?: number;
  lines_in_file?: number;
  alternate_project?: string;
  project_folder?: string;
  project_root_count?: number;
  language?: string;
  category?: 'debugging' | 'ai coding' | 'building' | 'code reviewing';
  ai_line_changes?: number;
  human_line_changes?: number;
  agent?: string;
  plugin?: string;
  is_unsaved_entity?: boolean;
}

export interface AIExtension {
  name:
    | 'antigravity'
    | 'claude'
    | 'codeium'
    | 'codex'
    | 'cody'
    | 'continue'
    | 'copilot'
    | 'cursor'
    | 'factory'
    | 'gemini'
    | 'openclaw'
    | 'opencode'
    | 'qoder'
    | 'supermaven'
    | 'tabnine'
    | 'vscode-ai-toolkit';
  extensionIds: string[];
}

export const ALLOWED_SCHEMES = ['file', 'vscode-chat-code-block', 'openai-codex', 'opencode', 'antigravity', 'vscode-remote', 'copilot', 'codeium', 'cody', 'continue', 'claude', 'cursor', 'gemini', 'supermaven', 'tabnine', 'windsurf', 'chatgpt'];
