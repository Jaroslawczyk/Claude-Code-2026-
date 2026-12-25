---
title: 'Importing with @ and the .claude/rules folder'
card: 'How to split rules into files and load only the ones you need.'
now:
  - 'An `@file` import helps to keep order but does not save context: the file loads at once.'
  - 'Rules with a `paths` field do save it: they arrive when Claude touches a matching file.'
  - 'Personal rules for all projects live in `~/.claude/rules/`.'
changes:
  - was: 'A path in `@` is counted from the project root, and `../` is forbidden'
    now: 'The path is counted from the file that contains the import. You can go up and refer to `~/`'
    how: 'Check the imports in `.claude/CLAUDE.md`: for a `docs` folder in the root you need `@../docs/spec.md`'
  - was: 'The pattern `*.md` in `paths` catches files only in the root'
    now: '`*.md` catches files at any depth. The root alone is `/*.md`'
    how: 'Add a leading slash where you meant the root'
  - was: '`paths` is written as one line'
    now: 'The documentation recommends a YAML list, and a comma-separated line works too'
    how: 'Write each pattern on its own line in quotes'
---

## Import: attaching a ready document

```markdown title="CLAUDE.md"
# Expense tracking

Project overview: @README.md
Database schema: @docs/database-schema.md

## Rules
- Round amounts only when displaying them
```

- The path is counted from the file where `@` stands.
- An imported file can include others, up to four levels.
- The import does not work inside backticks. That way you can mention `@README.md` without loading it.
- On Windows write forward slashes.
- Claude includes a file from outside the project only after you agree.

Include what every session needs. An API specification of a thousand lines does not belong here.

## Rules by path

```text title="Project structure"
.claude/
├── CLAUDE.md
└── rules/
    ├── security.md
    ├── api.md
    └── tests.md
```

```markdown title=".claude/rules/api.md"
---
paths:
  - "src/api/**/*.ts"
---

# API rules
- Validate input before touching the database
- Return errors in the format `{ code, message }`
- Write a test for invalid input for every handler
```

A rule without `paths` loads at the start, like an ordinary `CLAUDE.md`. With `paths` it appears when Claude reads or changes a matching file.

## Patterns

| Pattern | What it catches |
| --- | --- |
| `**/*.ts` | All TypeScript files |
| `src/**/*.{ts,tsx}` | TypeScript and TSX inside `src` |
| `*.md` | Markdown at any depth |
| `/*.md` | Markdown only in the root |

```markdown title=".claude/rules/tests.md"
---
paths:
  - "**/*.test.ts"
  - "**/*.spec.ts"
---

# Tests
- One test checks one behaviour
- Order: arrange, act, assert
- Mock only the network and time
```

## What to choose

| Task | Solution |
| --- | --- |
| Always needed | `CLAUDE.md` |
| Needed for some files | `.claude/rules/` with `paths` |
| A document already exists | An `@` import |
| A step-by-step guide for a rare task | A [skill](../skills/) |

> If a rule “does not work”, check `/context all` first. If the file is not in the list, the problem is the path, not the wording.
