---
title: 'SessionStart i zmienne środowiskowe'
card: 'Przygotowanie środowiska na starcie sesji i przekazywanie zmiennych.'
now:
  - 'Filtry SessionStart: `startup`, `resume`, `clear`, `compact`, `fork`.'
  - 'Wszystko, co hook wypisze, trafi do kontekstu Claude.'
  - 'Zmienne zapisuje się wierszem `export NAZWA=wartość` w pliku z `CLAUDE_ENV_FILE`.'
changes:
  - was: 'SessionStart nie obsługuje `matcher`'
    now: 'Można wybrać, o który start chodzi'
    how: 'Ustaw `"matcher": "startup"`, żeby nie instalować zależności ponownie po `/clear`'
  - was: 'Do `CLAUDE_ENV_FILE` zapisuje się `KEY=VALUE`'
    now: 'Potrzebne jest polecenie `export KEY=VALUE`'
    how: 'Dopisz `export` i dodawaj wiersze przez `>>`, żeby nie skasować cudzych'
  - was: '`CLAUDE_ENV_FILE` jest dostępny tylko w SessionStart'
    now: 'Także w Setup, CwdChanged i FileChanged'
    how: 'Zmienne zależne od folderu aktualizuj w CwdChanged'
---

## Zależności instalują się same

Trzy osobne hooki `npm install`, `docker compose up` i `npm run migrate` wystartują jednocześnie, a migracja ruszy przed bazą. Dlatego kroki, które mają kolejność, trzymaj w jednym skrypcie.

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
  console.log('Zależności są już zainstalowane.');
} else {
  execSync('npm ci', { stdio: 'ignore' });
  console.log('Zależności zainstalowane.');
}
```

`stdio: 'ignore'` nie jest tu przypadkiem. Inaczej setki wierszy z npm trafiłyby do kontekstu.

## Powiedzieć Claude, co się dzieje

```json title=".claude/settings.json"
{
  "hooks": {
    "SessionStart": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "echo 'Ostatnie commity:' && git log --oneline -5"
          }
        ]
      }
    ]
  }
}
```

Claude zacznie sesję, wiedząc już, nad czym trwała praca.

## Dwie główne zmienne

| Zmienna | Co zawiera | Gdzie jest dostępna |
| --- | --- | --- |
| `CLAUDE_PROJECT_DIR` | Folder, w którym zaczęła się sesja | We wszystkich hookach |
| `CLAUDE_ENV_FILE` | Plik na zmienne sesji | SessionStart, Setup, CwdChanged, FileChanged |

```bash title=".claude/hooks/env.sh"
#!/bin/bash
if [ -n "$CLAUDE_ENV_FILE" ]; then
  echo 'export NODE_ENV=development' >> "$CLAUDE_ENV_FILE"
  echo 'export PATH="$PATH:./node_modules/.bin"' >> "$CLAUDE_ENV_FILE"
fi
```

Sprawdź od razu w polu wpisywania:

```text title="Pole wpisywania Claude Code"
! echo $NODE_ENV
```

Hook uruchamiany przez PowerShell nie dostaje zmiennej `CLAUDE_ENV_FILE`. Na Windows zainstaluj Git for Windows.

## O czym pamiętać

- Sesja się zacznie, nawet jeśli hook padł. Ważny błąd wypisz jawnie.
- Każda sekunda hooka to twoje czekanie na starcie.
- Dla sesji w chmurze jest osobne ustawienie: [setup script](../cloud/) wykonuje się raz i trafia do pamięci podręcznej.
