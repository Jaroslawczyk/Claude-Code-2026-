---
title: 'Permissions and safety'
card: 'What Claude does on its own, what it asks about and what it never does.'
now:
  - 'The order of checks: `deny`, then `ask`, then `allow`. A ban always wins.'
  - '`Bash(npm run *)` and `Bash(npm run:*)` mean the same. The asterisk works anywhere in a rule.'
  - 'Block paths with `Read(...)` and `Edit(...)`. A `Write(path)` rule does not work.'
  - 'A Bash ban is not a wall: the same program can be called another way. A real boundary is a container or a virtual machine.'
changes:
  - was: 'In Bash rules the asterisk is allowed only as `:*` at the end'
    now: '`*` can stand at the start, in the middle and at the end: `Bash(git log *)`, `Bash(* --version)`'
    how: 'Old rules with `:*` at the end still work. Write new ones with a space and an asterisk'
  - was: 'Files were protected with `Write(**/.env*)`'
    now: 'Only `Edit(path)` and `Read(path)` are checked for paths'
    how: 'Replace `Write(path)` with `Edit(path)`, otherwise the ban has no effect'
  - was: 'The default is `default` mode with questions'
    now: 'An interactive session starts in `auto`, where a classifier checks the actions'
    how: 'To get the questions back, set `"defaultMode": "default"` in `~/.claude/settings.json`'
  - was: '`--dangerously-skip-permissions` skips `ask` rules'
    now: 'Explicit `ask` rules prompt even in this mode, and `deny` applies too'
    how: 'Keep dangerous commands in `deny`, and use this flag only in a container'
  - was: 'Restart Claude Code after changing permissions'
    now: 'Changes made through `/permissions` apply from the next tool call'
    how: 'Add rules through `/permissions` without interrupting the work'
---

## Three kinds of rules

- `allow`: do it without a question;
- `ask`: always ask;
- `deny`: do not do it.

A narrow permission does not break through a broad ban. If `Bash(aws *)` is denied, `Bash(aws s3 ls)` will not pass either.

## A ready configuration

It closes off secrets, asks before publishing and does not get in the way of coding.

```json title=".claude/settings.json"
{
  "permissions": {
    "allow": [
      "Bash(npm run *)",
      "Bash(npm test *)",
      "Bash(git add *)",
      "Bash(git commit *)"
    ],
    "ask": [
      "Bash(git push *)",
      "Bash(npm install *)",
      "Bash(rm *)"
    ],
    "deny": [
      "Bash(sudo *)",
      "Bash(git reset --hard *)",
      "Read(.env)",
      "Read(.env.*)",
      "Read(**/secrets/**)",
      "Edit(.env)",
      "Edit(.env.*)",
      "Read(~/.ssh/**)"
    ]
  }
}
```

You do not need to add reading commands such as `ls`, `cat`, `grep` and `git status`: inside the working folder they are allowed anyway.

## An addition for Python

```json title=".claude/settings.json"
{
  "permissions": {
    "allow": ["Bash(uv run pytest *)", "Bash(uv run ruff *)", "Bash(uv run mypy *)"],
    "ask": ["Bash(uv add *)", "Bash(uv remove *)"]
  }
}
```

Do not allow `Bash(python *)` as a whole: `python -c` can run anything.

## How the asterisk matches commands

| Rule | Matches | Does not match |
| --- | --- | --- |
| `Bash(npm run build)` | `npm run build` | `npm run build --watch` |
| `Bash(npm run *)` | `npm run test --watch` | `npm install` |
| `Bash(ls *)` | `ls`, `ls -la` | `lsof` |
| `Bash(ls*)` | `ls -la`, `lsof` | |

Claude Code splits a compound command into parts. For `npm test && git push` both halves are checked, and the `ask` rule on `git push` fires.

## Paths in Read and Edit

| Notation | Counted from |
| --- | --- |
| `//etc/hosts` | The root of the disk |
| `~/.ssh/**` | The home folder |
| `/src/**` | The project folder, if the rule is in the project |
| `src/**` | The current folder |

On Windows the `C:` drive is written as `//c/`. For example, `Read(//c/**/.env)` covers every `.env` file on the drive.

## Modes

| Mode | When to use it |
| --- | --- |
| `default` | Someone else's code, important data, learning |
| `acceptEdits` | You read the diff and want to press “yes” less often |
| `plan` | Agree on the solution first |
| `auto` | Long work with a clear direction |
| `dontAsk` | CI: anything that would need a question is refused |
| `bypassPermissions` | Only a container or a virtual machine |

```json title="~/.claude/settings.json"
{
  "permissions": {
    "defaultMode": "default"
  }
}
```

## Where the settings live

The `allow`, `ask` and `deny` lists from all levels are combined, and a ban from any level wins. Single values such as `model` are taken from the highest level where they are set:

1. managed settings of the organisation;
2. command-line flags;
3. `.claude/settings.local.json`: personal for the project, not in Git;
4. `.claude/settings.json`: shared by the team, in Git;
5. `~/.claude/settings.json`: yours for all projects.

## Sandbox

Permissions decide whether a command may start. The sandbox limits a command that is already running: it can write only to the project folder, and the network opens by a list. Turn it on with `/sandbox` on macOS, Linux and WSL2.

> If a ban did not work, type `/doctor`: it finds mistakes in how a rule is written. For checks more complex than a pattern, use a [PreToolUse hook](../hooks-tools/).
