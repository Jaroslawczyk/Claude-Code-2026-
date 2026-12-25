---
title: 'First session and first edit'
card: 'From an empty folder to a working function in ten minutes.'
now:
  - 'Start `claude` from the project root: the current folder becomes the working area.'
  - 'A new session in the terminal and VS Code starts in `auto` mode: edits apply without questions, and a classifier checks anything risky.'
  - 'Want to confirm every edit? Run `claude --permission-mode manual`.'
changes:
  - was: 'A confirmation window appears before every edit'
    now: 'Since version 2.1.283 a session starts in `auto` mode and does not ask about ordinary actions'
    how: 'Turn on manual mode while you learn: `Shift+Tab` or the `--permission-mode manual` flag'
  - was: '`Shift+Tab` switches between three modes'
    now: 'There are more modes: manual, accept edits, plan, auto, and bypass if it was allowed at launch'
    how: 'Look at the status line under the input field: it shows the current mode'
---

## Preparing a practice folder

Practise in a separate folder the first time. Git lets you see and undo any change.

```bash title="Terminal"
mkdir claude-practice
cd claude-practice
git init
claude --permission-mode manual
```

## Asking for a file

```text title="Request to Claude"
Create main.js that prints "Hello" to the console.
```

In manual mode Claude shows the future file and three possible answers: apply it, apply all edits in this session, or say what to do differently. The third option is useful more often than it seems, because you can clarify the task right away.

## Asking for a change

```text title="Request to Claude"
Add a greet(name) function that prints a greeting by name.
Call it for Anna and run the file to check.
```

```javascript title="main.js"
console.log('Hello');

function greet(name) {
  console.log(`Hello, ${name}!`);
}

greet('Anna');
```

Notice the last sentence of the request. An agent that knows how to check the result finds and fixes some of its own mistakes.

## Getting to know a large project

Do not begin with “fix the bug”. Let Claude look around first:

1. “Tell me briefly what this project is.”
2. “Which files handle user sign-in?”
3. “After signing out the session stays active. Find the cause and fix it.”

You do not have to add files by hand. If you know the exact place, point to it with `@`:

```text title="Request to Claude"
Use @src/auth/login.ts as a model and implement sign-out.
```

## Permission modes

| Mode | What happens without a question |
| --- | --- |
| manual (`default`) | Only reading files |
| accept edits | File edits and simple commands such as `mkdir` and `mv` |
| plan | Reading and research, no edits |
| auto | Everything, but a separate model checks risky actions |

More in [Permissions and safety](../permissions/).

## Leaving and coming back

Type `/exit` or press `Ctrl+C` twice. The conversation is saved, and you can [return to it](../sessions/).

> Claude answers in the language you write in. Keep function names, error messages and terms as they are in the code, and searching the project will be more precise.
