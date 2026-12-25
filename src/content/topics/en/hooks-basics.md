---
title: 'Hooks: the basics'
card: 'Automation on events: it fires every time, whatever the model decides.'
now:
  - 'There are now 35 events. In practice five are enough: SessionStart, PreToolUse, PostToolUse, UserPromptSubmit, Stop.'
  - 'Matching hooks of one event run in parallel.'
  - 'A hook can be more than a command: also an HTTP request, an MCP call, a request to a model or an agent.'
  - 'A command gets 600 seconds by default. The `timeout` field changes that.'
changes:
  - was: 'Hooks are configured in the `/hooks` menu'
    now: '`/hooks` only shows what is configured'
    how: 'Ask Claude: `/update-config run prettier after edits`, or edit `settings.json`'
  - was: 'There are 10 events'
    now: 'There are 35: the additions include SubagentStart, PostToolUseFailure, FileChanged, PreModelSwitch'
    how: 'Open the full list in `/hooks`, the All events item'
  - was: 'Commands in the `hooks` array run one after another'
    now: 'They start at the same time'
    how: 'If the order matters, put the steps in one script'
  - was: 'After editing the settings you must restart'
    now: 'Changes in settings files are usually picked up by themselves'
    how: 'Check in `/hooks` that the entry appeared'
  - was: 'The timeout is 30 or 60 seconds'
    now: '600 seconds, 30 for UserPromptSubmit, and only 1.5 for all SessionEnd hooks together'
    how: 'Set `timeout` explicitly for both slow and fast hooks'
---

## A request or a guarantee

Write “run the formatter after edits” in `CLAUDE.md`, and Claude will almost always do it. Almost. A hook is started by the program itself, so it fires every time.

- `CLAUDE.md`: context and agreements.
- Hook: what must happen.

## Structure

```json title=".claude/settings.json"
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          {
            "type": "command",
            "command": "node",
            "args": ["${CLAUDE_PROJECT_DIR}/.claude/hooks/log.mjs"],
            "timeout": 10
          }
        ]
      }
    ]
  }
}
```

| Field | Meaning |
| --- | --- |
| `PostToolUse` | Event: when |
| `matcher` | Filter: for which tools |
| `type` | What handles it, usually `command` |
| `command` and `args` | The program and its arguments |
| `timeout` | How many seconds to wait |

With the `args` field the program starts directly, without a shell. Spaces in paths break nothing, and one entry works on Windows, macOS and Linux.

## The first hook

Start with a log. That way you test the whole chain before adding real logic.

```javascript title=".claude/hooks/log.mjs"
import { appendFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const event = JSON.parse(readFileSync(0, 'utf8'));
const file = event.tool_input?.file_path ?? 'no file';
const line = `${new Date().toISOString()} ${event.tool_name} ${file}\n`;

appendFileSync(join(process.env.CLAUDE_PROJECT_DIR, '.claude', 'hooks.log'), line);
```

The script receives a description of the event as JSON through standard input. Ask Claude to create a file and open `.claude/hooks.log`.

## Testing without Claude

```bash title="Terminal"
export CLAUDE_PROJECT_DIR="$PWD"
echo '{"tool_name":"Edit","tool_input":{"file_path":"a.ts"}}' | node .claude/hooks/log.mjs
cat .claude/hooks.log
```

## The most useful events

| Event | When | Example |
| --- | --- | --- |
| SessionStart | A session began or resumed | Install dependencies |
| UserPromptSubmit | You sent a request | Stop an API key from slipping through |
| PreToolUse | Before an action | Forbid a dangerous command |
| PostToolUse | After an action | Format a file |
| Stop | Claude finished answering | Send a notification |
| SubagentStop | A subagent finished | Record the result |
| PreCompact | Before the context is compacted | Save the log |

## Where to keep them

| File | What for |
| --- | --- |
| `.claude/settings.json` | Shared team hooks, in Git |
| `.claude/settings.local.json` | Your sounds and notifications |
| `~/.claude/settings.json` | Your hooks in all projects |

## It does not fire

1. Open `/hooks` and see whether the entry is there.
2. Press `Ctrl+O`: the error text is there.
3. Run the script by hand, as in the example above.
4. For a shell script on macOS and Linux check the rights: `chmod +x`.

> A hook runs with your rights and without questions. Read the hooks in someone else's repository before you trust the folder. To switch everything off: `"disableAllHooks": true`.
