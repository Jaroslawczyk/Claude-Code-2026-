---
title: 'Хуки: основы'
card: 'Автоматика по событиям: срабатывает всегда, а не по решению модели.'
stage: 6
order: 1
lessons: ['1.29', '1.30']
now:
  - 'Событий теперь 35. На практике хватает пяти: SessionStart, PreToolUse, PostToolUse, UserPromptSubmit, Stop.'
  - 'Подходящие хуки одного события запускаются параллельно.'
  - 'Хук бывает не только командой: ещё HTTP-запрос, вызов MCP, запрос к модели и агент.'
  - 'По умолчанию у команды 600 секунд. Меняет поле `timeout`.'
changes:
  - was: 'Хуки настраивают в меню `/hooks`'
    now: '`/hooks` только показывает, что настроено'
    how: 'Попросите Claude: `/update-config запускай prettier после правок`, или правьте `settings.json`'
  - was: 'Есть 10 событий'
    now: 'Их 35: добавились, например, SubagentStart, PostToolUseFailure, FileChanged, PreModelSwitch'
    how: 'Полный список откройте в `/hooks`, пункт All events'
  - was: 'Команды в массиве `hooks` выполняются по очереди'
    now: 'Они стартуют одновременно'
    how: 'Если порядок важен, соберите шаги в один скрипт'
  - was: 'После правки настроек нужен перезапуск'
    now: 'Изменения в файлах настроек обычно подхватываются сами'
    how: 'Проверьте в `/hooks`, что запись появилась'
  - was: 'Таймаут 30 или 60 секунд'
    now: '600 секунд, для UserPromptSubmit 30, для SessionEnd всего 1,5 на все хуки'
    how: 'Задайте `timeout` явно для долгих и для быстрых хуков'
sources:
  - 'https://code.claude.com/docs/en/hooks'
  - 'https://code.claude.com/docs/en/hooks-guide'
---

## Просьба или гарантия

Напишите в `CLAUDE.md` «после правок запускай форматтер», и Claude почти всегда это сделает. Почти. Хук запускает сама программа, поэтому он срабатывает каждый раз.

- `CLAUDE.md`: контекст и договорённости.
- Хук: то, что обязано произойти.

## Устройство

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
            "args": ["${CLAUDE_PROJECT_DIR}/.claude/hooks/log.mjs"],
            "timeout": 10
          }
        ]
      }
    ]
  }
}
```

| Поле | Смысл |
| --- | --- |
| `PostToolUse` | Событие: когда |
| `matcher` | Фильтр: для каких инструментов |
| `type` | Чем обрабатывать, обычно `command` |
| `command` и `args` | Программа и её аргументы |
| `timeout` | Сколько секунд ждать |

С полем `args` программа запускается напрямую, без оболочки. Пробелы в путях ничего не ломают, и одна запись работает в Windows, macOS и Linux.

## Первый хук

Начните с журнала. Так вы проверите всю цепочку, прежде чем добавлять настоящую логику.

```javascript title=".claude/hooks/log.mjs"
import { appendFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const event = JSON.parse(readFileSync(0, 'utf8'));
const file = event.tool_input?.file_path ?? 'без файла';
const line = `${new Date().toISOString()} ${event.tool_name} ${file}\n`;

appendFileSync(join(process.env.CLAUDE_PROJECT_DIR, '.claude', 'hooks.log'), line);
```

Скрипт получает описание события в JSON через стандартный ввод. Попросите Claude создать файл и откройте `.claude/hooks.log`.

## Проверить без Claude

```bash title="Терминал"
export CLAUDE_PROJECT_DIR="$PWD"
echo '{"tool_name":"Edit","tool_input":{"file_path":"a.ts"}}' | node .claude/hooks/log.mjs
cat .claude/hooks.log
```

## Самые нужные события

| Событие | Когда | Пример |
| --- | --- | --- |
| SessionStart | Сессия началась или продолжилась | Поставить зависимости |
| UserPromptSubmit | Вы отправили запрос | Не пропустить ключ API |
| PreToolUse | Перед действием | Запретить опасную команду |
| PostToolUse | После действия | Отформатировать файл |
| Stop | Claude закончил ответ | Прислать уведомление |
| SubagentStop | Закончил субагент | Записать результат |
| PreCompact | Перед сжатием контекста | Сохранить журнал |

## Где хранить

| Файл | Для чего |
| --- | --- |
| `.claude/settings.json` | Общие хуки команды, в Git |
| `.claude/settings.local.json` | Ваши звуки и уведомления |
| `~/.claude/settings.json` | Ваши хуки во всех проектах |

## Не срабатывает

1. Откройте `/hooks`: видна ли запись.
2. Нажмите `Ctrl+O`: там текст ошибки.
3. Запустите скрипт вручную, как в примере выше.
4. Для shell-скрипта в macOS и Linux проверьте права: `chmod +x`.

> Хук выполняется с вашими правами и без вопросов. Читайте хуки в чужом репозитории до того, как доверить ему папку. Выключить всё сразу: `"disableAllHooks": true`.
