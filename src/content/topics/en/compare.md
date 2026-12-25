---
title: 'Claude Code, Cursor and Codex CLI'
card: 'How the three tools differ and how to decide where to start.'
now:
  - 'Claude Code works only with Claude models: Opus, Sonnet, Haiku and Fable.'
  - 'Codex CLI works with OpenAI models. OpenAI recommends GPT-6.2 Sol for everyday work and GPT-6.3 Astra for hard tasks.'
  - 'All three can edit several files on their own. The difference now lies in comfort, models and plans.'
changes:
  - was: 'Cursor is sold separately, with a Pro plan for $20'
    now: 'The Cursor pricing page leads to Grok plans. According to press reports, Cursor became the Grok Build app on 30 November 2026'
    how: 'Open grok.com/pricing before you buy: old reviews of Cursor plans no longer apply'
  - was: 'In Codex CLI you choose GPT-5.2-Codex or GPT-5.1-Codex-Max'
    now: 'The main Codex models are GPT-6.2 Sol and GPT-6.3 Astra. GPT-5.5 was switched off for ChatGPT sign-in on 14 October 2026'
    how: 'Update Codex CLI and pick the model again with `/model`'
  - was: 'Rules for different agents have to be duplicated'
    now: 'Claude Code reads `AGENTS.md` when the project has no `CLAUDE.md`'
    how: 'Keep a single `AGENTS.md`, and run `/import codex` when you move over'
---

## Comparison

| | Claude Code | Cursor / Grok Build | Codex CLI |
| --- | --- | --- | --- |
| What it is | An agent for the terminal, IDE and cloud | A separate editor based on VS Code | An agent for the terminal and IDE |
| Models | Claude | Several vendors | OpenAI |
| Strong side | Long tasks, skills, hooks, subagents | Suggestions while typing and diff review | Sandbox by default, the ChatGPT ecosystem |
| Payment | Claude subscription or API | Its own subscription | ChatGPT subscription or API |

## What to choose

**Claude Code** fits if you hand over whole tasks: “implement the issue, write the tests, open a pull request”. It is not tied to an editor, and its behaviour can be customised in depth.

**An AI editor** is handier when the solution is already in your head and you write it yourself while the tool completes the lines. Small edits and renames are faster there too.

**Codex CLI** makes sense if you already have a ChatGPT subscription.

## You can combine them

Claude Code runs in the built-in terminal of any editor. Give the big task to the agent and polish the details by hand with autocomplete.

```bash title="Terminal inside the editor"
claude "Explain the structure of this project"
claude "Implement issue 42, write tests and open a pull request"
```

## Safety

In January Claude Code asked for confirmation of every action by default. Now an interactive session starts in `auto` mode, where a separate model checks the actions. Codex CLI runs commands in a sandbox by default. In Claude Code you turn the sandbox on with `/sandbox`, and it works on macOS, Linux and WSL2.

> You rarely need two subscriptions at once. Work with one tool for a month and write down what you miss. The list will tell you whether you need a second one.
