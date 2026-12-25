---
title: 'Your own commands and arguments'
card: 'Turn a repeated request into a `/command` with parameters.'
now:
  - 'Commands and skills have been merged. Create new ones as `.claude/skills/name/SKILL.md`.'
  - 'Old files in `.claude/commands/` keep working.'
  - 'The first argument is `$0`, the second is `$1`. All at once: `$ARGUMENTS`.'
  - '`allowed-tools` lets tools run without a question. `disallowed-tools` forbids them.'
changes:
  - was: 'The first argument of a command is `$1`'
    now: 'Numbering starts at zero: `$0` is the first, `$1` is the second'
    how: 'Shift the numbers in old commands or name the arguments with the `arguments` field'
  - was: 'Commands are created in `.claude/commands/name.md`'
    now: 'A command is a skill: `.claude/skills/name/SKILL.md`'
    how: 'You can leave old files as they are. Move one when it needs scripts or templates next to it'
  - was: '`allowed-tools` limits a command to the listed tools'
    now: 'The field only removes the questions for these tools. The others are available as usual'
    how: 'To forbid tools add `disallowed-tools`, and for a strict ban a `deny` rule'
  - was: 'When names match, the project command wins'
    now: 'For skills the personal one beats the project one, and a skill beats a file from `commands`'
    how: 'Give personal skills their own names so that they do not hide the team ones'
  - was: 'You cannot pass an argument with spaces, and a missing one becomes an empty string'
    now: 'Quotes work: `/cmd "two words"`. A missing `$1` stays in the text as it is'
    how: 'Use names for optional parameters: a missing named one becomes empty'
---

## The first command

If you are typing the same request for the third time, save it.

```bash title="Terminal"
mkdir -p .claude/skills/suggest-commit
```

```markdown title=".claude/skills/suggest-commit/SKILL.md"
---
description: Suggests a commit message for the current changes
disable-model-invocation: true
allowed-tools: Bash(git status *) Bash(git diff *)
---

Look at `git status` and `git diff HEAD`.
Suggest three message options following Conventional Commits.
Do not make the commit itself.
```

The folder name becomes the command name:

```text title="Inside Claude Code"
/suggest-commit
```

Claude Code notices a new file by itself. If the command did not appear, type `/reload-skills`.

`disable-model-invocation: true` means that only you can start the command. Use it where there are consequences: a commit, a release, a message sent.

## All arguments in one line

```markdown title=".claude/skills/search-error/SKILL.md"
---
description: Finds the cause of an error from its text
argument-hint: "[error text]"
---

Investigate this error:

$ARGUMENTS

Find the place in the code, explain the cause and suggest a fix.
If there is no error text, ask for it.
```

```text title="Inside Claude Code"
/search-error TypeError: Cannot read properties of undefined (reading 'map')
```

## Arguments one by one

```markdown title=".claude/skills/compare/SKILL.md"
---
description: Compares two files and explains the differences
argument-hint: "[old] [new]"
---

Read the files $0 and $1.
Describe the differences in behaviour. Point out breaking changes separately.
```

Names are clearer than numbers:

```markdown title=".claude/skills/prepare-pr/SKILL.md"
---
description: Prepares a pull request description
arguments: [branch, kind]
argument-hint: "[branch] [feat|fix|docs]"
disable-model-invocation: true
---

Compare the $branch branch with main. Type of change: $kind.
1. List the changed files.
2. Describe what will change for the user.
3. Write the description: goal, solution, how to check.
```

```text title="Inside Claude Code"
/prepare-pr feature/refund feat
```

## Inserting command output

A line like `` !`command` `` runs before Claude sees the text:

```markdown title=".claude/skills/review-diff/SKILL.md"
---
description: Checks the current changes
disable-model-invocation: true
---

Changes:

!`git diff HEAD`

Find logic errors and missing checks. Do not discuss style.
```

## Header fields

| Field | What for |
| --- | --- |
| `description` | When to use it. Claude picks a skill by this text |
| `argument-hint` | A hint while typing |
| `arguments` | Parameter names |
| `allowed-tools` | Do not ask permission for these tools |
| `disallowed-tools` | Forbid tools while it runs |
| `model`, `effort` | Its own model and thinking depth |
| `disable-model-invocation` | Manual launch only |
