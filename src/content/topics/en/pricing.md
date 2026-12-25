---
title: 'Plans, payment and sign-in'
card: 'Subscription or API, what it costs at the end of 2026 and how to sign in.'
now:
  - 'Pro costs $20 a month, or $17 with annual billing. Max costs $100, Ultra costs $200.'
  - 'Ultra removes the five-hour limit for verified accounts. The weekly limit stays.'
  - 'Max includes $100 and Ultra $200 of API credits a month.'
  - '`/usage` shows your spending and limits. `/cost` and `/stats` open the same screen.'
changes:
  - was: 'Max comes as 5x for $100 and 20x for $200'
    now: 'Max costs $100 and gives five times the Pro volume. For $200 there is now a separate Ultra plan'
    how: 'Compare the limits on the pricing page: Ultra gives ten times the weekly Pro volume'
  - was: 'A request longer than 200 thousand tokens costs more'
    now: 'Claude 4.6 and newer models have one price for the whole 1M-token window. The exception is Haiku 5.5, which costs more after 100 thousand'
    how: 'Remove the double rate for Sonnet and Opus from your calculations'
  - was: 'The developer console is at console.anthropic.com'
    now: 'The console and API keys live at platform.claude.com'
    how: 'Update bookmarks and links in your team documentation'
  - was: 'Credentials are always stored encrypted on disk'
    now: 'They are encrypted on macOS (Keychain). On Linux and Windows it is the file `~/.claude/.credentials.json`, protected by access rights'
    how: 'On a shared computer create a separate system user, and never copy this file'
---

## Two ways to pay

| | Claude subscription | API through Console |
| --- | --- | --- |
| Bill | The same every month | By the number of tokens |
| Limit | Five-hour and weekly limits | Balance and request rate |
| Who it suits | You work with Claude Code every day | Rare runs, CI, scripts, per-project accounting |

Start with a subscription. Take the API when a server runs Claude Code, not a person. Both accounts can use the same email.

## Tokens: what you pay for

A token is a small piece of text. An English word usually takes one or two tokens, and words in many other languages take more. Two kinds are counted separately:

- **input tokens**: your request, the files that were read, the conversation history;
- **output tokens**: the answer, the code and the model's thinking. They cost five times more.

| Model | Input per 1M | Output per 1M |
| --- | --- | --- |
| Fable 5.2 | $8 | $40 |
| Opus 5.6 | $4 | $20 |
| Sonnet 5.6 | $2 | $10 |
| Haiku 5.5 (up to 100K input tokens) | $0.10 | $0.50 |

Context that is sent again comes from the cache. For Opus 5.6 that is $0.20 per million instead of $4.

## Signing in

```bash title="First launch"
claude
```

A browser opens with the sign-in page. On a server without a browser, copy the link that is shown and open it on your own computer. You can switch accounts at any moment:

```text title="Inside Claude Code"
/login
/logout
/status
```

## How to spend less

1. Look at `/usage` in the middle of the day, not when the limit has already run out.
2. Changing tasks? Type `/clear`. The old conversation is sent with every message.
3. Haiku is enough for searching files and simple questions.
4. Lower the thinking depth with `/effort low` when the task is simple.
5. Hand noisy work such as reading logs to a [subagent](../subagents/).

> Pay for the subscription on the official site. Do not enter card details or your password in third-party bots or resale platforms: you risk both the money and the account. The list of countries where the service is available is at anthropic.com/supported-countries.
