---
title: 'Rewinding: /rewind'
card: 'Take the code and the conversation back to when everything was still fine.'
now:
  - 'Every request you send creates a checkpoint. Snapshots of the latest 100 are kept.'
  - 'Open the menu with `/rewind`, `/undo` or `Esc` `Esc` when the input field is empty.'
  - 'Files that only Bash changed, and the edits of most subagents, are not rolled back.'
changes:
  - was: 'There are three ways to restore'
    now: 'Two ways to compact were added: before the chosen message and after it'
    how: 'If the code is good but the conversation is long, choose Summarize instead of a rollback'
  - was: 'Changes made through Bash are never rolled back'
    now: 'If Claude has already edited the file with its own tools, a rewind also undoes later changes from Bash'
    how: 'Do not rely on this for deletions: commit first'
  - was: 'You cannot go back past `/clear`'
    now: 'The top of the menu has a line with the previous session until you leave the program'
    how: 'Open `/rewind` and choose `/resume … (previous session)`, or use `/resume` later'
  - was: 'A rollback erases the other version of the solution'
    now: '`/branch` keeps the original conversation and opens a copy'
    how: 'To compare approaches, use `/branch` together with a separate Git branch'
---

## How to use it

```text title="Inside Claude Code"
/rewind
```

A list of your requests appears. Choose the one you want to go back to, and an action:

| Action | Code | Conversation |
| --- | --- | --- |
| Restore code and conversation | back | back |
| Restore conversation | stays | back |
| Restore code | back | stays |
| Summarize from here | stays | everything after the point is compacted |
| Summarize up to here | stays | everything before the point is compacted |

You usually want the first one. Then Claude's memory matches the files. If you rolled back only the code, say so in your next message, or Claude will think the edits are in place.

## A typical case

1. You ask: “refactor the payment module”.
2. Claude splits the functions, but you only wanted clear names.
3. `Esc` `Esc`, choose that request, restore the code and the conversation.
4. The text of the request returns to the input field. You refine it: “Do not change the structure, fix only the names.”

This is better than writing “no, put it back”: the failed attempt disappears from the context and does not confuse the model.

## Comparing two solutions

```bash title="Terminal"
git switch -c variant-a
git add -A
git commit -m "Variant A"
git switch main
```

Then return to the point before the first solution and ask for the second one. Both versions stay in Git.

## What a rewind will not save

- things deleted by `rm`, `mv` or a script, if Claude had not edited that file before;
- edits made in the background by a subagent;
- changes in a database or external services;
- your own fresh edits in the same file: a rollback overwrites them.

> Checkpoints live for about 30 days and are meant for quick experiments. Commit before a big task.
