---
title: 'What is Claude Code'
card: 'An agent that reads the project, writes code, runs commands and takes a task all the way to a commit.'
now:
  - 'Claude Code runs in the terminal, VS Code, JetBrains, the desktop app, the browser and on your phone.'
  - 'The free Claude plan does not include Claude Code. You need Pro, Max, Ultra, Team, Enterprise or a Console account.'
  - 'The same project folder, `CLAUDE.md` and settings work in all of these interfaces.'
changes:
  - was: 'Claude Code is a terminal-only tool'
    now: 'The terminal is one of several interfaces: there is an app, IDE extensions, the cloud and a mobile client'
    how: 'Prefer no terminal? Install Claude Desktop and open the Code tab'
---

## How an agent differs from autocomplete

An ordinary assistant guesses the next line while you run the task. An agent takes the whole task and goes round the loop on its own:

1. reads files and works out the code;
2. makes a plan;
3. edits the code;
4. runs the tests;
5. fixes what broke.

You set the goal and check the result. That is why this style is called AI-driven development with a human reviewer.

## Five things it can do

| Ability | What it means in practice |
| --- | --- |
| Write code | From “make a TODO app” it creates the files and the logic |
| Work with files | Finds the right place, reads, creates and edits |
| Handle Git | A branch, a commit and a pull request in one request |
| Connect to services | Databases, Notion, GitHub and others through MCP |
| Run commands | Build, tests, linter, starting the server |

## What the work looks like

Start `claude` in the project folder and describe the task in plain words.

```bash title="Terminal"
cd my-project
claude
```

```text title="Request to Claude"
Create a TODO app. Keep the data in localStorage.
Then start the dev server and check that the page opens.
```

If the task has a fork in the road, Claude asks. For “add authentication” it will want to know the sign-in method, where users are stored and whether you need password reset. Answer these questions with care, because such decisions are expensive to change later.

## When to do it by hand

Fixing a typo or changing one number is faster in the editor. An agent pays off when you need to read several files, test a hypothesis or repeat an edit in many places.

> Reread commit messages and pull request descriptions. The code is usually right, but the agent does not always stress what you would stress.
