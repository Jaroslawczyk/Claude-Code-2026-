---
title: 'Skill czy subagent'
card: 'Nauczyć Claude czy zlecić pomocnikowi: jak wybrać i jak połączyć.'
now:
  - 'Skill dodaje wiedzę do bieżącej rozmowy. Subagent wykonuje pracę w osobnej.'
  - 'Skill z `context: fork` sam uruchamia się w subagencie.'
  - 'Pole `skills` agenta ładuje skille od razu, bez niego agent znajduje je po opisie.'
changes:
  - was: 'Subagent nie widzi skilli, dopóki nie wymieni się ich w polu `skills`'
    now: 'Sam znajduje i wywołuje skille projektu, użytkownika i wtyczek'
    how: 'Zostaw w `skills` tylko to, co potrzebne w każdym uruchomieniu. Resztę otworzy sam'
  - was: 'Żeby skill działał osobno, potrzebny jest też plik agenta'
    now: 'Wystarczy wiersz `context: fork` w samym skillu'
    how: 'Dodaj `context: fork`, a rodzaj pomocnika podaj w polu `agent`'
  - was: 'Skille i subagenty to cały zestaw rozszerzeń'
    now: 'Są jeszcze scenariusze (workflows) dla dziesiątek agentów i zespoły agentów'
    how: 'Do pracy na całym repozytorium otwórz sekcję Workflows w dokumentacji, postęp widać w `/workflows`'
---

## Szybki wybór

Zadaj sobie jedno pytanie: Claude nie wie, **jak** to zrobić, czy praca **zaśmieci** rozmowę?

| Sytuacja | Wybór |
| --- | --- |
| Pisać kod według standardów zespołu | Skill |
| Znaleźć wszystkie miejsca użycia klasy `User` | Subagent |
| Tworzyć strony według przewodnika wizualnego | Skill |
| Przeczytać dokumentację biblioteki i dać streszczenie | Subagent |
| Wydawać wersję według listy kontrolnej | Skill |
| Niezależnie sprawdzić gotowe rozwiązanie | Subagent |

Jak w kuchni: skill to przepis, według którego gotujesz ty. Subagent to pomocnik, który poszedł z zadaniem i wrócił z gotowym sosem.

## Wszystkie rozszerzenia obok siebie

| Co | Kiedy się ładuje | Do czego |
| --- | --- | --- |
| `CLAUDE.md` | Zawsze | Zasady potrzebne w każdej sesji |
| Skill | W razie potrzeby | Instrukcje i wiedza |
| Subagent | Przy wywołaniu, osobno | Rozpoznanie, sprawdzanie, praca równoległa |
| Hook | Przy zdarzeniu | To, co musi się wykonać |
| MCP | Nazwy od razu, opisy na żądanie | Dostęp do systemów zewnętrznych |
| Wtyczka | Po instalacji | Przekazać to wszystko innym |

## Razem: agent z wiedzą

```markdown title=".claude/agents/migration-planner.md"
---
name: migration-planner
description: Planuje zmiany schematu bazy. Używaj przed każdą migracją.
tools: Read, Grep, Glob
skills:
  - migration-rules
---

Zbadaj obecny schemat i kod, który z niego korzysta.
Ułóż plan migracji według zasad ze skilla migration-rules.
Osobno opisz, jak się wycofać.
```

## Razem: skill, który działa osobno

```markdown title=".claude/skills/audit-deps/SKILL.md"
---
description: Sprawdza zależności pod kątem przestarzałych i porzuconych pakietów
context: fork
agent: Explore
---

Przeczytaj pliki zależności projektu.
Zwróć tabelę: pakiet, wersja, gdzie jest używany, czym zastąpić.
Nie więcej niż dziesięć wierszy, zacznij od najważniejszego.
```

Taki skill wywołuje się jednym poleceniem, a do rozmowy trafia tylko tabela.

> Zaczynaj od prostego. Najpierw wiersz w `CLAUDE.md`, potem skill, potem agent. Jeśli zadanie rozwiązuje wiersz, agent nie jest potrzebny.
