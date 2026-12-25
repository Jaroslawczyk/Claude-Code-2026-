---
title: 'Claude Code, Cursor i Codex CLI'
card: 'Czym różnią się trzy narzędzia i jak zdecydować, od którego zacząć.'
now:
  - 'Claude Code działa tylko z modelami Claude: Opus, Sonnet, Haiku i Fable.'
  - 'Codex CLI działa z modelami OpenAI. Na co dzień OpenAI poleca GPT-6.2 Sol, a do trudnych zadań GPT-6.3 Astra.'
  - 'Wszystkie trzy potrafią samodzielnie zmieniać kilka plików. Różnice leżą teraz w wygodzie, modelach i planach.'
changes:
  - was: 'Cursor kupuje się osobno, plan Pro za $20'
    now: 'Strona z cenami Cursora prowadzi do planów Grok. Według prasy 30 listopada 2026 Cursor stał się aplikacją Grok Build'
    how: 'Przed zakupem otwórz grok.com/pricing: stare omówienia planów Cursora są nieaktualne'
  - was: 'W Codex CLI wybiera się GPT-5.2-Codex albo GPT-5.1-Codex-Max'
    now: 'Główne modele Codex to GPT-6.2 Sol i GPT-6.3 Astra. GPT-5.5 wyłączono dla logowania przez ChatGPT 14 października 2026'
    how: 'Zaktualizuj Codex CLI i wybierz model ponownie poleceniem `/model`'
  - was: 'Zasady dla różnych agentów trzeba powielać'
    now: 'Claude Code czyta `AGENTS.md`, jeśli w projekcie nie ma `CLAUDE.md`'
    how: 'Trzymaj jeden `AGENTS.md`, a przy przenosinach uruchom `/import codex`'
---

## Porównanie

| | Claude Code | Cursor / Grok Build | Codex CLI |
| --- | --- | --- | --- |
| Co to jest | Agent do terminala, IDE i chmury | Osobny edytor oparty na VS Code | Agent do terminala i IDE |
| Modele | Claude | Różni dostawcy | OpenAI |
| Mocna strona | Długie zadania, skille, hooki, subagenty | Podpowiedzi podczas pisania i podgląd diff | Domyślny sandbox, ekosystem ChatGPT |
| Płatność | Subskrypcja Claude albo API | Własna subskrypcja | Subskrypcja ChatGPT albo API |

## Co wybrać

**Claude Code** pasuje, jeśli oddajesz całe zadania: „zrealizuj issue, napisz testy, otwórz pull request”. Nie jest przywiązany do edytora, a jego zachowanie można głęboko dostosować.

**Edytor z AI** jest wygodniejszy, gdy rozwiązanie masz już w głowie i piszesz sam, a narzędzie uzupełnia linie. Drobne poprawki i zmiany nazw też są tam szybsze.

**Codex CLI** ma sens, jeśli masz już subskrypcję ChatGPT.

## Można je łączyć

Claude Code uruchomisz we wbudowanym terminalu dowolnego edytora. Duże zadanie oddaj agentowi, a drobiazgi popraw ręcznie z autouzupełnianiem.

```bash title="Terminal w edytorze"
claude "Wyjaśnij strukturę tego projektu"
claude "Zrealizuj issue 42, napisz testy i otwórz pull request"
```

## Bezpieczeństwo

W styczniu Claude Code domyślnie pytał o zgodę na każde działanie. Teraz sesja interaktywna startuje w trybie `auto`, w którym działania sprawdza osobny model. Codex CLI domyślnie uruchamia polecenia w sandboxie. W Claude Code sandbox włącza się poleceniem `/sandbox`, działa on na macOS, Linuksie i w WSL2.

> Dwie subskrypcje naraz rzadko są potrzebne. Popracuj miesiąc z jednym narzędziem i zapisuj, czego brakuje. Lista podpowie, czy potrzebne jest drugie.
