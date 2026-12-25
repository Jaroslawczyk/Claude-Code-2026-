---
title: 'Stop, SubagentStop i UserPromptSubmit'
card: 'Powiadomienie o zakończeniu, kontekst do prośby i ochrona sekretów.'
now:
  - 'Stop działa po każdej odpowiedzi, nawet krótkiej.'
  - 'SubagentStop ma teraz filtr według nazwy agenta.'
  - 'Kod 2 w Stop nie pozwala Claude skończyć. Sprawdzaj `stop_hook_active`, żeby nie wpaść w pętlę.'
  - 'UserPromptSubmit dodaje do prośby wszystko, co wypisał.'
changes:
  - was: 'SubagentStop nie obsługuje `matcher`'
    now: 'Filtruje według typu agenta: `Explore`, `code-reviewer`'
    how: 'Dodaj `"matcher": "code-reviewer"` i usuń ze skryptu sprawdzanie nazwy'
  - was: 'Powiadomienie robi się hookiem Stop z `afplay`'
    now: 'Jest zdarzenie Notification z filtrem, na przykład `idle_prompt` i `permission_prompt`'
    how: 'Do „czekam na odpowiedź” użyj Notification, a Stop zostaw na dziennik i sprawdzenia'
  - was: 'Hook może być typu `command` albo `prompt`'
    now: 'Także `http`, `mcp_tool` i `agent`'
    how: 'Aby wysłać zdarzenie na swój serwer, użyj `http`, skrypt z curl nie jest potrzebny'
---

## Sygnał, gdy gotowe

To ustawienie osobiste, jego miejsce jest w `settings.local.json` albo w pliku domowym.

```json title="~/.claude/settings.json (Windows)"
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "shell": "powershell",
            "command": "[System.Media.SystemSounds]::Asterisk.Play(); Start-Sleep -Milliseconds 700"
          }
        ]
      }
    ]
  }
}
```

```json title="~/.claude/settings.json (macOS)"
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          { "type": "command", "command": "afplay /System/Library/Sounds/Glass.aiff" },
          {
            "type": "command",
            "command": "osascript -e 'display notification \"Zadanie zakończone\" with title \"Claude Code\"'"
          }
        ]
      }
    ]
  }
}
```

Jeśli sygnał po każdej wiadomości drażni, zamień zdarzenie `Stop` na `Notification` z `"matcher": "idle_prompt"`.

## Nie kończyć, dopóki testy nie przechodzą

```json title=".claude/settings.json"
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "node",
            "args": ["${CLAUDE_PROJECT_DIR}/.claude/hooks/tests-pass.mjs"],
            "timeout": 180
          }
        ]
      }
    ]
  }
}
```

```javascript title=".claude/hooks/tests-pass.mjs"
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const event = JSON.parse(readFileSync(0, 'utf8'));
// Claude już kontynuował pracę z powodu tego hooka: drugi raz nie zatrzymujemy.
if (event.stop_hook_active) process.exit(0);

const run = spawnSync('npm test', { shell: true, encoding: 'utf8' });
if (run.status !== 0) {
  console.error(`Testy nie przechodzą, popraw:\n${run.stdout.slice(-2000)}`);
  process.exit(2);
}
```

## Gdy skończył subagent

```json title=".claude/settings.json"
{
  "hooks": {
    "SubagentStop": [
      {
        "matcher": "code-reviewer",
        "hooks": [
          {
            "type": "command",
            "command": "echo \"$(date) review gotowe\" >> \"$CLAUDE_PROJECT_DIR/.claude/reviews.log\""
          }
        ]
      }
    ]
  }
}
```

| Zdarzenie | Kto skończył |
| --- | --- |
| Stop | Główny Claude |
| SubagentStop | Pomocnik |
| StopFailure | Odpowiedź przerwał błąd API |

## Nie wysłać klucza przez przypadek

Skrypt widzi prośbę przed modelem i może ją zatrzymać.

```json title=".claude/settings.json"
{
  "hooks": {
    "UserPromptSubmit": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "node",
            "args": ["${CLAUDE_PROJECT_DIR}/.claude/hooks/no-secrets.mjs"]
          }
        ]
      }
    ]
  }
}
```

```javascript title=".claude/hooks/no-secrets.mjs"
import { readFileSync } from 'node:fs';

const { prompt = '' } = JSON.parse(readFileSync(0, 'utf8'));
const secrets = [
  /sk-[\w-]{20,}/, // klucze Anthropic i OpenAI
  /gh[pousr]_\w{36,}/, // tokeny GitHub
  /AKIA[0-9A-Z]{16}/, // klucze AWS
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
];

if (secrets.some((pattern) => pattern.test(prompt))) {
  console.log(JSON.stringify({
    decision: 'block',
    reason: 'W prośbie jest coś podobnego do klucza. Usuń go i wyślij ponownie.',
    hookSpecificOutput: { hookEventName: 'UserPromptSubmit', suppressOriginalPrompt: true },
  }));
}
```

`suppressOriginalPrompt` nie pozwala pokazać samego klucza w komunikacie o blokadzie.

## Dodanie kontekstu do każdej prośby

```json title=".claude/settings.json"
{
  "hooks": {
    "UserPromptSubmit": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "echo \"Bieżąca gałąź: $(git branch --show-current)\""
          }
        ]
      }
    ]
  }
}
```

Dodawaj tylko to, co się zmienia. Stałe zasady należą do [CLAUDE.md](../claude-md/).

> Dziennik próśb może zawierać dane osobowe. Jeśli go prowadzisz, dodaj plik do `.gitignore` i uprzedź zespół.
