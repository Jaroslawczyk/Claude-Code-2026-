---
title: 'Import przez @ i folder .claude/rules'
card: 'Jak rozłożyć zasady na pliki i ładować tylko potrzebne.'
now:
  - 'Import `@plik` pomaga zachować porządek, ale nie oszczędza kontekstu: plik ładuje się od razu.'
  - 'Oszczędzają reguły z polem `paths`: pojawiają się, gdy Claude dotyka pasującego pliku.'
  - 'Osobiste reguły dla wszystkich projektów leżą w `~/.claude/rules/`.'
changes:
  - was: 'Ścieżka w `@` liczy się od katalogu głównego projektu, `../` jest zabronione'
    now: 'Ścieżka liczy się od pliku, w którym zapisano import. Można wyjść wyżej i odwołać się do `~/`'
    how: 'Sprawdź importy w `.claude/CLAUDE.md`: dla folderu `docs` w katalogu głównym potrzebne jest `@../docs/spec.md`'
  - was: 'Wzorzec `*.md` w `paths` łapie pliki tylko w katalogu głównym'
    now: '`*.md` łapie pliki na dowolnej głębokości. Sam katalog główny to `/*.md`'
    how: 'Dodaj ukośnik na początku tam, gdzie chodziło o katalog główny'
  - was: '`paths` zapisuje się w jednym wierszu'
    now: 'Dokumentacja poleca listę YAML, wiersz z przecinkami też działa'
    how: 'Zapisz każdy wzorzec w osobnym wierszu, w cudzysłowie'
---

## Import: dołączenie gotowego dokumentu

```markdown title="CLAUDE.md"
# Ewidencja wydatków

Przegląd projektu: @README.md
Schemat bazy: @docs/database-schema.md

## Zasady
- Kwoty zaokrąglaj dopiero przy wyświetlaniu
```

- Ścieżka liczy się od pliku, w którym stoi `@`.
- Importowany plik może dołączać kolejne, do czterech poziomów.
- W odwrotnych apostrofach import nie działa. Tak można wspomnieć o `@README.md` i go nie ładować.
- Na Windows pisz zwykłe ukośniki.
- Plik spoza projektu Claude dołączy dopiero po twojej zgodzie.

Dołączaj to, co jest potrzebne w każdej sesji. Specyfikacja API na tysiąc wierszy do tego nie należy.

## Reguły według ścieżek

```text title="Struktura projektu"
.claude/
├── CLAUDE.md
└── rules/
    ├── security.md
    ├── api.md
    └── tests.md
```

```markdown title=".claude/rules/api.md"
---
paths:
  - "src/api/**/*.ts"
---

# Zasady API
- Sprawdzaj dane wejściowe przed sięgnięciem do bazy
- Błędy zwracaj w formacie `{ code, message }`
- Dla każdego handlera pisz test na błędne dane
```

Reguła bez `paths` ładuje się na starcie, jak zwykły `CLAUDE.md`. Z `paths` pojawi się, gdy Claude przeczyta albo zmieni pasujący plik.

## Wzorce

| Wzorzec | Co łapie |
| --- | --- |
| `**/*.ts` | Wszystkie pliki TypeScript |
| `src/**/*.{ts,tsx}` | TypeScript i TSX wewnątrz `src` |
| `*.md` | Markdown na dowolnej głębokości |
| `/*.md` | Markdown tylko w katalogu głównym |

```markdown title=".claude/rules/tests.md"
---
paths:
  - "**/*.test.ts"
  - "**/*.spec.ts"
---

# Testy
- Jeden test sprawdza jedno zachowanie
- Kolejność: przygotowanie, działanie, sprawdzenie
- Mockuj tylko sieć i czas
```

## Co wybrać

| Zadanie | Rozwiązanie |
| --- | --- |
| Potrzebne zawsze | `CLAUDE.md` |
| Potrzebne dla części plików | `.claude/rules/` z `paths` |
| Dokument już istnieje | Import `@` |
| Instrukcja krok po kroku do rzadkiego zadania | [Skill](../skills/) |

> Jeśli reguła „nie działa”, najpierw sprawdź `/context all`. Jeśli pliku nie ma na liście, problemem jest ścieżka, a nie sformułowanie.
