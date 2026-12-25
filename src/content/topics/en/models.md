---
title: 'Models: Opus, Sonnet, Haiku, Fable'
card: 'Which model to take for a task and how to switch with `/model`.'
now:
  - 'Opus 5.6 is the default on Pro, Max, Ultra and Team. Opus 5.6 and Sonnet 5.6 need version 2.1.354 or newer.'
  - 'All four models have a context window of 1M tokens.'
  - 'The aliases `opus`, `sonnet`, `haiku` and `fable` always lead to the current version.'
  - '`opusplan` thinks with Opus in plan mode and writes code with Sonnet.'
changes:
  - was: 'The main models are Opus 4.5, Sonnet 4.5 and Haiku 4.5'
    now: 'Opus 5.6, Sonnet 5.6, Haiku 5.5 and the senior Fable 5.2'
    how: 'Replace full names with aliases: `opus`, `sonnet`, `haiku`. Sonnet 4.5 was switched off on 30 November 2026, and Opus 4.5 goes on 22 January 2027'
  - was: 'Opus costs $15 for input and $75 for output'
    now: 'Opus 5.6 costs $4 and $20 per million tokens'
    how: 'The old price belonged to Opus 4 and 4.1. Recalculate your budget: Opus now costs only twice as much as Sonnet'
  - was: 'Start with Sonnet and switch to Opus for hard tasks'
    now: 'The documentation advises starting with Opus and using Sonnet for small, clear tasks'
    how: 'Keep the default model and step down when the task is simple'
  - was: '`/model` changes the model only in the current session'
    now: 'A choice made with Enter is also saved for new sessions'
    how: 'To change the model just for now, press `s` in the `/model` list'
---

## Who to call for which task

| Model | Take it when | Example |
| --- | --- | --- |
| Opus 5.6 | You need to understand and get it right | A new feature, refactoring, a hard bug |
| Sonnet 5.6 | The task is clear and small | Tests from a sample, documentation, a small edit |
| Haiku 5.5 | You need speed and a low price | Find a file, explain an error, parse output |
| Fable 5.2 | The work is long and heavy | A task for many hours, a tangled investigation |

Fable uses more. On the Pro plan you pay for it with separate credits, and on Max it is included for up to half of the weekly limit.

## Switching

```text title="Inside Claude Code"
/model
/model sonnet
/model opusplan
```

Without an argument a list opens. `Enter` picks a model and remembers it, `s` picks it for this session only. The left and right arrows change the thinking depth in the same list.

```bash title="At launch"
claude --model haiku
```

## A model for the project

```json title=".claude/settings.json"
{
  "model": "sonnet"
}
```

Priority from top to bottom:

1. `/model` in the session;
2. the `--model` flag;
3. the `ANTHROPIC_MODEL` variable;
4. the `model` field in settings;
5. the `ANTHROPIC_DEFAULT_MODEL` variable.

`/status` shows what is running now.

## A model for each stage of a task

```text title="One working day"
/model haiku
Which modules are responsible for payments?

/model opus
Design the payment refund and implement it.

/model sonnet
Add tests following tests/payment.test.ts.
```

> Every model switch resets the cache, and the next answer costs more. Switch at the border between tasks, not every other message.
