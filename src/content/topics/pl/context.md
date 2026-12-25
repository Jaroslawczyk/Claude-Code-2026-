---
title: 'Kontekst: /clear, /compact, /context'
card: 'Dlaczego długa rozmowa pogarsza odpowiedzi i co z tym zrobić.'
now:
  - 'Obecne modele mają okno 1 mln tokenów, ale zbędna historia i tak spowalnia odpowiedzi i kosztuje.'
  - '`/clear` do nowego zadania, `/compact` do kontynuacji starego.'
  - 'Gdy miejsce się kończy, rozmowa streszcza się sama. Próg ustawia `/autocompact`.'
changes:
  - was: 'Okno kontekstu ma 200 tysięcy tokenów'
    now: 'Opus 5.6, Sonnet 5.6, Haiku 5.5 i Fable 5.2 mają okno 1 mln tokenów'
    how: 'Niczego nie trzeba włączać. Próg automatycznego streszczania zmienisz tak: `/autocompact 500k`'
  - was: '`/clear` na zawsze usuwa rozmowę'
    now: 'Poprzednia rozmowa się zapisuje i otwiera przez `/resume`'
    how: 'Czyść kontekst śmiało. Potrzebną rozmowę nazwij: `/clear nazwa`'
  - was: 'Streścić można tylko całą rozmowę'
    now: 'W menu `/rewind` można streścić część przed wybranym miejscem albo po nim'
    how: 'Otwórz `/rewind`, wybierz wiadomość i pozycję Summarize'
---

## Co zajmuje miejsce

- cała rozmowa;
- przeczytane pliki i wyniki poleceń;
- instrukcje systemowe, `CLAUDE.md` i reguły;
- opisy skilli i podłączonych serwerów MCP.

Wszystko to trafia do modelu z każdą twoją wiadomością. Dlatego wieczorem krótkie pytanie może kosztować więcej niż duże zadanie rano.

```text title="W Claude Code"
/context
/context all
```

Zajrzyj tam, jeśli odpowiedzi zwolniły, a Claude wraca do zamkniętego zadania albo sam sobie przeczy.

## Wyczyścić czy streścić

| Sytuacja | Polecenie |
| --- | --- |
| Zadanie skończone | `/clear` |
| Claude pogubił się w starych wersjach rozwiązania | `/clear` i nowa, jasna prośba |
| Zadanie to samo, ale rozmowa się rozrosła | `/compact` |
| Pytanie nie na temat | `/btw pytanie` |

`/clear` przypomina nowego pracownika z pustym biurkiem. `/compact` przypomina notatkę dla zmiennika: najważniejsze zapisano, szczegóły przepadły.

## Streszczaj ze wskazówką

Automatyczne streszczanie samo decyduje, co jest ważne. Lepiej podpowiedzieć:

```text title="W Claude Code"
/compact Zachowaj decyzje o schemacie bazy i listę otwartych błędów
```

Stałą wskazówkę można zapisać w projekcie:

```markdown title="CLAUDE.md"
# Compact instructions
Przy streszczaniu zachowaj: zmienione pliki, wyniki testów, podjęte decyzje.
```

## Nawyki, które oszczędzają kontekst

1. Jedno zadanie na sesję.
2. Wskazuj plik przez `@`, jeśli go znasz. Szukanie po projekcie czyta więcej.
3. Wyniki długich poleceń i logi oddawaj [subagentowi](../subagents/).
4. Rzadkie instrukcje trzymaj w [skillach](../skills/), a nie w `CLAUDE.md`.
