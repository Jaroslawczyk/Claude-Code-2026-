---
title: 'MCP: narzędzia zewnętrzne'
card: 'Podłączamy dokumentację, bazę danych i GitHub do Claude Code.'
now:
  - 'Dla serwerów zdalnych używaj `--transport http`. SSE jest przestarzały.'
  - 'Opisy narzędzi ładują się na żądanie, więc serwer prawie nie zajmuje kontekstu.'
  - 'Wspólne serwery zespołu leżą w `.mcp.json` w katalogu głównym projektu.'
  - 'Jeśli usługa ma dobry program konsolowy, jak `gh`, MCP może nie być potrzebny.'
changes:
  - was: 'Serwery MCP wyraźnie zużywają kontekst od samego startu'
    now: 'Na starcie ładują się tylko nazwy narzędzi, opisu Claude szuka sam'
    how: 'Niczego nie trzeba robić. Zbędne serwery i tak wyłączaj w `/mcp`'
  - was: 'Context7 instaluje się przez `npx` z kluczem w wierszu poleceń'
    now: 'Jest serwer zdalny i kreator `npx ctx7 setup`'
    how: 'Podłącz `https://mcp.context7.com/mcp`, a klucz przekaż w nagłówku'
  - was: 'Serwery zdalne podłączano przez SSE'
    now: 'Zalecany jest HTTP. Na SSE Claude Code przejdzie sam, jeśli serwer nie obsługuje HTTP'
    how: 'Zamień `--transport sse` na `--transport http`'
---

## Co to jest

MCP to wspólny protokół, przez który model łączy się z systemami zewnętrznymi. Jak USB-C: jedno złącze, różne urządzenia. Claude Code jest tu klientem, a każdy serwer tłumaczy jego żądania na język swojej usługi.

| Serwer | Gdzie działa | Kiedy wybrać |
| --- | --- | --- |
| Zdalny, HTTP | U dostawcy | Prawie zawsze: nie trzeba aktualizować |
| Lokalny, stdio | Na twoim komputerze | Dostęp do lokalnej bazy albo plików |

## Podłączenie Context7

Daje świeżą dokumentację bibliotek. Przydaje się, gdy biblioteka jest nowsza niż wiedza modelu.

```bash title="Terminal"
claude mcp add --transport http context7 https://mcp.context7.com/mcp --header "Authorization: Bearer TWOJ_KLUCZ"
claude mcp list
```

Klucz jest darmowy, dostaniesz go na context7.com/dashboard. Bez klucza też działa, ale limit jest niższy.

```text title="W Claude Code"
/mcp
Skonfiguruj proxy w Next.js 16 do sprawdzania sesji. use context7
```

## Wspólny serwer dla zespołu

```json title=".mcp.json"
{
  "mcpServers": {
    "context7": {
      "type": "http",
      "url": "https://mcp.context7.com/mcp",
      "headers": {
        "Authorization": "Bearer ${CONTEXT7_API_KEY}"
      }
    }
  }
}
```

Plik leży w Git, a klucz każdy ustawia u siebie w zmiennej środowiskowej. Bez pola `type` wpis z `url` nie zadziała.

| Zakres | Gdzie jest zapisany | Kto go widzi |
| --- | --- | --- |
| `local` | `~/.claude.json` | Ty, w tym projekcie. Tak jest domyślnie |
| `project` | `.mcp.json` | Cały zespół |
| `user` | `~/.claude.json` | Ty, we wszystkich projektach |

## Lokalna baza danych

```bash title="Terminal"
claude mcp add --env DB_URL=postgresql://readonly@localhost:5432/shop --transport stdio shopdb -- npx -y <PAKIET_SERWERA>
```

Wszystko po `--` dotyczy programu serwera. Daj mu użytkownika z prawem tylko do odczytu: błąd w SQL nie powinien kosztować tabeli.

## Mniej pytań

```json title=".claude/settings.json"
{
  "permissions": {
    "allow": ["mcp__context7__*", "mcp__github__get_*"],
    "ask": ["mcp__github__create_*"]
  }
}
```

## Nie łączy się

| Co widzisz | Co zrobić |
| --- | --- |
| `failed` w `/mcp` | Otwórz serwer na liście i przeczytaj błąd |
| Nie znaleziono `npx` | Zainstaluj Node.js albo wybierz wariant zdalny |
| Wymagane logowanie | Wybierz serwer w `/mcp` i przejdź autoryzację |
| Nic nie pomaga | `claude mcp remove nazwa` i dodaj ponownie |

> Serwer MCP dostaje twoje dane i zwraca tekst, któremu model może uwierzyć. Podłączaj tylko te, których autorowi ufasz.
