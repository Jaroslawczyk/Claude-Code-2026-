/** Общее для всех языков: порядок тем, уроки курса и источники. Порядок строк — порядок на сайте. */
export interface TopicMeta { id: string; stage: number; lessons: string[]; sources: string[] }

export const topicMeta: TopicMeta[] = [
  {
    id: 'what-is',
    stage: 1,
    lessons: ['1.1'],
    sources: [
      'https://code.claude.com/docs/en/overview',
      'https://code.claude.com/docs/en/platforms',
    ],
  },
  {
    id: 'compare',
    stage: 1,
    lessons: ['1.2', '1.3'],
    sources: [
      'https://code.claude.com/docs/en/memory',
      'https://developers.openai.com/codex/models',
      'https://grok.com/pricing',
    ],
  },
  {
    id: 'pricing',
    stage: 1,
    lessons: ['1.4', '1.8'],
    sources: [
      'https://claude.com/pricing',
      'https://platform.claude.com/docs/en/about-claude/pricing',
      'https://code.claude.com/docs/en/authentication',
      'https://code.claude.com/docs/en/costs',
    ],
  },
  {
    id: 'models',
    stage: 1,
    lessons: ['1.5', '1.14'],
    sources: [
      'https://code.claude.com/docs/en/model-config',
      'https://platform.claude.com/docs/en/models/overview',
      'https://platform.claude.com/docs/en/about-claude/model-deprecations',
    ],
  },
  {
    id: 'install',
    stage: 2,
    lessons: ['1.6', '1.7'],
    sources: [
      'https://code.claude.com/docs/en/setup',
      'https://code.claude.com/docs/en/troubleshoot-install',
    ],
  },
  {
    id: 'first-session',
    stage: 2,
    lessons: ['1.10', '1.11'],
    sources: [
      'https://code.claude.com/docs/en/quickstart',
      'https://code.claude.com/docs/en/permission-modes',
    ],
  },
  {
    id: 'commands',
    stage: 2,
    lessons: ['1.12'],
    sources: [
      'https://code.claude.com/docs/en/commands',
      'https://code.claude.com/docs/en/interactive-mode',
      'https://code.claude.com/docs/en/cli-reference',
    ],
  },
  {
    id: 'permissions',
    stage: 3,
    lessons: ['1.9'],
    sources: [
      'https://code.claude.com/docs/en/permissions',
      'https://code.claude.com/docs/en/permission-modes',
      'https://code.claude.com/docs/en/sandboxing',
    ],
  },
  {
    id: 'sessions',
    stage: 3,
    lessons: ['1.15'],
    sources: [
      'https://code.claude.com/docs/en/sessions',
      'https://code.claude.com/docs/en/worktrees',
    ],
  },
  {
    id: 'context',
    stage: 3,
    lessons: ['1.16'],
    sources: [
      'https://code.claude.com/docs/en/costs',
      'https://code.claude.com/docs/en/checkpointing',
      'https://code.claude.com/docs/en/commands',
    ],
  },
  {
    id: 'rewind',
    stage: 3,
    lessons: ['1.17'],
    sources: [
      'https://code.claude.com/docs/en/checkpointing',
    ],
  },
  {
    id: 'thinking',
    stage: 3,
    lessons: ['1.13'],
    sources: [
      'https://code.claude.com/docs/en/model-config',
    ],
  },
  {
    id: 'screenshots',
    stage: 3,
    lessons: ['1.18'],
    sources: [
      'https://code.claude.com/docs/en/interactive-mode',
      'https://code.claude.com/docs/en/chrome',
    ],
  },
  {
    id: 'claude-md',
    stage: 4,
    lessons: ['1.19', '1.21'],
    sources: [
      'https://code.claude.com/docs/en/memory',
    ],
  },
  {
    id: 'rules',
    stage: 4,
    lessons: ['1.20', '1.22'],
    sources: [
      'https://code.claude.com/docs/en/memory',
    ],
  },
  {
    id: 'custom-commands',
    stage: 5,
    lessons: ['1.23', '1.24', '1.25', '1.26'],
    sources: [
      'https://code.claude.com/docs/en/skills',
    ],
  },
  {
    id: 'skills',
    stage: 5,
    lessons: ['2.5', '2.6'],
    sources: [
      'https://code.claude.com/docs/en/skills',
      'https://code.claude.com/docs/en/plugins/anthropic-marketplaces',
      'https://code.claude.com/docs/en/features-overview',
    ],
  },
  {
    id: 'subagents',
    stage: 5,
    lessons: ['1.27', '1.28'],
    sources: [
      'https://code.claude.com/docs/en/sub-agents',
      'https://code.claude.com/docs/en/agents',
    ],
  },
  {
    id: 'skills-vs-subagents',
    stage: 5,
    lessons: ['2.7'],
    sources: [
      'https://code.claude.com/docs/en/features-overview',
      'https://code.claude.com/docs/en/sub-agents',
      'https://code.claude.com/docs/en/skills',
    ],
  },
  {
    id: 'hooks-basics',
    stage: 6,
    lessons: ['1.29', '1.30'],
    sources: [
      'https://code.claude.com/docs/en/hooks',
      'https://code.claude.com/docs/en/hooks-guide',
    ],
  },
  {
    id: 'hooks-session',
    stage: 6,
    lessons: ['1.31', '1.35'],
    sources: [
      'https://code.claude.com/docs/en/hooks',
    ],
  },
  {
    id: 'hooks-tools',
    stage: 6,
    lessons: ['1.33', '1.34', '1.36'],
    sources: [
      'https://code.claude.com/docs/en/hooks',
      'https://code.claude.com/docs/en/hooks-guide',
    ],
  },
  {
    id: 'hooks-events',
    stage: 6,
    lessons: ['1.32', '1.37', '1.38'],
    sources: [
      'https://code.claude.com/docs/en/hooks',
      'https://code.claude.com/docs/en/hooks-guide',
    ],
  },
  {
    id: 'mcp',
    stage: 7,
    lessons: ['2.1', '2.2'],
    sources: [
      'https://code.claude.com/docs/en/mcp',
      'https://github.com/upstash/context7',
    ],
  },
  {
    id: 'cloud',
    stage: 7,
    lessons: ['2.3'],
    sources: [
      'https://code.claude.com/docs/en/claude-code-on-the-web',
      'https://code.claude.com/docs/en/cloud-environments',
    ],
  },
  {
    id: 'headless',
    stage: 7,
    lessons: ['2.4'],
    sources: [
      'https://code.claude.com/docs/en/headless',
      'https://code.claude.com/docs/en/cli-reference',
    ],
  },
];
