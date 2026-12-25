---
title: 'Thinking depth: /effort and ultrathink'
card: 'When to make Claude think longer and what it costs.'
now:
  - '`/effort` sets the depth: low, medium, high, xhigh, max. New models use medium by default.'
  - 'The word `ultrathink` in a request deepens the thinking for one turn.'
  - 'The phrases “think” and “think hard” switch nothing on.'
  - 'Thinking is billed as output tokens.'
changes:
  - was: '`ultrathink` allocates 31,999 tokens for thinking'
    now: 'There is no fixed budget. The word raises one turn to the `xhigh` level'
    how: 'Write `ultrathink` in an ordinary request. If the word does not light up in rainbow colours, raise the level with `/effort xhigh`'
  - was: 'The depth is set through `MAX_THINKING_TOKENS`'
    now: 'New models ignore this number: they decide how much to think'
    how: 'Delete the variable and set `CLAUDE_CODE_EFFORT_LEVEL` or `/effort`'
  - was: 'Thinking mode is switched on and off in `/config`'
    now: 'It cannot be switched off in Opus 5.5+, Sonnet 5.5+, Haiku 5.5 and Fable'
    how: 'To make the model think less, set `/effort low`'
---

## Levels

| Level | What for |
| --- | --- |
| `low` | Renames, sketches, short questions |
| `medium` | Ordinary development with a clear task |
| `high` | Fixing a bug in old code, many edge cases |
| `xhigh` | Architecture, tangled causes |
| `max` | The hardest work without you, such as hunting for vulnerabilities |

```text title="Inside Claude Code"
/effort high
/effort status
```

The level is remembered for each model separately. `max` lasts only until the end of the session.

## One deep turn

```text title="Request to Claude"
The payment test fails in about one run out of twenty.
List the possible causes, check each one and name the root cause. ultrathink
```

This helps where reasoning matters: choosing an architecture, a flaky bug, a slow database query, a security review.

## When it is too much

On a simple task a high level wastes time and money, and sometimes does harm: the model looks for complexity that is not there. If the answer is weak, clarify the request first. An example of the expected result helps more often than an extra minute of thinking.

## Ultracode

`/effort ultracode` turns on a separate mode: for large tasks Claude launches groups of subagents and double-checks their conclusions. It uses far more tokens, so turn it on deliberately.
