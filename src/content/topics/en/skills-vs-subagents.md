---
title: 'Skill or subagent'
card: 'Teach Claude or hand work to a helper: how to choose and how to combine.'
now:
  - 'A skill adds knowledge to the current conversation. A subagent does the work in a separate one.'
  - 'A skill with `context: fork` runs in a subagent by itself.'
  - 'An agent''s `skills` field loads skills right away. Without it the agent finds them by description.'
changes:
  - was: 'A subagent does not see skills until they are listed in the `skills` field'
    now: 'It finds and calls project, user and plugin skills by itself'
    how: 'Leave in `skills` only what every run needs. The agent will open the rest itself'
  - was: 'For a skill to work separately you also need an agent file'
    now: 'The line `context: fork` in the skill itself is enough'
    how: 'Add `context: fork` and name the type of helper in the `agent` field'
  - was: 'Skills and subagents are the full set of extensions'
    now: 'There are also workflows for dozens of agents, and agent teams'
    how: 'For work on a whole repository open the Workflows section of the documentation. `/workflows` shows the progress'
---

## A quick choice

Ask yourself one question: does Claude not know **how** to do it, or will the work **clutter** the conversation?

| Situation | Choice |
| --- | --- |
| Write code to the team's standards | Skill |
| Find every place where the `User` class is used | Subagent |
| Build layouts by a design guide | Skill |
| Read a library's documentation and give a digest | Subagent |
| Make a release by a checklist | Skill |
| Check a finished solution independently | Subagent |

In kitchen terms, a skill is a recipe you cook from yourself. A subagent is a helper who went off with an errand and came back with the sauce ready.

## All extensions side by side

| What | When it loads | What for |
| --- | --- | --- |
| `CLAUDE.md` | Always | Rules every session needs |
| Skill | When needed | Instructions and reference knowledge |
| Subagent | On call, separately | Research, checking, parallel work |
| Hook | On an event | What must happen without fail |
| MCP | Names at once, descriptions on request | Access to external systems |
| Plugin | After installation | Sharing all of this with others |

## Together: an agent with knowledge

```markdown title=".claude/agents/migration-planner.md"
---
name: migration-planner
description: Plans database schema changes. Use before any migration.
tools: Read, Grep, Glob
skills:
  - migration-rules
---

Study the current schema and the code that uses it.
Write a migration plan following the rules of the migration-rules skill.
Describe separately how to roll back.
```

## Together: a skill that works separately

```markdown title=".claude/skills/audit-deps/SKILL.md"
---
description: Checks dependencies for outdated and abandoned packages
context: fork
agent: Explore
---

Read the project's dependency files.
Return a table: package, version, where it is used, what to replace it with.
No more than ten rows, the most important first.
```

One command calls such a skill, and only the table reaches the conversation.

> Start simple. First a line in `CLAUDE.md`, then a skill, then an agent. If a line solves the task, you do not need an agent.
