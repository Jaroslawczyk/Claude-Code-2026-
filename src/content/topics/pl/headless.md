---
title: 'Uruchamianie ze skryptów: claude -p'
card: 'Claude bez interfejsu: do potoków, CI i nocnych zadań.'
now:
  - '`claude -p "prośba"` wypisuje odpowiedź i kończy pracę.'
  - 'Do skryptów zalecany jest `--bare`: bez hooków, skilli, MCP i `CLAUDE.md`, za to szybko i przewidywalnie.'
  - 'Odpowiedź według schematu daje `--output-format json` razem z `--json-schema`.'
  - 'Górny limit wydatków ustawia `--max-budget-usd`.'
changes:
  - was: '`--allowedTools "Read,Grep"` zabrania pozostałych narzędzi'
    now: 'Flaga tylko zezwala bez pytania. Zestaw narzędzi ogranicza `--tools`'
    how: 'Do analizy bez zmian: `--tools "Read,Grep,Glob"`'
  - was: 'W automatyzacji ustawia się `--dangerously-skip-permissions`'
    now: 'Jest tryb `dontAsk`: wszystko, na co nie zezwolono z góry, jest odrzucane'
    how: 'Zamień na `--permission-mode dontAsk` i wymień potrzebne rzeczy w `--allowedTools`'
  - was: 'Skrypt sam wyciąga dane z tekstu odpowiedzi'
    now: 'Schemat gwarantuje pola w `structured_output`'
    how: 'Opisz JSON Schema i czytaj `structured_output`'
---

## Pytanie i odpowiedź

```bash title="Terminal"
claude -p "Przeczytaj README.md i streść w trzech zdaniach"
```

## Przez potok

```bash title="Terminal"
cat error.log | claude -p "Znajdź przyczynę błędu. Odpowiedz w dwóch akapitach"
npm test 2>&1 | claude -p "Które testy nie przeszły i dlaczego?"
git diff | claude -p "Znajdź błędy w tych zmianach"
```

W PowerShell zamiast `cat` działa `Get-Content error.log`.

## Tylko odczyt

```bash title="Terminal"
claude -p "Znajdź nieużywane eksporty w src" --tools "Read,Grep,Glob"
```

`--tools` całkiem usuwa pozostałe narzędzia: Claude po prostu nie ma czym edytować ani uruchamiać.

## Szybki tryb --bare

```bash title="Terminal"
export ANTHROPIC_API_KEY="twój klucz z platform.claude.com"
claude --bare -p "Opisz zależności z package.json" --tools "Read"
```

W tym trybie są tylko odczyt, edycja plików i Bash. Logowanie z subskrypcji nie jest używane, potrzebny jest klucz API.

## Odpowiedź dla programu

```bash title="Terminal"
claude -p "Oceń ryzyko zmian w ostatnim commicie" \
  --output-format json \
  --json-schema '{"type":"object","properties":{"risk":{"enum":["low","medium","high"]},"reason":{"type":"string"}},"required":["risk","reason"]}'
```

```json title="Odpowiedź (skrócona)"
{
  "type": "result",
  "subtype": "success",
  "session_id": "7c1e…",
  "total_cost_usd": 0.021,
  "structured_output": {
    "risk": "medium",
    "reason": "Zmieniono obliczanie rabatu, brakuje testów wartości granicznych."
  }
}
```

## Wywołanie własnego polecenia

```bash title="Terminal"
claude -p "/prepare-pr feature/refund feat"
```

Nie łącz tego z `--bare`: skille projektu się w nim nie ładują.

## Nocne sprawdzenie w CI

```yaml title=".github/workflows/review.yml"
name: Sprawdzenie zależności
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
          claude --bare -p "Sprawdź package.json: które pakiety są porzucone albo się powielają?" \
            --tools "Read" --max-budget-usd 1 >> "$GITHUB_STEP_SUMMARY"
        env:
          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
```

## Przydatne flagi

| Flaga | Po co |
| --- | --- |
| `--model`, `--effort` | Model i głębokość rozumowania |
| `--output-format` | `text`, `json` albo `stream-json` |
| `--max-budget-usd` | Zatrzymać się na kwocie |
| `--permission-mode dontAsk` | Odrzucać wszystko, na co nie zezwolono |
| `--append-system-prompt` | Dodać własne instrukcje |
| `-c`, `-r <id>` | Kontynuować poprzednie uruchomienie |

Każde uruchomienie zaczyna od czystej kartki. Żeby zachować kontekst, kontynuuj sesję:

```bash title="Terminal"
claude -p "Teraz dodaj testy" --continue
```

> Bez `--bare` polecenie `claude -p` uruchamia hooki i serwery MCP projektu bez pytania o zaufanie. Nie wykonuj go w cudzym repozytorium, dopóki nie obejrzysz folderu `.claude`.
