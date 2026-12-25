---
title: 'Installation on macOS, Windows and Linux'
card: 'One command for each system and a guide to common errors.'
now:
  - 'The native installer needs no Node.js and updates itself in the background.'
  - 'On Windows you do not need administrator rights. Git for Windows is recommended: without it Claude works through PowerShell.'
  - 'On Windows the command sandbox is available only inside WSL2.'
changes:
  - was: 'If you hit a permission error, run the installer with `sudo`'
    now: 'The installer writes to your home folder: `~/.local/bin/claude`. `sudo` is not needed'
    how: 'If you installed with `sudo` before, remove the old version and install again without it'
  - was: 'The npm package is a separate version on Node.js'
    now: 'npm installs the same ready-made binary. Only npm itself needs Node.js 18+'
    how: 'Update with `npm install -g @anthropic-ai/claude-code@latest`. `npm update -g` may leave the old version in place'
  - was: 'If the antivirus blocks the installation, switch protection off'
    now: 'There are package channels: WinGet, Homebrew, apt, dnf, apk'
    how: 'Install with `winget install Anthropic.ClaudeCode` and leave the antivirus on'
---

## What you need

- macOS 13+, Windows 10 (1809) or newer, Ubuntu 20.04+, Debian 10+ or Alpine 3.19+;
- 4 GB of RAM;
- a paid Claude account or a Console account.

## Windows

Open PowerShell. The line should begin with `PS`.

```powershell title="PowerShell"
irm https://claude.ai/install.ps1 | iex
```

Other options:

```powershell title="WinGet (update manually)"
winget install Anthropic.ClaudeCode
```

```bash title="CMD command prompt"
curl -fsSL https://claude.ai/install.cmd -o install.cmd && install.cmd && del install.cmd
```

Choose WSL2 if the project lives in Linux or you need the sandbox. Inside WSL use the Linux command.

## macOS, Linux and WSL

```bash title="Terminal"
curl -fsSL https://claude.ai/install.sh | bash
```

```bash title="Homebrew (update manually)"
brew install --cask claude-code
```

## Checking

Open a new terminal window so that `PATH` is refreshed.

```bash title="Terminal"
claude --version
claude doctor
```

`claude doctor` shows the installation method, the state of updates and errors in settings files.

## Common errors

| What you see | Cause | What to do |
| --- | --- | --- |
| `claude` not found | The terminal remembers the old `PATH` | Open a new window, then check that `~/.local/bin` is in `PATH` |
| `The token '&&' is not a valid statement separator` | A CMD command was run in PowerShell | Take the PowerShell command |
| `'irm' is not recognized` | A PowerShell command was run in CMD | Open PowerShell |
| Two versions at once | The npm installation is still there | Remove it with the command below |

```bash title="Moving from npm to the native version"
npm uninstall -g @anthropic-ai/claude-code
curl -fsSL https://claude.ai/install.sh | bash
```
