---
title: 'Subagenty'
card: 'Pomocnicy z osobnym kontekstem: dużo czytają, krótko odpowiadają.'
now:
  - 'Subagent pracuje we własnym oknie kontekstu i zwraca tylko wynik.'
  - 'Domyślnie działa w tle, a ty pracujesz dalej.'
  - 'Wbudowane Explore i Plan biorą model głównej rozmowy, a nie Haiku i Sonnet.'
  - 'Subagent może uruchamiać własne subagenty, do trzech poziomów w głąb.'
changes:
  - was: 'Agentów tworzy się w menu `/agents`'
    now: 'Menu usunięto po wersji 2.1.197. Polecenie tylko przypomina, że o agenta można poprosić'
    how: 'Napisz „utwórz subagenta do…” albo dodaj plik do `.claude/agents/`'
  - was: 'Subagenta wywołuje narzędzie `Task`'
    now: 'Narzędzie nazywa się `Agent`, stara nazwa została jako synonim'
    how: 'W nowych regułach pisz `Agent(nazwa)`'
  - was: 'Explore zawsze działa na Haiku'
    now: 'Explore dziedziczy model rozmowy'
    how: 'Potrzebujesz taniego rozpoznania? Utwórz własnego agenta `Explore` z `model: haiku`'
  - was: 'Hooki `PreToolUse` i `PostToolUse` nie działają wewnątrz subagenta'
    now: 'Działają tak samo jak w głównej rozmowie'
    how: 'Usuń obejścia przez `SubagentStop`. Takie wywołanie rozpoznasz po polu `agent_id`'
---

## Po co są potrzebne

Szukanie w dużym projekcie czyta dziesiątki plików. Jeśli robić to w głównej rozmowie, kontekst wypełni się cudzym kodem. Subagent przeczyta wszystko u siebie i zwróci akapit z wnioskiem.

Trzy powody, by oddać pracę:

- **czysty kontekst**: szkice i ślepe uliczki zostają u pomocnika;
- **równoległość**: trzy niezależne pytania rozwiązują się jednocześnie;
- **rola**: własne instrukcje, narzędzia i model.

## Wbudowani agenci

| Agent | Co robi |
| --- | --- |
| Explore | Szuka i czyta kod, niczego nie zmienia |
| Plan | Obmyśla realizację w trybie planu |
| general-purpose | Bada i zmienia, zadania wieloetapowe |
| claude-code-guide | Odpowiada na pytania o sam Claude Code |

Claude wybiera ich sam. Można też poprosić wprost:

```text title="Prośba do Claude"
Zleć subagentowi Explore znalezienie wszystkich miejsc użycia Redis.
Zwróć listę plików i jednym zdaniem, po co jest tam potrzebny.
```

## Własny agent

```markdown title=".claude/agents/code-reviewer.md"
---
name: code-reviewer
description: Sprawdza zmiany pod kątem błędów i luk. Use proactively after code changes.
tools: Read, Grep, Glob, Bash
model: sonnet
---

Jesteś doświadczonym recenzentem. Zacznij od `git diff HEAD`.

Sprawdź:
- logikę i przypadki brzegowe;
- obsługę błędów;
- walidację danych wejściowych i wyciek sekretów;
- testy nowego zachowania.

Dla każdego znaleziska podaj plik, wiersz, zagrożenie i sposób naprawy.
Podziel na „zepsuje się” i „warto poprawić”. Jeśli problemów nie ma, tak powiedz.
```

U agenta pole `tools` naprawdę ogranicza: czego nie ma na liście, tego nie zrobi. Ale `Bash` na liście oznacza, że pliki i tak może zapisywać. Do ścisłego „tylko odczyt” zostaw `Read, Grep, Glob`.

## Główne pola

| Pole | Po co |
| --- | --- |
| `name`, `description` | Obowiązkowe. Na podstawie opisu Claude decyduje, kogo wezwać |
| `tools`, `disallowedTools` | Co wolno, a czego nie |
| `model`, `effort` | `haiku`, `sonnet`, `opus`, `fable` albo `inherit` |
| `skills` | Załadować skille od razu na starcie |
| `isolation: worktree` | Pracować w osobnej kopii repozytorium |
| `memory` | Pamiętać wnioski między sesjami |
| `maxTurns` | Zatrzymać się po zadanej liczbie tur |

Agenci projektu leżą w `.claude/agents/`, osobiści w `~/.claude/agents/`. Przy tej samej nazwie działa projektowy.

## Jak opisać, kiedy wzywać

- „Use proactively after code changes”: wzywać samodzielnie po zmianach.
- „Używaj, gdy testy nie przechodzą”: jasny warunek.
- „Pomaga z kodem”: zbyt ogólne, agent się nie uruchomi albo uruchomi nie tam, gdzie trzeba.

Jedna rola na jednego agenta. Pomocnik, który „pisze, testuje i recenzuje”, niczego nie robi dobrze.

## Praca równoległa

```text title="Prośba do Claude"
Uruchom trzy subagenty jednocześnie:
1. gdzie sprawdzane są uprawnienia użytkownika;
2. jak działają powiadomienia;
3. które testy obejmują płatności.
Zbierz odpowiedzi w jednej tabeli.
```

> Czytanie zrównoleglaj śmiało. Jeśli agenci zmieniają kod, daj im różne pliki albo `isolation: worktree`, inaczej nadpiszą sobie pracę.
