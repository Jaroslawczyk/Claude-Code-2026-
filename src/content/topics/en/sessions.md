---
title: 'Sessions: start, continue, name'
card: 'How to return to yesterday''s work without losing the context.'
now:
  - '`claude -c` opens the last session of this folder, `claude -r` shows a list.'
  - 'Give a session a name with `/rename` or the `claude -n` flag. A named session opens straight away.'
  - 'When you return, the conversation is restored. The files stay as they are on disk.'
changes:
  - was: 'Parallel work means several terminal windows'
    now: 'There are background sessions and a shared `claude agents` screen'
    how: 'Send the current session to the background with `/background` and see the list in `claude agents`'
  - was: 'To try another path, start a new session'
    now: '`/branch` copies the conversation up to the current point and leaves the original untouched'
    how: 'Type `/branch name`, or use `claude -c --fork-session` from the terminal'
---

## What a session is

A session is one conversation together with its history. Inside it you can say “undo what you just did”, and Claude understands. A new `claude` starts a clean session that remembers nothing of the previous one except `CLAUDE.md` and the automatic memory.

## Continuing work

```bash title="Terminal"
claude --continue
claude --resume
claude --resume auth-refactor
claude --from-pr 128
```

| Command | When |
| --- | --- |
| `claude -c` | You carry on from the same place |
| `claude -r` | You need a session that is not the latest |
| `claude -r name` | You know the name |
| `claude --from-pr 128` | You are looking for the session that created a pull request |

## Give sessions names

The list shows only the beginning of a conversation. In a week you will not tell apart five sessions called “fix the tests”.

```bash title="Terminal"
claude -n auth-refactor
```

```text title="Inside Claude Code"
/rename auth-refactor
```

In the `/resume` list `Ctrl+R` renames, `Space` previews, `Ctrl+A` shows sessions of all projects and `Ctrl+B` those of the current Git branch.

## One task, one session

Finished a task? Type `/clear`. The previous conversation does not go anywhere: it stays in `/resume`.

```text title="Inside Claude Code"
/clear payments-done
```

The word after the command becomes the name of the session you are leaving.

## Two tasks at once

Two sessions in one folder will overwrite each other's edits. Give each its own working copy:

```bash title="Two terminals"
claude --worktree fix-login
claude --worktree new-report
```

Each copy gets its own branch, and you merge the finished work as usual.
