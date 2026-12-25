---
title: 'Running from scripts: claude -p'
card: 'Claude without an interface: for pipes, CI and night jobs.'
now:
  - '`claude -p "request"` prints the answer and exits.'
  - '`--bare` is recommended for scripts: no hooks, skills, MCP or `CLAUDE.md`, but fast and predictable.'
  - '`--output-format json` together with `--json-schema` gives an answer that follows a schema.'
  - '`--max-budget-usd` sets a spending ceiling.'
changes:
  - was: '`--allowedTools "Read,Grep"` forbids the other tools'
    now: 'The flag only allows them without a question. `--tools` limits the set of tools'
    how: 'For analysis without edits: `--tools "Read,Grep,Glob"`'
  - was: 'Automation uses `--dangerously-skip-permissions`'
    now: 'There is a `dontAsk` mode: everything not allowed in advance is refused'
    how: 'Replace it with `--permission-mode dontAsk` and list what you need in `--allowedTools`'
  - was: 'The script digs the data out of the answer text by itself'
    now: 'A schema guarantees the fields in `structured_output`'
    how: 'Describe a JSON Schema and read `structured_output`'
---

## Question and answer

```bash title="Terminal"
claude -p "Read README.md and sum it up in three sentences"
```

## Through a pipe

```bash title="Terminal"
cat error.log | claude -p "Find the cause of the error. Answer in two paragraphs"
npm test 2>&1 | claude -p "Which tests failed and why?"
git diff | claude -p "Find mistakes in these changes"
```

In PowerShell use `Get-Content error.log` instead of `cat`.

## Read only

```bash title="Terminal"
claude -p "Find unused exports in src" --tools "Read,Grep,Glob"
```

`--tools` removes the other tools completely: Claude simply has nothing to edit or run with.

## The fast --bare mode

```bash title="Terminal"
export ANTHROPIC_API_KEY="your key from platform.claude.com"
claude --bare -p "Describe the dependencies in package.json" --tools "Read"
```

This mode has only reading, file editing and Bash. It does not use your subscription sign-in, so you need an API key.

## An answer for a program

```bash title="Terminal"
claude -p "Assess the risk of the changes in the last commit" \
  --output-format json \
  --json-schema '{"type":"object","properties":{"risk":{"enum":["low","medium","high"]},"reason":{"type":"string"}},"required":["risk","reason"]}'
```

```json title="Answer (shortened)"
{
  "type": "result",
  "subtype": "success",
  "session_id": "7c1e…",
  "total_cost_usd": 0.021,
  "structured_output": {
    "risk": "medium",
    "reason": "The discount calculation changed, and there are no boundary tests."
  }
}
```

## Calling your own command

```bash title="Terminal"
claude -p "/prepare-pr feature/refund feat"
```

Do not combine this with `--bare`: project skills do not load in it.

## A night check in CI

```yaml title=".github/workflows/review.yml"
name: Dependency check
on:
  schedule:
    - cron: '0 3 * * 1'

permissions:
  contents: read

jobs:
  audit:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@v7
      - run: npm install -g @anthropic-ai/claude-code
      - run: |
          claude --bare -p "Check package.json: which packages are abandoned or duplicate each other?" \
            --tools "Read" --max-budget-usd 1 >> "$GITHUB_STEP_SUMMARY"
        env:
          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
```

## Useful flags

| Flag | What for |
| --- | --- |
| `--model`, `--effort` | Model and thinking depth |
| `--output-format` | `text`, `json` or `stream-json` |
| `--max-budget-usd` | Stop at a sum |
| `--permission-mode dontAsk` | Refuse everything that is not allowed |
| `--append-system-prompt` | Add your own instructions |
| `-c`, `-r <id>` | Continue a previous run |

Every run starts from a blank page. To keep the context, continue the session:

```bash title="Terminal"
claude -p "Now add tests" --continue
```

> Without `--bare`, `claude -p` starts the project's hooks and MCP servers without asking whether you trust it. Do not run it in someone else's repository until you have looked at the `.claude` folder.
