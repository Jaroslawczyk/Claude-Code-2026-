---
title: 'Skills: knowledge on demand'
card: 'Instructions that Claude opens by itself when they are needed.'
now:
  - 'Only skill descriptions stay in the context all the time. The text loads on use.'
  - 'The `name` field is optional: the name comes from the folder. The main field is `description`.'
  - 'The official plugin catalogue `claude-plugins-official` is connected from the start.'
  - '`/skill-doctor` shows how much room skills take and how often they are used.'
changes:
  - was: 'First run `/plugin marketplace add anthropics/claude-code`'
    now: 'The `claude-code-plugins` catalogue is deprecated and replaced by `claude-plugins-official`'
    how: 'Install straight away: `/plugin install frontend-design@claude-plugins-official`'
  - was: '`skill-creator` is installed together with the `example-skills` set'
    now: 'It is a separate plugin in the official catalogue'
    how: 'Run `/plugin install skill-creator@claude-plugins-official`'
  - was: 'A description is limited to 1024 characters'
    now: 'In the skill list the description together with `when_to_use` is cut at 1536 characters'
    how: 'Put the main use case into the first sentence'
  - was: 'A skill with `allowed-tools` cannot call other tools'
    now: 'The field grants permissions but does not take the others away'
    how: 'For a read-only skill set `disallowed-tools: Edit Write Bash`'
---

## How it works

Imagine a shelf of instructions. Claude sees the spines and opens only the one it needs.

1. The name and description load at the start.
2. The description matched the task, and the whole `SKILL.md` loaded.
3. Extra files are read if the instruction refers to them.

So a rare instruction of three hundred lines does not get in the way in other sessions. In `CLAUDE.md` it would take up space all the time.

## Your own skill

```text title="Folder structure"
.claude/skills/api-endpoint/
├── SKILL.md
├── references/
│   └── error-codes.md
└── scripts/
    └── check-openapi.sh
```

```markdown title=".claude/skills/api-endpoint/SKILL.md"
---
description: Creates and changes API handlers. Use when asked to add an endpoint or a route, or to change a response format.
---

# A new API handler

1. Describe the input and output schema in `src/schemas/`.
2. Create the handler next to similar ones.
3. Take error codes from the [table](references/error-codes.md).
4. Write tests: success, invalid input, no permission.
5. Run `${CLAUDE_SKILL_DIR}/scripts/check-openapi.sh`.
```

Put personal skills in `~/.claude/skills/`, team skills in `.claude/skills/` and commit them.

## The description decides everything

| Bad | Good |
| --- | --- |
| Improves design | Shop interface rules. Use when building pages, forms and product cards |
| Working with the database | Creates PostgreSQL migrations. Use when the table schema changes |

Write in the words you use yourself when you ask for this in the chat.

## Ready skills from plugins

A plugin is a package: it can hold skills, agents, hooks and MCP servers.

```text title="Inside Claude Code"
/plugin install frontend-design@claude-plugins-official
/plugin install skill-creator@claude-plugins-official
/reload-plugins
```

`frontend-design` gives Claude guidance on layout, and pages look less like a template. It is easy to check: give the same request with the plugin and without it.

`skill-creator` helps you write your own skill and test whether it fires:

```text title="Request to Claude"
Use skill-creator. Create a release-notes skill in the project:
it gathers a list of changes between two Git tags for users.
```

## If a skill does not fire

| Check | What to do |
| --- | --- |
| Is it in `/skills` | No: check the file name `SKILL.md` and the folder |
| Is the header correct | Between `---`, indented with spaces |
| Is the description clear | Add the words “use when…” |
| You need it right now | Call it yourself: `/api-endpoint` |

> Someone else's plugin can run hooks and commands on your behalf. Before installing, look at what is inside and who the author is.
