---
title: 'Subagents'
card: 'Helpers with their own context: they read a lot and report briefly.'
now:
  - 'A subagent works in its own context window and returns only the result.'
  - 'By default it runs in the background while you keep working.'
  - 'The built-in Explore and Plan take the model of the main conversation, not Haiku and Sonnet.'
  - 'A subagent can start its own subagents, up to three levels deep.'
changes:
  - was: 'Agents are created in the `/agents` menu'
    now: 'The menu was removed after version 2.1.197. The command only reminds you that you can ask for an agent'
    how: 'Write “create a subagent for…” or add a file to `.claude/agents/`'
  - was: 'A subagent is called with the `Task` tool'
    now: 'The tool is called `Agent`, and the old name remains a synonym'
    how: 'Write `Agent(name)` in new rules'
  - was: 'Explore always runs on Haiku'
    now: 'Explore inherits the model of the conversation'
    how: 'Need cheap research? Create your own `Explore` agent with `model: haiku`'
  - was: '`PreToolUse` and `PostToolUse` hooks do not fire inside a subagent'
    now: 'They fire just as in the main conversation'
    how: 'Remove workaround checks through `SubagentStop`. The `agent_id` field tells such a call apart'
---

## Why you need them

Searching a large project reads dozens of files. Do it in the main conversation, and the context fills up with other code. A subagent reads everything on its side and returns a paragraph with the conclusion.

Three reasons to hand work over:

- **a clean context**: drafts and dead ends stay with the helper;
- **parallel work**: three independent questions are solved at the same time;
- **a role**: its own instructions, tools and model.

## Built-in agents

| Agent | What it does |
| --- | --- |
| Explore | Searches and reads code, makes no edits |
| Plan | Thinks through the implementation in plan mode |
| general-purpose | Researches and edits, multi-step tasks |
| claude-code-guide | Answers questions about Claude Code itself |

Claude picks them by itself. You can also ask directly:

```text title="Request to Claude"
Have the Explore subagent find every place where Redis is used.
Return a list of files and one line on why it is needed there.
```

## Your own agent

```markdown title=".claude/agents/code-reviewer.md"
---
name: code-reviewer
description: Checks changes for bugs and vulnerabilities. Use proactively after code changes.
tools: Read, Grep, Glob, Bash
model: sonnet
---

You are an experienced reviewer. Start with `git diff HEAD`.

Check:
- logic and edge cases;
- error handling;
- input validation and leaks of secrets;
- tests for the new behaviour.

For each finding give the file, the line, the risk and the fix.
Split them into “will break” and “worth improving”. If there are no problems, say so.
```

For an agent the `tools` field really is a limit: what is not on the list, it cannot do. But `Bash` on the list means it can still write files. For strict read-only access leave `Read, Grep, Glob`.

## Main fields

| Field | What for |
| --- | --- |
| `name`, `description` | Required. Claude decides whom to call by the description |
| `tools`, `disallowedTools` | What is allowed and what is not |
| `model`, `effort` | `haiku`, `sonnet`, `opus`, `fable` or `inherit` |
| `skills` | Load skills right at the start |
| `isolation: worktree` | Work in a separate copy of the repository |
| `memory` | Remember conclusions between sessions |
| `maxTurns` | Stop after a set number of turns |

Project agents live in `.claude/agents/`, personal ones in `~/.claude/agents/`. If the names match, the project one is used.

## How to describe when to call it

- “Use proactively after code changes”: call it by itself after edits.
- “Use when tests fail”: a clear condition.
- “Helps with code”: too general, the agent will not fire or will fire in the wrong place.

One role per agent. A helper that “writes, tests and reviews” does nothing well.

## Parallel work

```text title="Request to Claude"
Start three subagents at once:
1. where user permissions are checked;
2. how notifications work;
3. which tests cover payments.
Bring the answers together in one table.
```

> Feel free to run reading in parallel. If agents edit code, give them different files or `isolation: worktree`, otherwise they overwrite each other's work.
