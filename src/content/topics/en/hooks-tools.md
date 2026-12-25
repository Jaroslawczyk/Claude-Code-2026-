---
title: 'PreToolUse and PostToolUse'
card: 'Forbid dangerous things before they run and format code after an edit.'
now:
  - 'Exit code 2 in PreToolUse stops the action. Claude sees the text from stderr.'
  - 'Code 1 blocks nothing: it is just a hook error.'
  - '`matcher` compares only the tool name. The `if` field filters the command.'
  - 'Hooks work inside subagents too.'
changes:
  - was: 'A command can be given in `matcher`: `Bash(npm install)`'
    now: '`matcher` is a tool name, and such an entry matches nothing'
    how: 'Keep `"matcher": "Bash"` and add `"if": "Bash(npm install *)"` to the hook'
  - was: 'Code 2 blocks only in PreToolUse'
    now: 'It also stops UserPromptSubmit, Stop, SubagentStop, PreCompact and other events'
    how: 'Check the table Exit code 2 behavior per event. In PostToolUse it is too late to cancel, but Claude sees the message'
  - was: 'A failed hook always lets the action through, and this cannot be changed'
    now: 'There is an `onFailure: "block"` field'
    how: 'Add it to hooks that are responsible for safety'
  - was: 'The hook looks for `-r` or `-f` in the command'
    now: 'That check from the course also catches harmless `grep -r` or `tail -f`'
    how: 'Check the `rm` command itself, as in the example below'
---

## Exit codes

| Code | What happens |
| --- | --- |
| `0` | The hook does not object. Ordinary permissions decide next |
| `2` | The action is cancelled, and the reason from stderr goes to Claude |
| any other | An error of the hook itself, the action continues |

A typical mistake is to write `exit 1` and think the ban works.

## Forbidding rm -r

```json title=".claude/settings.json"
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "node",
            "args": ["${CLAUDE_PROJECT_DIR}/.claude/hooks/block-rm.mjs"],
            "onFailure": "block"
          }
        ]
      }
    ]
  }
}
```

```javascript title=".claude/hooks/block-rm.mjs"
import { readFileSync } from 'node:fs';

const { tool_input } = JSON.parse(readFileSync(0, 'utf8'));
const command = tool_input?.command ?? '';

// rm with -r, -R, -rf, -fr or --recursive in any part of the command
const recursiveRm = /(^|[\s;&|(])rm\s+(-\S+\s+)*(-[a-z]*r|--recursive)/i;

if (recursiveRm.test(command)) {
  console.error('Recursive deletion is forbidden. Name the folder, I will delete it myself.');
  process.exit(2);
}
```

Test the script before you rely on it:

```bash title="Terminal"
echo '{"tool_input":{"command":"rm -rf build"}}' | node .claude/hooks/block-rm.mjs; echo "code $?"
echo '{"tool_input":{"command":"grep -r TODO src"}}' | node .claude/hooks/block-rm.mjs; echo "code $?"
```

The first line should give `code 2`, the second `code 0`.

> This protects against accidents, not against ill intent: a folder can also be deleted through Python. Keep important data in Git and in a backup.

The same check in Bash, if `jq` is installed:

```bash title=".claude/hooks/block-rm.sh"
#!/bin/bash
command=$(jq -r '.tool_input.command // empty') || exit 2

if grep -qiE '(^|[[:space:];&|(])rm[[:space:]]+(-[^[:space:]]+[[:space:]]+)*(-[a-z]*r|--recursive)' <<< "$command"; then
  echo 'Recursive deletion is forbidden.' >&2
  exit 2
fi
```

## Formatting after an edit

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
            "args": ["${CLAUDE_PROJECT_DIR}/.claude/hooks/format.mjs"]
          }
        ]
      }
    ]
  }
}
```

```javascript title=".claude/hooks/format.mjs"
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const { tool_input } = JSON.parse(readFileSync(0, 'utf8'));
const file = tool_input?.file_path;

if (!file || !/\.(ts|tsx|js|jsx|json|css)$/.test(file)) process.exit(0);

const prettier = join(process.env.CLAUDE_PROJECT_DIR, 'node_modules/prettier/bin/prettier.cjs');
const result = spawnSync(process.execPath, [prettier, '--write', file], { encoding: 'utf8' });

if (result.status !== 0) {
  console.error(result.stderr);
  process.exit(2);
}
```

Code 2 cancels nothing here: the file is already written. But Claude sees the Prettier error and fixes the syntax.

## Filters

| `matcher` | Fires for |
| --- | --- |
| `"Bash"` | Any Bash command |
| `"Edit\|Write"` | Editing and creating a file |
| `"mcp__github__.*"` | All tools of the github server |
| `"*"`, `""` or no field | Everything |

Case matters: `bash` will not match. The `if` field narrows down the command or file:

```json title="Hook fragment"
{
  "matcher": "Bash",
  "hooks": [
    {
      "type": "command",
      "if": "Bash(git push *)",
      "command": "npm test"
    }
  ]
}
```

Here a failing `npm test` returns code 1, and the push goes ahead anyway. To stop it, write `npm test || exit 2`.

## Permissions or a hook

Write a simple ban by pattern in [permissions](../permissions/): `"deny": ["Bash(rm -rf *)"]`. You need a hook when the decision depends on conditions: the branch, the time, the contents of a file.
