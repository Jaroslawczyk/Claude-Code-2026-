---
title: 'MCP: external tools'
card: 'Connect documentation, a database and GitHub to Claude Code.'
now:
  - 'Use `--transport http` for remote servers. SSE is deprecated.'
  - 'Tool descriptions load on request, so a server takes almost no context.'
  - 'Shared team servers live in `.mcp.json` in the project root.'
  - 'If a service has a good console program such as `gh`, you may not need MCP.'
changes:
  - was: 'MCP servers noticeably use up context from the very start'
    now: 'Only tool names load at the start, and Claude looks up the descriptions itself'
    how: 'There is nothing to do. Still, switch off servers you do not need in `/mcp`'
  - was: 'Context7 is installed through `npx` with the key on the command line'
    now: 'There is a remote server and a setup wizard, `npx ctx7 setup`'
    how: 'Connect `https://mcp.context7.com/mcp` and pass the key in a header'
  - was: 'Remote servers were connected through SSE'
    now: 'HTTP is recommended. Claude Code falls back to SSE itself if the server does not support HTTP'
    how: 'Replace `--transport sse` with `--transport http`'
---

## What it is

MCP is a common protocol through which a model connects to external systems. Like USB-C: one port, different devices. Claude Code is the client here, and each server translates its requests into the language of its own service.

| Server | Where it runs | When to choose it |
| --- | --- | --- |
| Remote, HTTP | At the vendor | Almost always: nothing to update |
| Local, stdio | On your computer | Access to a local database or files |

## Connecting Context7

It provides fresh library documentation. That helps when a library is newer than the model's knowledge.

```bash title="Terminal"
claude mcp add --transport http context7 https://mcp.context7.com/mcp --header "Authorization: Bearer YOUR_KEY"
claude mcp list
```

The key is free, and you get it at context7.com/dashboard. It works without a key too, but the limit is lower.

```text title="Inside Claude Code"
/mcp
Set up a proxy in Next.js 16 to check the session. use context7
```

## A shared server for the team

```json title=".mcp.json"
{
  "mcpServers": {
    "context7": {
      "type": "http",
      "url": "https://mcp.context7.com/mcp",
      "headers": {
        "Authorization": "Bearer ${CONTEXT7_API_KEY}"
      }
    }
  }
}
```

The file is stored in Git, and everyone sets the key in their own environment variable. An entry with a `url` does not work without the `type` field.

| Scope | Where it is written | Who sees it |
| --- | --- | --- |
| `local` | `~/.claude.json` | You, in this project. This is the default |
| `project` | `.mcp.json` | The whole team |
| `user` | `~/.claude.json` | You, in all projects |

## A local database

```bash title="Terminal"
claude mcp add --env DB_URL=postgresql://readonly@localhost:5432/shop --transport stdio shopdb -- npx -y <SERVER_PACKAGE>
```

Everything after `--` belongs to the server program. Give it a read-only user: a mistake in SQL should not cost you a table.

## Fewer questions

```json title=".claude/settings.json"
{
  "permissions": {
    "allow": ["mcp__context7__*", "mcp__github__get_*"],
    "ask": ["mcp__github__create_*"]
  }
}
```

## It does not connect

| What you see | What to do |
| --- | --- |
| `failed` in `/mcp` | Open the server in the list and read the error |
| `npx` not found | Install Node.js or take the remote version |
| Sign-in required | Choose the server in `/mcp` and authorise |
| Nothing helps | `claude mcp remove name` and add it again |

> An MCP server receives your data and returns text that the model may believe. Connect only servers whose author you trust.
