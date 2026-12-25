---
title: 'Запуск из скриптов: claude -p'
card: 'Claude без интерфейса: для пайпов, CI и ночных задач.'
stage: 7
order: 3
lessons: ['2.4']
now:
  - '`claude -p "запрос"` печатает ответ и завершается.'
  - 'Для скриптов рекомендован `--bare`: без хуков, скиллов, MCP и `CLAUDE.md`, зато быстро и предсказуемо.'
  - 'Ответ по схеме даёт `--output-format json` вместе с `--json-schema`.'
  - 'Потолок расходов задаёт `--max-budget-usd`.'
changes:
  - was: '`--allowedTools "Read,Grep"` запрещает остальные инструменты'
    now: 'Флаг только разрешает без вопроса. Набор инструментов ограничивает `--tools`'
    how: 'Для анализа без правок: `--tools "Read,Grep,Glob"`'
  - was: 'В автоматизации ставят `--dangerously-skip-permissions`'
    now: 'Есть режим `dontAsk`: всё, что не разрешено заранее, отклоняется'
    how: 'Замените на `--permission-mode dontAsk` и перечислите нужное в `--allowedTools`'
  - was: 'Скрипт сам вытаскивает данные из текста ответа'
    now: 'Схема гарантирует поля в `structured_output`'
    how: 'Опишите JSON Schema и читайте `structured_output`'
sources:
  - 'https://code.claude.com/docs/en/headless'
  - 'https://code.claude.com/docs/en/cli-reference'
---

## Вопрос и ответ

```bash title="Терминал"
claude -p "Прочитай README.md и перескажи в трёх предложениях"
```

## Через пайп

```bash title="Терминал"
cat error.log | claude -p "Найди причину ошибки. Ответь в двух абзацах"
npm test 2>&1 | claude -p "Какие тесты упали и почему?"
git diff | claude -p "Найди ошибки в этих изменениях"
```

В PowerShell вместо `cat` работает `Get-Content error.log`.

## Только чтение

```bash title="Терминал"
claude -p "Найди неиспользуемые экспорты в src" --tools "Read,Grep,Glob"
```

`--tools` убирает остальные инструменты совсем: править и запускать Claude просто нечем.

## Быстрый режим --bare

```bash title="Терминал"
export ANTHROPIC_API_KEY="ваш ключ из platform.claude.com"
claude --bare -p "Опиши зависимости из package.json" --tools "Read"
```

В этом режиме есть только чтение, правка файлов и Bash. Вход по подписке не используется, нужен ключ API.

## Ответ для программы

```bash title="Терминал"
claude -p "Оцени риск изменений в последнем коммите" \
  --output-format json \
  --json-schema '{"type":"object","properties":{"risk":{"enum":["low","medium","high"]},"reason":{"type":"string"}},"required":["risk","reason"]}'
```

```json title="Ответ (сокращённо)"
{
  "type": "result",
  "subtype": "success",
  "session_id": "7c1e…",
  "total_cost_usd": 0.021,
  "structured_output": {
    "risk": "medium",
    "reason": "Изменён расчёт скидки, тестов на границы нет."
  }
}
```

## Вызвать свою команду

```bash title="Терминал"
claude -p "/prepare-pr feature/refund feat"
```

Не сочетайте это с `--bare`: в нём скиллы проекта не загружаются.

## Ночная проверка в CI

```yaml title=".github/workflows/review.yml"
name: Проверка зависимостей
on:
  schedule:
    - cron: '0 3 * * 1'

permissions:
  contents: read

jobs:
  audit:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@v7
      - run: npm install -g @anthropic-ai/claude-code
      - run: |
          claude --bare -p "Проверь package.json: какие пакеты заброшены или дублируют друг друга?" \
            --tools "Read" --max-budget-usd 1 >> "$GITHUB_STEP_SUMMARY"
        env:
          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
```

## Полезные флаги

| Флаг | Зачем |
| --- | --- |
| `--model`, `--effort` | Модель и глубина размышлений |
| `--output-format` | `text`, `json` или `stream-json` |
| `--max-budget-usd` | Остановиться на сумме |
| `--permission-mode dontAsk` | Отклонять всё, что не разрешено |
| `--append-system-prompt` | Добавить свои инструкции |
| `-c`, `-r <id>` | Продолжить прошлый запуск |

Каждый запуск начинается с чистого листа. Чтобы сохранить контекст, продолжите сессию:

```bash title="Терминал"
claude -p "Теперь добавь тесты" --continue
```

> Без `--bare` команда `claude -p` запускает хуки и MCP-серверы проекта без вопроса о доверии. Не выполняйте её в чужом репозитории, пока не посмотрели папку `.claude`.
