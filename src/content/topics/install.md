---
title: 'Установка на macOS, Windows и Linux'
card: 'Одна команда для каждой системы и разбор частых ошибок.'
stage: 2
order: 1
lessons: ['1.6', '1.7']
now:
  - 'Нативный установщик не требует Node.js и сам обновляется в фоне.'
  - 'На Windows права администратора не нужны. Git for Windows желателен: без него Claude работает через PowerShell.'
  - 'Песочница для команд на Windows доступна только внутри WSL2.'
changes:
  - was: 'При ошибке прав запустите установщик через `sudo`'
    now: 'Установщик пишет в домашнюю папку: `~/.local/bin/claude`. `sudo` не нужен'
    how: 'Если раньше ставили через `sudo`, удалите старую версию и поставьте заново без него'
  - was: 'npm-пакет это отдельная версия на Node.js'
    now: 'npm ставит тот же готовый бинарный файл. Node.js 18+ нужен только самому npm'
    how: 'Обновляйте так: `npm install -g @anthropic-ai/claude-code@latest`. Команда `npm update -g` может оставить старую версию'
  - was: 'Если антивирус блокирует установку, отключите защиту'
    now: 'Есть подписанные каналы: WinGet, Homebrew, apt, dnf, apk'
    how: 'Поставьте через `winget install Anthropic.ClaudeCode` и не выключайте антивирус'
sources:
  - 'https://code.claude.com/docs/en/setup'
  - 'https://code.claude.com/docs/en/troubleshoot-install'
---

## Что понадобится

- macOS 13+, Windows 10 (1809) или новее, Ubuntu 20.04+, Debian 10+ либо Alpine 3.19+;
- 4 ГБ оперативной памяти;
- платный аккаунт Claude или аккаунт Console.

## Windows

Откройте PowerShell. В начале строки должно быть `PS`.

```powershell title="PowerShell"
irm https://claude.ai/install.ps1 | iex
```

Другие варианты:

```powershell title="WinGet (обновлять вручную)"
winget install Anthropic.ClaudeCode
```

```bash title="Командная строка CMD"
curl -fsSL https://claude.ai/install.cmd -o install.cmd && install.cmd && del install.cmd
```

WSL2 выбирайте, если проект живёт в Linux или нужна песочница. Внутри WSL ставьте командой для Linux.

## macOS, Linux и WSL

```bash title="Терминал"
curl -fsSL https://claude.ai/install.sh | bash
```

```bash title="Homebrew (обновлять вручную)"
brew install --cask claude-code
```

## Проверка

Откройте новое окно терминала, чтобы обновился `PATH`.

```bash title="Терминал"
claude --version
claude doctor
```

`claude doctor` показывает способ установки, состояние обновлений и ошибки в файлах настроек.

## Частые ошибки

| Что видите | Причина | Что сделать |
| --- | --- | --- |
| `claude` не найден | Терминал помнит старый `PATH` | Откройте новое окно, затем проверьте, что `~/.local/bin` есть в `PATH` |
| `The token '&&' is not a valid statement separator` | Команда для CMD запущена в PowerShell | Возьмите команду для PowerShell |
| `'irm' is not recognized` | Команда для PowerShell запущена в CMD | Откройте PowerShell |
| Две версии сразу | Осталась установка через npm | Удалите её командой ниже |

```bash title="Переход с npm на нативную версию"
npm uninstall -g @anthropic-ai/claude-code
curl -fsSL https://claude.ai/install.sh | bash
```
