---
title: 'Stop, SubagentStop and UserPromptSubmit'
card: 'A signal when work is done, context for a request and protection of secrets.'
now:
  - 'Stop fires after every answer, even a short one.'
  - 'SubagentStop now has a filter by agent name.'
  - 'Code 2 in Stop does not let Claude finish. Check `stop_hook_active` to avoid a loop.'
  - 'UserPromptSubmit adds everything it printed to the request.'
changes:
  - was: 'SubagentStop does not support `matcher`'
    now: 'It filters by agent type: `Explore`, `code-reviewer`'
    how: 'Add `"matcher": "code-reviewer"` and remove the name check from the script'
  - was: 'A notification is made with a Stop hook and `afplay`'
    now: 'There is a Notification event with a filter, for example `idle_prompt` and `permission_prompt`'
    how: 'Use Notification for “waiting for your answer”, and leave Stop for logs and checks'
  - was: 'A hook can be `command` or `prompt`'
    now: 'Also `http`, `mcp_tool` and `agent`'
    how: 'To send an event to your server use `http`, no curl script is needed'
---

## A signal when it is ready

This is a personal setting, so it belongs in `settings.local.json` or in the home file.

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
            "command": "osascript -e 'display notification \"Task finished\" with title \"Claude Code\"'"
          }
        ]
      }
    ]
  }
}
```

If a signal after every message annoys you, replace the `Stop` event with `Notification` and `"matcher": "idle_prompt"`.

## Do not finish while tests fail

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
// Claude has already continued because of this hook: do not hold it a second time.
if (event.stop_hook_active) process.exit(0);

const run = spawnSync('npm test', { shell: true, encoding: 'utf8' });
if (run.status !== 0) {
  console.error(`Tests fail, fix them:\n${run.stdout.slice(-2000)}`);
  process.exit(2);
}
```

## When a subagent has finished

```json title=".claude/settings.json"
{
  "hooks": {
    "SubagentStop": [
      {
        "matcher": "code-reviewer",
        "hooks": [
          {
            "type": "command",
            "command": "echo \"$(date) review done\" >> \"$CLAUDE_PROJECT_DIR/.claude/reviews.log\""
          }
        ]
      }
    ]
  }
}
```

| Event | Who finished |
| --- | --- |
| Stop | The main Claude |
| SubagentStop | A helper |
| StopFailure | The answer broke off because of an API error |

## Do not send a key by accident

The script sees the request before the model does and can stop it.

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
  /sk-[\w-]{20,}/, // Anthropic and OpenAI keys
  /gh[pousr]_\w{36,}/, // GitHub tokens
  /AKIA[0-9A-Z]{16}/, // AWS keys
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
];

if (secrets.some((pattern) => pattern.test(prompt))) {
  console.log(JSON.stringify({
    decision: 'block',
    reason: 'The request seems to contain a key. Remove it and send again.',
    hookSpecificOutput: { hookEventName: 'UserPromptSubmit', suppressOriginalPrompt: true },
  }));
}
```

`suppressOriginalPrompt` keeps the key itself out of the block message.

## Adding context to every request

```json title=".claude/settings.json"
{
  "hooks": {
    "UserPromptSubmit": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "echo \"Current branch: $(git branch --show-current)\""
          }
        ]
      }
    ]
  }
}
```

Add only what changes. Permanent rules belong in [CLAUDE.md](../claude-md/).

> A log of requests may contain personal data. If you keep one, add the file to `.gitignore` and tell the team.
