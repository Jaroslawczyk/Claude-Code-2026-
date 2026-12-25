---
title: 'SessionStart и переменные окружения'
card: 'Готовим окружение при старте сессии и передаём переменные.'
stage: 6
order: 2
lessons: ['1.31', '1.35']
now:
  - 'Фильтр SessionStart: `startup`, `resume`, `clear`, `compact`, `fork`.'
  - 'Всё, что хук напечатает, попадёт в контекст Claude.'
  - 'Переменные сохраняют строкой `export ИМЯ=значение` в файл из `CLAUDE_ENV_FILE`.'
changes:
  - was: 'SessionStart не поддерживает `matcher`'
    now: 'Можно выбрать, какой именно старт нужен'
    how: 'Поставьте `"matcher": "startup"`, чтобы не переустанавливать зависимости после `/clear`'
  - was: 'В `CLAUDE_ENV_FILE` пишут `KEY=VALUE`'
    now: 'Нужна команда `export KEY=VALUE`'
    how: 'Допишите `export` и добавляйте строки через `>>`, чтобы не стереть чужие'
  - was: '`CLAUDE_ENV_FILE` доступен только в SessionStart'
    now: 'Ещё в Setup, CwdChanged и FileChanged'
    how: 'Переменные, которые зависят от папки, обновляйте в CwdChanged'
sources:
  - 'https://code.claude.com/docs/en/hooks'
---

## Зависимости ставятся сами

Три отдельных хука `npm install`, `docker compose up`, `npm run migrate` запустятся одновременно, и миграция начнётся раньше базы. Поэтому шаги с порядком держите в одном скрипте.

```json title=".claude/settings.json"
{
  "hooks": {
    "SessionStart": [
      {
        "matcher": "startup",
        "hooks": [
          {
            "type": "command",
            "command": "node",
            "args": ["${CLAUDE_PROJECT_DIR}/.claude/hooks/setup.mjs"],
            "timeout": 300
          }
        ]
      }
    ]
  }
}
```

```javascript title=".claude/hooks/setup.mjs"
import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';

process.chdir(process.env.CLAUDE_PROJECT_DIR);

if (!existsSync('package.json')) process.exit(0);

if (existsSync('node_modules')) {
  console.log('Зависимости уже стоят.');
} else {
  execSync('npm ci', { stdio: 'ignore' });
  console.log('Зависимости установлены.');
}
```

`stdio: 'ignore'` здесь не случайно. Сотни строк от npm иначе ушли бы в контекст.

## Рассказать Claude, что происходит

```json title=".claude/settings.json"
{
  "hooks": {
    "SessionStart": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "echo 'Последние коммиты:' && git log --oneline -5"
          }
        ]
      }
    ]
  }
}
```

Claude начнёт сессию, уже зная, над чем шла работа.

## Две главные переменные

| Переменная | Что в ней | Где доступна |
| --- | --- | --- |
| `CLAUDE_PROJECT_DIR` | Папка, в которой началась сессия | Во всех хуках |
| `CLAUDE_ENV_FILE` | Файл для переменных сессии | SessionStart, Setup, CwdChanged, FileChanged |

```bash title=".claude/hooks/env.sh"
#!/bin/bash
if [ -n "$CLAUDE_ENV_FILE" ]; then
  echo 'export NODE_ENV=development' >> "$CLAUDE_ENV_FILE"
  echo 'export PATH="$PATH:./node_modules/.bin"' >> "$CLAUDE_ENV_FILE"
fi
```

Проверьте прямо в поле ввода:

```text title="Поле ввода Claude Code"
! echo $NODE_ENV
```

Хук, который запускается через PowerShell, переменную `CLAUDE_ENV_FILE` не получает. На Windows поставьте Git for Windows.

## О чём помнить

- Сессия начнётся, даже если хук упал. Важную ошибку напечатайте явно.
- Каждая секунда хука это ваше ожидание при старте.
- Для облачных сессий есть отдельная настройка: [setup script](../cloud/) выполняется один раз и кешируется.
