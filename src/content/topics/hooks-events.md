---
title: 'Stop, SubagentStop и UserPromptSubmit'
card: 'Уведомление о готовности, контекст к запросу и защита секретов.'
stage: 6
order: 4
lessons: ['1.32', '1.37', '1.38']
now:
  - 'Stop срабатывает после каждого ответа, даже короткого.'
  - 'У SubagentStop теперь есть фильтр по имени агента.'
  - 'Код 2 в Stop не даёт Claude закончить. Проверяйте `stop_hook_active`, чтобы не зациклиться.'
  - 'UserPromptSubmit добавляет к запросу всё, что напечатал.'
changes:
  - was: 'SubagentStop не поддерживает `matcher`'
    now: 'Фильтрует по типу агента: `Explore`, `code-reviewer`'
    how: 'Добавьте `"matcher": "code-reviewer"` и уберите проверку имени из скрипта'
  - was: 'Уведомление делают хуком Stop с `afplay`'
    now: 'Есть событие Notification с фильтром, например `idle_prompt` и `permission_prompt`'
    how: 'Для «жду вашего ответа» берите Notification, а Stop оставьте для журнала и проверок'
  - was: 'В хуке бывает `command` или `prompt`'
    now: 'Ещё `http`, `mcp_tool` и `agent`'
    how: 'Чтобы отправить событие на свой сервер, возьмите `http`, скрипт с curl не нужен'
sources:
  - 'https://code.claude.com/docs/en/hooks'
  - 'https://code.claude.com/docs/en/hooks-guide'
---

## Сигнал, когда готово

Это личная настройка, её место в `settings.local.json` или в домашнем файле.

```json title="~/.claude/settings.json (Windows)"
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "shell": "powershell",
            "command": "[System.Media.SystemSounds]::Asterisk.Play(); Start-Sleep -Milliseconds 700"
          }
        ]
      }
    ]
  }
}
```

```json title="~/.claude/settings.json (macOS)"
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          { "type": "command", "command": "afplay /System/Library/Sounds/Glass.aiff" },
          {
            "type": "command",
            "command": "osascript -e 'display notification \"Задача завершена\" with title \"Claude Code\"'"
          }
        ]
      }
    ]
  }
}
```

Если сигнал после каждой реплики раздражает, замените событие `Stop` на `Notification` с `"matcher": "idle_prompt"`.

## Не заканчивать, пока падают тесты

```json title=".claude/settings.json"
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "node",
            "args": ["${CLAUDE_PROJECT_DIR}/.claude/hooks/tests-pass.mjs"],
            "timeout": 180
          }
        ]
      }
    ]
  }
}
```

```javascript title=".claude/hooks/tests-pass.mjs"
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const event = JSON.parse(readFileSync(0, 'utf8'));
// Claude уже продолжал работу из-за этого хука: второй раз не держим.
if (event.stop_hook_active) process.exit(0);

const run = spawnSync('npm test', { shell: true, encoding: 'utf8' });
if (run.status !== 0) {
  console.error(`Тесты падают, исправь:\n${run.stdout.slice(-2000)}`);
  process.exit(2);
}
```

## Когда закончил субагент

```json title=".claude/settings.json"
{
  "hooks": {
    "SubagentStop": [
      {
        "matcher": "code-reviewer",
        "hooks": [
          {
            "type": "command",
            "command": "echo \"$(date) ревью готово\" >> \"$CLAUDE_PROJECT_DIR/.claude/reviews.log\""
          }
        ]
      }
    ]
  }
}
```

| Событие | Кто закончил |
| --- | --- |
| Stop | Основной Claude |
| SubagentStop | Помощник |
| StopFailure | Ответ оборвался из-за ошибки API |

## Не отправить ключ случайно

Скрипт видит запрос раньше модели и может его остановить.

```json title=".claude/settings.json"
{
  "hooks": {
    "UserPromptSubmit": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "node",
            "args": ["${CLAUDE_PROJECT_DIR}/.claude/hooks/no-secrets.mjs"]
          }
        ]
      }
    ]
  }
}
```

```javascript title=".claude/hooks/no-secrets.mjs"
import { readFileSync } from 'node:fs';

const { prompt = '' } = JSON.parse(readFileSync(0, 'utf8'));
const secrets = [
  /sk-[\w-]{20,}/, // ключи Anthropic и OpenAI
  /gh[pousr]_\w{36,}/, // токены GitHub
  /AKIA[0-9A-Z]{16}/, // ключи AWS
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
];

if (secrets.some((pattern) => pattern.test(prompt))) {
  console.log(JSON.stringify({
    decision: 'block',
    reason: 'В запросе похоже на ключ. Уберите его и отправьте снова.',
    hookSpecificOutput: { hookEventName: 'UserPromptSubmit', suppressOriginalPrompt: true },
  }));
}
```

`suppressOriginalPrompt` не даёт показать сам ключ в сообщении о блокировке.

## Добавить контекст к каждому запросу

```json title=".claude/settings.json"
{
  "hooks": {
    "UserPromptSubmit": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "echo \"Текущая ветка: $(git branch --show-current)\""
          }
        ]
      }
    ]
  }
}
```

Добавляйте только то, что меняется. Постоянным правилам место в [CLAUDE.md](../claude-md/).

> Журнал запросов может содержать личные данные. Если ведёте его, добавьте файл в `.gitignore` и предупредите команду.
