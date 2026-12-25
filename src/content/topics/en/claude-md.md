---
title: 'CLAUDE.md: project rules'
card: 'One file, so that you stop explaining the project in every session.'
now:
  - 'Keep the file under 200 lines. Claude follows a long one less well.'
  - 'All `CLAUDE.md` files that are found are joined together and do not cancel each other.'
  - 'If there is no `CLAUDE.md`, Claude Code reads `AGENTS.md`.'
  - 'Besides your rules there is automatic memory: Claude writes your corrections to `~/.claude/projects/` itself.'
changes:
  - was: 'In a conflict the file with the higher priority wins'
    now: 'The files are simply joined from general to specific. Claude may choose either of two contradicting rules'
    how: 'Do not count on overriding: remove contradictions from the files'
  - was: '`CLAUDE.local.md` gets into `.gitignore` by itself'
    now: 'The documentation asks you to add it to `.gitignore` by hand'
    how: 'Run `echo CLAUDE.local.md >> .gitignore`'
  - was: 'Claude Code needs its own file even if there is an `AGENTS.md`'
    now: 'Since version 2.1.277 `AGENTS.md` is read directly when there is no `CLAUDE.md`'
    how: 'Keep a single `AGENTS.md`, or include it from `CLAUDE.md` with the line `@AGENTS.md`'
  - was: 'Claude remembers nothing by itself'
    now: 'There is automatic project memory'
    how: 'View it, edit it or switch it off in `/memory`'
---

## Creating a draft

```text title="Inside Claude Code"
/init
```

Claude studies the project and suggests a file with build commands, structure and rules. Read the draft and shorten it: keep what cannot be learned from the code.

## What to write

```markdown title="CLAUDE.md"
# Shop

An online shop on Next.js. Prices are stored in cents as integers.

## Commands
- `pnpm dev`: dev server on port 3000
- `pnpm test`: tests, run them after every change
- `pnpm typecheck`: type check before a commit

## Rules
- API handlers live in `src/app/api/`
- Validate input with the schemas from `src/schemas/`
- Do not use `any`. If the type is unknown, take `unknown` and narrow it

## Forbidden
- Changing migrations that are already in main
- Deleting tests to make the build pass
```

A good rule can be checked. “Two-space indentation” works, “write neatly” does not.

## When to add a line

- Claude made the same mistake a second time.
- A review found something it should have known.
- You are typing the same clarification into the chat as yesterday.

## Where the files live

| Place | For whom |
| --- | --- |
| `/etc/claude-code/CLAUDE.md`, on Windows `C:\Program Files\ClaudeCode\CLAUDE.md` | The whole organisation |
| `~/.claude/CLAUDE.md` | You, in all projects |
| `./CLAUDE.md` or `./.claude/CLAUDE.md` | The team, stored in Git |
| `./CLAUDE.local.md` | You, only in this project |
| `folder/CLAUDE.md` | Loads when Claude works with files of that folder |

Put personal habits in the home file. Keep local database addresses and test data in `CLAUDE.local.md`. Passwords belong in none of them.

```markdown title="~/.claude/CLAUDE.md"
# My rules
- Answer in English
- Commit messages follow Conventional Commits
- Show a plan before a large change
```

## Checking what was loaded

```text title="Inside Claude Code"
/context all
/memory
```

The files are listed in the Memory files section.

## CLAUDE.md and settings.json

`CLAUDE.md` is a request in ordinary language. `settings.json` is the configuration of the program. If an action must never happen, a request is not enough: you need [permissions](../permissions/) or a [hook](../hooks-tools/).

> Run `/doctor prompt-audit` every couple of months. It finds rules written for old models, links to deleted files and contradictions.
