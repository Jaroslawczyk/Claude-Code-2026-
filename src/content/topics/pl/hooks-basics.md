---
title: 'Hooki: podstawy'
card: 'Automatyka na zdarzenia: działa zawsze, niezależnie od decyzji modelu.'
now:
  - 'Zdarzeń jest teraz 35. W praktyce wystarcza pięć: SessionStart, PreToolUse, PostToolUse, UserPromptSubmit, Stop.'
  - 'Pasujące hooki jednego zdarzenia uruchamiają się równolegle.'
  - 'Hook to nie tylko polecenie: także żądanie HTTP, wywołanie MCP, zapytanie do modelu i agent.'
  - 'Domyślnie polecenie ma 600 sekund. Zmienia to pole `timeout`.'
changes:
  - was: 'Hooki konfiguruje się w menu `/hooks`'
    now: '`/hooks` tylko pokazuje, co skonfigurowano'
    how: 'Poproś Claude: `/update-config uruchamiaj prettier po zmianach`, albo edytuj `settings.json`'
  - was: 'Jest 10 zdarzeń'
    now: 'Jest ich 35: doszły na przykład SubagentStart, PostToolUseFailure, FileChanged, PreModelSwitch'
    how: 'Pełną listę otwórz w `/hooks`, pozycja All events'
  - was: 'Polecenia w tablicy `hooks` wykonują się po kolei'
    now: 'Startują jednocześnie'
    how: 'Jeśli kolejność jest ważna, zbierz kroki w jednym skrypcie'
  - was: 'Po zmianie ustawień trzeba uruchomić program ponownie'
    now: 'Zmiany w plikach ustawień są zwykle wykrywane same'
    how: 'Sprawdź w `/hooks`, czy wpis się pojawił'
  - was: 'Limit czasu to 30 albo 60 sekund'
    now: '600 sekund, dla UserPromptSubmit 30, a dla SessionEnd tylko 1,5 na wszystkie hooki'
    how: 'Ustaw `timeout` jawnie dla długich i dla szybkich hooków'
---

## Prośba czy gwarancja

Napisz w `CLAUDE.md` „po zmianach uruchamiaj formater”, a Claude prawie zawsze to zrobi. Prawie. Hook uruchamia sam program, więc działa za każdym razem.

- `CLAUDE.md`: kontekst i ustalenia.
- Hook: to, co musi się wydarzyć.

## Budowa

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

| Pole | Znaczenie |
| --- | --- |
| `PostToolUse` | Zdarzenie: kiedy |
| `matcher` | Filtr: dla których narzędzi |
| `type` | Czym obsłużyć, zwykle `command` |
| `command` i `args` | Program i jego argumenty |
| `timeout` | Ile sekund czekać |

Z polem `args` program uruchamia się bezpośrednio, bez powłoki. Spacje w ścieżkach niczego nie psują, a jeden zapis działa na Windows, macOS i Linuksie.

## Pierwszy hook

Zacznij od dziennika. W ten sposób sprawdzisz cały łańcuch, zanim dodasz prawdziwą logikę.

```javascript title=".claude/hooks/log.mjs"
import { appendFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const event = JSON.parse(readFileSync(0, 'utf8'));
const file = event.tool_input?.file_path ?? 'bez pliku';
const line = `${new Date().toISOString()} ${event.tool_name} ${file}\n`;

appendFileSync(join(process.env.CLAUDE_PROJECT_DIR, '.claude', 'hooks.log'), line);
```

Skrypt dostaje opis zdarzenia w JSON przez standardowe wejście. Poproś Claude o utworzenie pliku i otwórz `.claude/hooks.log`.

## Sprawdzenie bez Claude

```bash title="Terminal"
export CLAUDE_PROJECT_DIR="$PWD"
echo '{"tool_name":"Edit","tool_input":{"file_path":"a.ts"}}' | node .claude/hooks/log.mjs
cat .claude/hooks.log
```

## Najbardziej przydatne zdarzenia

| Zdarzenie | Kiedy | Przykład |
| --- | --- | --- |
| SessionStart | Sesja się zaczęła albo została wznowiona | Zainstalować zależności |
| UserPromptSubmit | Wysłałeś prośbę | Nie przepuścić klucza API |
| PreToolUse | Przed działaniem | Zabronić niebezpiecznego polecenia |
| PostToolUse | Po działaniu | Sformatować plik |
| Stop | Claude skończył odpowiadać | Wysłać powiadomienie |
| SubagentStop | Skończył subagent | Zapisać wynik |
| PreCompact | Przed streszczeniem kontekstu | Zachować dziennik |

## Gdzie je trzymać

| Plik | Do czego |
| --- | --- |
| `.claude/settings.json` | Wspólne hooki zespołu, w Git |
| `.claude/settings.local.json` | Twoje dźwięki i powiadomienia |
| `~/.claude/settings.json` | Twoje hooki we wszystkich projektach |

## Nie działa

1. Otwórz `/hooks` i zobacz, czy wpis jest widoczny.
2. Naciśnij `Ctrl+O`: tam jest treść błędu.
3. Uruchom skrypt ręcznie, jak w przykładzie powyżej.
4. Dla skryptu powłoki na macOS i Linuksie sprawdź uprawnienia: `chmod +x`.

> Hook działa z twoimi uprawnieniami i bez pytań. Przeczytaj hooki w cudzym repozytorium, zanim zaufasz folderowi. Wszystko naraz wyłącza `"disableAllHooks": true`.
