---
title: 'Context: /clear, /compact, /context'
card: 'Why a long conversation makes answers worse and what to do about it.'
now:
  - 'Current models have a 1M-token window, but unneeded history still slows answers down and costs money.'
  - '`/clear` for a new task, `/compact` to continue the old one.'
  - 'When space runs out, the conversation is compacted by itself. `/autocompact` sets the threshold.'
changes:
  - was: 'The context window is 200 thousand tokens'
    now: 'Opus 5.6, Sonnet 5.6, Haiku 5.5 and Fable 5.2 have a window of 1M tokens'
    how: 'There is nothing to turn on. Change the auto-compact threshold like this: `/autocompact 500k`'
  - was: '`/clear` deletes the conversation for good'
    now: 'The past conversation is saved and opens through `/resume`'
    how: 'Clear the context freely. Name a conversation you will need: `/clear name`'
  - was: 'You can compact only the whole conversation'
    now: 'In the `/rewind` menu you can compact the part before the chosen place or after it'
    how: 'Open `/rewind`, choose a message and the Summarize item'
---

## What takes up space

- the whole conversation;
- files that were read and command output;
- system instructions, `CLAUDE.md` and rules;
- descriptions of skills and connected MCP servers.

All of it goes to the model with every message you send. By the evening a short question can cost more than a big task in the morning.

```text title="Inside Claude Code"
/context
/context all
```

Look there if answers became slower, Claude brings up a closed task or contradicts itself.

## Clear or compact

| Situation | Command |
| --- | --- |
| The task is finished | `/clear` |
| Claude is lost in old versions of the solution | `/clear` and a new, precise request |
| Same task, but the conversation has grown | `/compact` |
| An off-topic question | `/btw question` |

`/clear` is like a new worker with an empty desk. `/compact` is like a handover note: the main points are written down, the details are gone.

## Compact with a hint

Auto-compaction decides by itself what matters. It is better to tell it:

```text title="Inside Claude Code"
/compact Keep the database schema decisions and the list of open bugs
```

A permanent hint can be written into the project:

```markdown title="CLAUDE.md"
# Compact instructions
When compacting, keep: changed files, test results, decisions made.
```

## Habits that save context

1. One task per session.
2. Point to a file with `@` if you know it. Searching the project reads more.
3. Hand the output of long commands and logs to a [subagent](../subagents/).
4. Keep rare instructions in [skills](../skills/), not in `CLAUDE.md`.
