---
title: 'Skille: wiedza na żądanie'
card: 'Instrukcje, które Claude otwiera sam, gdy są potrzebne.'
now:
  - 'W kontekście stale leżą tylko opisy skilli. Treść ładuje się przy użyciu.'
  - 'Pole `name` jest opcjonalne: nazwa pochodzi z folderu. Najważniejsze pole to `description`.'
  - 'Oficjalny katalog wtyczek `claude-plugins-official` jest podłączony od razu.'
  - '`/skill-doctor` pokazuje, ile miejsca zajmują skille i jak często są potrzebne.'
changes:
  - was: 'Najpierw `/plugin marketplace add anthropics/claude-code`'
    now: 'Katalog `claude-code-plugins` jest przestarzały, zastąpił go `claude-plugins-official`'
    how: 'Instaluj od razu: `/plugin install frontend-design@claude-plugins-official`'
  - was: '`skill-creator` instaluje się razem z zestawem `example-skills`'
    now: 'Jest osobną wtyczką w oficjalnym katalogu'
    how: 'Wykonaj `/plugin install skill-creator@claude-plugins-official`'
  - was: 'Opis jest ograniczony do 1024 znaków'
    now: 'Na liście skilli opis razem z `when_to_use` jest ucinany po 1536 znakach'
    how: 'Najważniejsze zastosowanie umieść w pierwszym zdaniu'
  - was: 'Skill z `allowed-tools` nie może wywołać innych narzędzi'
    now: 'Pole daje pozwolenia, ale nie odbiera pozostałych'
    how: 'Dla skilla tylko do odczytu podaj `disallowed-tools: Edit Write Bash`'
---

## Jak to działa

Wyobraź sobie półkę z instrukcjami. Claude widzi grzbiety, a otwiera tylko potrzebną.

1. Na starcie ładują się nazwa i opis.
2. Opis pasuje do zadania, więc ładuje się cały `SKILL.md`.
3. Dodatkowe pliki są czytane, jeśli instrukcja się do nich odwołuje.

Dlatego rzadka instrukcja na trzysta wierszy nie przeszkadza w innych sesjach. W `CLAUDE.md` zajmowałaby miejsce zawsze.

## Własny skill

```text title="Struktura folderu"
.claude/skills/api-endpoint/
├── SKILL.md
├── references/
│   └── error-codes.md
└── scripts/
    └── check-openapi.sh
```

```markdown title=".claude/skills/api-endpoint/SKILL.md"
---
description: Tworzy i zmienia handlery API. Używaj, gdy ktoś prosi o dodanie endpointu, trasy albo zmianę formatu odpowiedzi.
---

# Nowy handler API

1. Opisz schemat wejścia i wyjścia w `src/schemas/`.
2. Utwórz handler obok podobnych.
3. Kody błędów weź z [tabeli](references/error-codes.md).
4. Napisz testy: sukces, błędne dane, brak uprawnień.
5. Uruchom `${CLAUDE_SKILL_DIR}/scripts/check-openapi.sh`.
```

Osobiste skille umieszczaj w `~/.claude/skills/`, zespołowe w `.claude/skills/` i dodawaj do commita.

## Opis decyduje o wszystkim

| Źle | Dobrze |
| --- | --- |
| Poprawia wygląd | Zasady interfejsu sklepu. Używaj przy tworzeniu stron, formularzy i kart produktu |
| Praca z bazą | Tworzy migracje PostgreSQL. Używaj, gdy zmienia się schemat tabel |

Pisz słowami, którymi sam prosisz o to na czacie.

## Gotowe skille z wtyczek

Wtyczka to paczka: mogą w niej być skille, agenci, hooki i serwery MCP.

```text title="W Claude Code"
/plugin install frontend-design@claude-plugins-official
/plugin install skill-creator@claude-plugins-official
/reload-plugins
```

`frontend-design` daje Claude wskazówki dotyczące wyglądu i strony mniej przypominają szablon. Łatwo to sprawdzić: podaj tę samą prośbę z wtyczką i bez niej.

`skill-creator` pomaga napisać własny skill i sprawdzić, czy się uruchamia:

```text title="Prośba do Claude"
Użyj skill-creator. Utwórz w projekcie skill release-notes:
zbiera listę zmian między dwoma tagami Git dla użytkowników.
```

## Jeśli skill się nie uruchamia

| Sprawdzenie | Co zrobić |
| --- | --- |
| Czy jest w `/skills` | Nie: sprawdź nazwę pliku `SKILL.md` i folder |
| Czy nagłówek jest poprawny | Między `---`, wcięcia spacjami |
| Czy opis jest jasny | Dodaj słowa „używaj, gdy…” |
| Potrzebny natychmiast | Wywołaj sam: `/api-endpoint` |

> Cudza wtyczka może uruchamiać hooki i polecenia w twoim imieniu. Przed instalacją zobacz, co jest w środku i kto jest autorem.
