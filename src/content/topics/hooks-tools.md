---
title: 'PreToolUse и PostToolUse'
card: 'Запрещаем опасное до запуска и форматируем код после правки.'
stage: 6
order: 3
lessons: ['1.33', '1.34', '1.36']
now:
  - 'Код выхода 2 в PreToolUse останавливает действие. Текст из stderr увидит Claude.'
  - 'Код 1 не блокирует ничего: это просто ошибка хука.'
  - '`matcher` сравнивает только имя инструмента. Команду фильтрует поле `if`.'
  - 'Хуки работают и внутри субагентов.'
changes:
  - was: 'Команду можно указать в `matcher`: `Bash(npm install)`'
    now: '`matcher` это имя инструмента, такая запись не совпадёт ни с чем'
    how: 'Оставьте `"matcher": "Bash"` и добавьте в хук `"if": "Bash(npm install *)"`'
  - was: 'Код 2 блокирует только в PreToolUse'
    now: 'Он останавливает и UserPromptSubmit, Stop, SubagentStop, PreCompact и другие события'
    how: 'Сверьтесь с таблицей Exit code 2 behavior per event. В PostToolUse отменять поздно, но Claude увидит сообщение'
  - was: 'Упавший хук всё равно пропускает действие, и это не изменить'
    now: 'Есть поле `onFailure: "block"`'
    how: 'Добавьте его в хуки, которые отвечают за безопасность'
  - was: 'Хук ищет в команде `-r` или `-f`'
    now: 'Такая проверка из курса ловит и безобидные `grep -r` или `tail -f`'
    how: 'Проверяйте саму команду `rm`, как в примере ниже'
sources:
  - 'https://code.claude.com/docs/en/hooks'
  - 'https://code.claude.com/docs/en/hooks-guide'
---

## Коды выхода

| Код | Что происходит |
| --- | --- |
| `0` | Хук не возражает. Дальше решают обычные права |
| `2` | Действие отменено, причина из stderr уходит к Claude |
| любой другой | Ошибка самого хука, действие продолжается |

Типичная ошибка: написать `exit 1` и думать, что запрет работает.

## Запретить rm -r

```json title=".claude/settings.json"
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "node",
            "args": ["${CLAUDE_PROJECT_DIR}/.claude/hooks/block-rm.mjs"],
            "onFailure": "block"
          }
        ]
      }
    ]
  }
}
```

```javascript title=".claude/hooks/block-rm.mjs"
import { readFileSync } from 'node:fs';

const { tool_input } = JSON.parse(readFileSync(0, 'utf8'));
const command = tool_input?.command ?? '';

// rm с флагом -r, -R, -rf, -fr или --recursive в любой части команды
const recursiveRm = /(^|[\s;&|(])rm\s+(-\S+\s+)*(-[a-z]*r|--recursive)/i;

if (recursiveRm.test(command)) {
  console.error('Рекурсивное удаление запрещено. Назови папку, я удалю её сам.');
  process.exit(2);
}
```

Проверьте скрипт до того, как на него положиться:

```bash title="Терминал"
echo '{"tool_input":{"command":"rm -rf build"}}' | node .claude/hooks/block-rm.mjs; echo "код $?"
echo '{"tool_input":{"command":"grep -r TODO src"}}' | node .claude/hooks/block-rm.mjs; echo "код $?"
```

Первая строка должна дать `код 2`, вторая `код 0`.

> Это защита от случайности, а не от злого умысла: удалить папку можно и через Python. Важные данные держите в Git и в резервной копии.

Та же проверка на Bash, если установлен `jq`:

```bash title=".claude/hooks/block-rm.sh"
#!/bin/bash
command=$(jq -r '.tool_input.command // empty') || exit 2

if grep -qiE '(^|[[:space:];&|(])rm[[:space:]]+(-[^[:space:]]+[[:space:]]+)*(-[a-z]*r|--recursive)' <<< "$command"; then
  echo 'Рекурсивное удаление запрещено.' >&2
  exit 2
fi
```

## Форматировать после правки

```json title=".claude/settings.json"
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          {
            "type": "command",
            "command": "node",
            "args": ["${CLAUDE_PROJECT_DIR}/.claude/hooks/format.mjs"]
          }
        ]
      }
    ]
  }
}
```

```javascript title=".claude/hooks/format.mjs"
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const { tool_input } = JSON.parse(readFileSync(0, 'utf8'));
const file = tool_input?.file_path;

if (!file || !/\.(ts|tsx|js|jsx|json|css)$/.test(file)) process.exit(0);

const prettier = join(process.env.CLAUDE_PROJECT_DIR, 'node_modules/prettier/bin/prettier.cjs');
const result = spawnSync(process.execPath, [prettier, '--write', file], { encoding: 'utf8' });

if (result.status !== 0) {
  console.error(result.stderr);
  process.exit(2);
}
```

Код 2 здесь ничего не отменяет: файл уже записан. Зато Claude увидит ошибку Prettier и исправит синтаксис.

## Фильтры

| `matcher` | Сработает для |
| --- | --- |
| `"Bash"` | Любой команды Bash |
| `"Edit\|Write"` | Правки и создания файла |
| `"mcp__github__.*"` | Всех инструментов сервера github |
| `"*"`, `""` или без поля | Всего |

Регистр важен: `bash` не совпадёт. Уточнить команду или файл помогает `if`:

```json title="Фрагмент хука"
{
  "matcher": "Bash",
  "hooks": [
    {
      "type": "command",
      "if": "Bash(git push *)",
      "command": "npm test"
    }
  ]
}
```

Здесь `npm test` с ошибкой вернёт код 1, и push всё равно пойдёт. Чтобы остановить его, напишите `npm test || exit 2`.

## Права или хук

Простой запрет по шаблону пишите в [правах](../permissions/): `"deny": ["Bash(rm -rf *)"]`. Хук нужен, когда решение зависит от условий: ветки, времени, содержимого файла.
