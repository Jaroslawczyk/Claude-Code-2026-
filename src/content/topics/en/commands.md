---
title: 'Commands and keyboard shortcuts'
card: 'A cheat sheet: launching, slash commands and keys for every day.'
now:
  - '`claude`, `claude -c`, `/clear` and `/exit` are enough for daily work.'
  - 'Type `/` and the first letters of a word: the list of commands filters itself.'
  - 'Some commands are now skills: `/code-review`, `/simplify`, `/verify`, `/doctor`.'
changes:
  - was: '`claude commit` writes the commit message by itself'
    now: 'There is no separate `commit` command in the reference'
    how: 'Just ask: `claude "commit the changes with a clear message"`'
  - was: '`/doctor` only shows errors'
    now: '`/doctor` also suggests fixes, while `claude doctor` in the terminal only reads'
    how: 'Run `/doctor` and confirm the fixes you want. `/doctor prompt-audit` checks your instructions'
  - was: '`/vim`, `/pr-comments`, `/ultraplan`'
    now: 'These commands were removed'
    how: 'Vim is enabled in `/config`, Claude reads PR comments when you ask, and `/plan` replaces `/ultraplan`'
---

## In the terminal

| Command | What it does |
| --- | --- |
| `claude` | New session |
| `claude "task"` | New session with a task right away |
| `claude -c` | Continue the last conversation in this folder |
| `claude -r` | Choose a conversation from a list |
| `claude -p "question"` | Answer and exit, without the interface |
| `claude -w name` | A session in a separate Git working copy |
| `claude --cloud "task"` | Run the task in the cloud |
| `claude update` | Update Claude Code |

```bash title="Terminal"
claude -c
claude -p "Read README.md and sum it up in three sentences"
```

## Inside a session

| Command | What it does |
| --- | --- |
| `/help` | Help |
| `/clear` | Start with a clean context |
| `/compact` | Squeeze the conversation into a summary |
| `/context` | Show what fills the context |
| `/resume` | Return to a past conversation |
| `/rewind` | Wind the conversation and code back |
| `/model`, `/effort` | Model and thinking depth |
| `/permissions` | Access rules |
| `/usage` | Spending and limits |
| `/diff` | All changes in the working folder |

## New in 2026

| Command | What for |
| --- | --- |
| `/btw question` | Ask something on the side without cluttering the conversation |
| `/goal condition` | Keep working until the condition is met |
| `/loop 10m task` | Repeat a request at an interval |
| `/branch` | Branch the conversation and try another path |
| `/background` | Send the session to work in the background |
| `/code-review` | Check your changes before a commit |
| `/verify` | Run the app and make sure the change works |
| `/import` | Bring settings from Codex, Gemini CLI or Cursor |

## Keys

| Key | Action |
| --- | --- |
| `Esc` | Stop Claude and keep what is done |
| `Esc` `Esc` | Open rewind when the field is empty, otherwise clear the draft |
| `Shift+Tab` | Next permission mode |
| `Ctrl+C` | Interrupt; with an empty field the second press closes the program |
| `Ctrl+O` | Detailed log: what was called and what hooks returned |
| `Ctrl+B` | Send the current command to the background |
| `Alt+V` (Windows), `Ctrl+V` | Paste an image |
| `!` at the start of a line | Run a terminal command yourself |
| `@` | Point to a file |

```text title="Claude Code input field"
! git status
@src/config.ts which variables are required here?
```
