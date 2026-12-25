---
title: 'Uprawnienia i bezpieczeństwo'
card: 'Co Claude robi sam, o co pyta i czego nie zrobi nigdy.'
now:
  - 'Kolejność sprawdzania: `deny`, potem `ask`, potem `allow`. Zakaz zawsze wygrywa.'
  - 'Zapisy `Bash(npm run *)` i `Bash(npm run:*)` znaczą to samo. Gwiazdka działa w dowolnym miejscu reguły.'
  - 'Ścieżki blokuj przez `Read(...)` i `Edit(...)`. Reguła `Write(ścieżka)` nie działa.'
  - 'Zakaz dla Bash to nie mur: ten sam program można wywołać inaczej. Prawdziwą granicę daje kontener albo maszyna wirtualna.'
changes:
  - was: 'W regułach Bash gwiazdka może stać tylko jako `:*` na końcu'
    now: '`*` można stawiać na początku, w środku i na końcu: `Bash(git log *)`, `Bash(* --version)`'
    how: 'Stare reguły z `:*` na końcu działają. Nowe pisz ze spacją i gwiazdką'
  - was: 'Pliki chroniono zapisem `Write(**/.env*)`'
    now: 'Dla ścieżek sprawdzane są tylko `Edit(ścieżka)` i `Read(ścieżka)`'
    how: 'Zamień `Write(ścieżka)` na `Edit(ścieżka)`, inaczej zakaz nie działa'
  - was: 'Domyślny jest tryb `default` z pytaniami'
    now: 'Sesja interaktywna zaczyna się w `auto`, gdzie działania sprawdza klasyfikator'
    how: 'Pytania przywróci `"defaultMode": "default"` w `~/.claude/settings.json`'
  - was: '`--dangerously-skip-permissions` pomija reguły `ask`'
    now: 'Jawne reguły `ask` pytają nawet w tym trybie, `deny` też działa'
    how: 'Niebezpieczne polecenia trzymaj w `deny`, a tej flagi używaj tylko w kontenerze'
  - was: 'Po zmianie uprawnień uruchom Claude Code ponownie'
    now: 'Zmiany przez `/permissions` działają od następnego wywołania narzędzia'
    how: 'Dodawaj reguły przez `/permissions`, nie przerywając pracy'
---

## Trzy rodzaje reguł

- `allow`: wykonać bez pytania;
- `ask`: zawsze zapytać;
- `deny`: nie wykonywać.

Wąskie pozwolenie nie przebija szerokiego zakazu. Jeśli zabroniono `Bash(aws *)`, to `Bash(aws s3 ls)` też nie przejdzie.

## Gotowa konfiguracja

Zamyka sekrety, pyta przed publikacją i nie przeszkadza w pisaniu kodu.

```json title=".claude/settings.json"
{
  "permissions": {
    "allow": [
      "Bash(npm run *)",
      "Bash(npm test *)",
      "Bash(git add *)",
      "Bash(git commit *)"
    ],
    "ask": [
      "Bash(git push *)",
      "Bash(npm install *)",
      "Bash(rm *)"
    ],
    "deny": [
      "Bash(sudo *)",
      "Bash(git reset --hard *)",
      "Read(.env)",
      "Read(.env.*)",
      "Read(**/secrets/**)",
      "Edit(.env)",
      "Edit(.env.*)",
      "Read(~/.ssh/**)"
    ]
  }
}
```

Poleceń czytających, jak `ls`, `cat`, `grep` i `git status`, nie trzeba dodawać: w folderze roboczym i tak są dozwolone.

## Dodatek dla Pythona

```json title=".claude/settings.json"
{
  "permissions": {
    "allow": ["Bash(uv run pytest *)", "Bash(uv run ruff *)", "Bash(uv run mypy *)"],
    "ask": ["Bash(uv add *)", "Bash(uv remove *)"]
  }
}
```

Nie zezwalaj na całe `Bash(python *)`: przez `python -c` można wykonać cokolwiek.

## Jak gwiazdka dopasowuje polecenia

| Reguła | Pasuje | Nie pasuje |
| --- | --- | --- |
| `Bash(npm run build)` | `npm run build` | `npm run build --watch` |
| `Bash(npm run *)` | `npm run test --watch` | `npm install` |
| `Bash(ls *)` | `ls`, `ls -la` | `lsof` |
| `Bash(ls*)` | `ls -la`, `lsof` | |

Polecenie złożone Claude Code dzieli na części. Dla `npm test && git push` sprawdzane są obie połowy i reguła `ask` na `git push` zadziała.

## Ścieżki w Read i Edit

| Zapis | Od czego się liczy |
| --- | --- |
| `//etc/hosts` | Od katalogu głównego dysku |
| `~/.ssh/**` | Od folderu domowego |
| `/src/**` | Od folderu projektu, jeśli reguła leży w projekcie |
| `src/**` | Od bieżącego folderu |

Na Windows dysk `C:` zapisuje się jako `//c/`. Na przykład `Read(//c/**/.env)` obejmie wszystkie pliki `.env` na dysku.

## Tryby

| Tryb | Kiedy włączać |
| --- | --- |
| `default` | Cudzy kod, ważne dane, nauka |
| `acceptEdits` | Czytasz diff i chcesz rzadziej klikać „tak” |
| `plan` | Najpierw uzgodnić rozwiązanie |
| `auto` | Długa praca o jasnym kierunku |
| `dontAsk` | CI: wszystko, co wymagałoby pytania, jest odrzucane |
| `bypassPermissions` | Tylko kontener albo maszyna wirtualna |

```json title="~/.claude/settings.json"
{
  "permissions": {
    "defaultMode": "default"
  }
}
```

## Gdzie leżą ustawienia

Listy `allow`, `ask` i `deny` ze wszystkich poziomów się sumują, a zakaz z dowolnego poziomu wygrywa. Pojedyncze wartości, jak `model`, biorą się z najwyższego poziomu, na którym je ustawiono:

1. zarządzane ustawienia organizacji;
2. flagi wiersza poleceń;
3. `.claude/settings.local.json`: osobiste dla projektu, poza Git;
4. `.claude/settings.json`: wspólne dla zespołu, w Git;
5. `~/.claude/settings.json`: twoje dla wszystkich projektów.

## Sandbox

Uprawnienia decydują, czy polecenie można uruchomić. Sandbox ogranicza polecenie już uruchomione: zapisywać wolno tylko w folderze projektu, a sieć otwiera się według listy. Włącza się go poleceniem `/sandbox` na macOS, Linuksie i w WSL2.

> Jeśli zakaz nie zadziałał, wpisz `/doctor`: znajdzie błąd w zapisie reguły. Do sprawdzeń bardziej złożonych niż wzorzec nadaje się [hook PreToolUse](../hooks-tools/).
