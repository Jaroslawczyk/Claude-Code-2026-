---
title: 'SessionStart and environment variables'
card: 'Prepare the environment when a session starts and pass variables.'
now:
  - 'SessionStart filters: `startup`, `resume`, `clear`, `compact`, `fork`.'
  - 'Everything the hook prints goes into Claude''s context.'
  - 'Variables are saved with an `export NAME=value` line in the file from `CLAUDE_ENV_FILE`.'
changes:
  - was: 'SessionStart does not support `matcher`'
    now: 'You can choose which kind of start you need'
    how: 'Set `"matcher": "startup"` to avoid reinstalling dependencies after `/clear`'
  - was: '`KEY=VALUE` is written to `CLAUDE_ENV_FILE`'
    now: 'The `export KEY=VALUE` command is needed'
    how: 'Add `export` and append lines with `>>` so that you do not erase others'
  - was: '`CLAUDE_ENV_FILE` is available only in SessionStart'
    now: 'Also in Setup, CwdChanged and FileChanged'
    how: 'Update variables that depend on the folder in CwdChanged'
---

## Dependencies install themselves

Three separate hooks `npm install`, `docker compose up` and `npm run migrate` would start at the same time, and the migration would begin before the database is up. So keep steps that have an order in one script.

```json title=".claude/settings.json"
{
  "hooks": {
    "SessionStart": [
      {
        "matcher": "startup",
        "hooks": [
          {
            "type": "command",
            "command": "node",
            "args": ["${CLAUDE_PROJECT_DIR}/.claude/hooks/setup.mjs"],
            "timeout": 300
          }
        ]
      }
    ]
  }
}
```

```javascript title=".claude/hooks/setup.mjs"
import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';

process.chdir(process.env.CLAUDE_PROJECT_DIR);

if (!existsSync('package.json')) process.exit(0);

if (existsSync('node_modules')) {
  console.log('Dependencies are already installed.');
} else {
  execSync('npm ci', { stdio: 'ignore' });
  console.log('Dependencies installed.');
}
```

`stdio: 'ignore'` is here for a reason. Otherwise hundreds of lines from npm would go into the context.

## Telling Claude what is going on

```json title=".claude/settings.json"
{
  "hooks": {
    "SessionStart": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "echo 'Latest commits:' && git log --oneline -5"
          }
        ]
      }
    ]
  }
}
```

Claude will begin the session already knowing what was being worked on.

## The two main variables

| Variable | What is in it | Where it is available |
| --- | --- | --- |
| `CLAUDE_PROJECT_DIR` | The folder where the session began | In all hooks |
| `CLAUDE_ENV_FILE` | The file for session variables | SessionStart, Setup, CwdChanged, FileChanged |

```bash title=".claude/hooks/env.sh"
#!/bin/bash
if [ -n "$CLAUDE_ENV_FILE" ]; then
  echo 'export NODE_ENV=development' >> "$CLAUDE_ENV_FILE"
  echo 'export PATH="$PATH:./node_modules/.bin"' >> "$CLAUDE_ENV_FILE"
fi
```

Check it right in the input field:

```text title="Claude Code input field"
! echo $NODE_ENV
```

A hook started through PowerShell does not get the `CLAUDE_ENV_FILE` variable. On Windows install Git for Windows.

## What to remember

- The session starts even if the hook failed. Print an important error explicitly.
- Every second of the hook is your waiting time at the start.
- Cloud sessions have a separate setting: a [setup script](../cloud/) runs once and is cached.
