---
title: 'Własne polecenia i argumenty'
card: 'Powtarzaną prośbę zamieniamy w `/polecenie` z parametrami.'
now:
  - 'Polecenia i skille połączono. Nowe twórz jako `.claude/skills/nazwa/SKILL.md`.'
  - 'Stare pliki w `.claude/commands/` nadal działają.'
  - 'Pierwszy argument to `$0`, drugi `$1`. Wszystkie naraz: `$ARGUMENTS`.'
  - '`allowed-tools` pozwala używać narzędzi bez pytania. Zabrania `disallowed-tools`.'
changes:
  - was: 'Pierwszy argument polecenia to `$1`'
    now: 'Numeracja od zera: `$0` pierwszy, `$1` drugi'
    how: 'Przesuń numery w starych poleceniach albo nadaj argumentom nazwy polem `arguments`'
  - was: 'Polecenia tworzy się w `.claude/commands/nazwa.md`'
    now: 'Polecenie to skill: `.claude/skills/nazwa/SKILL.md`'
    how: 'Stare pliki można zostawić. Przenieś je, gdy obok potrzebne są skrypty albo szablony'
  - was: '`allowed-tools` ogranicza polecenie do wymienionych narzędzi'
    now: 'Pole tylko znosi pytania dla tych narzędzi. Pozostałe są dostępne jak zwykle'
    how: 'Do zakazu dodaj `disallowed-tools`, a do twardego zakazu regułę `deny`'
  - was: 'Przy tej samej nazwie wygrywa polecenie projektu'
    now: 'Wśród skilli osobisty jest silniejszy od projektowego, a skill silniejszy od pliku z `commands`'
    how: 'Nadaj osobistym skillom własne nazwy, żeby nie zasłaniały zespołowych'
  - was: 'Argumentu ze spacjami nie da się przekazać, a brakujący staje się pustym tekstem'
    now: 'Cudzysłowy działają: `/cmd "dwa słowa"`. Brakujący `$1` zostaje w tekście bez zmian'
    how: 'Dla parametrów opcjonalnych używaj nazw: brakujący nazwany będzie pusty'
---

## Pierwsze polecenie

Jeśli trzeci raz piszesz tę samą prośbę, zapisz ją.

```bash title="Terminal"
mkdir -p .claude/skills/suggest-commit
```

```markdown title=".claude/skills/suggest-commit/SKILL.md"
---
description: Proponuje wiadomość commita dla bieżących zmian
disable-model-invocation: true
allowed-tools: Bash(git status *) Bash(git diff *)
---

Obejrzyj `git status` i `git diff HEAD`.
Zaproponuj trzy warianty wiadomości według Conventional Commits.
Samego commita nie rób.
```

Nazwa folderu staje się nazwą polecenia:

```text title="W Claude Code"
/suggest-commit
```

Claude Code sam zauważa nowy plik. Jeśli polecenie się nie pojawiło, wpisz `/reload-skills`.

`disable-model-invocation: true` oznacza, że polecenie uruchamiasz tylko ty. Ustawiaj to tam, gdzie są skutki: commit, publikacja, wysyłka.

## Wszystkie argumenty w jednym wierszu

```markdown title=".claude/skills/search-error/SKILL.md"
---
description: Szuka przyczyny błędu na podstawie jego treści
argument-hint: "[treść błędu]"
---

Zbadaj ten błąd:

$ARGUMENTS

Znajdź miejsce w kodzie, wyjaśnij przyczynę i zaproponuj poprawkę.
Jeśli nie ma treści błędu, poproś o nią.
```

```text title="W Claude Code"
/search-error TypeError: Cannot read properties of undefined (reading 'map')
```

## Argumenty osobno

```markdown title=".claude/skills/compare/SKILL.md"
---
description: Porównuje dwa pliki i wyjaśnia różnice
argument-hint: "[stary] [nowy]"
---

Przeczytaj pliki $0 i $1.
Opisz różnice w zachowaniu. Osobno zaznacz zmiany niezgodne wstecz.
```

Z nazwami jest jaśniej niż z numerami:

```markdown title=".claude/skills/prepare-pr/SKILL.md"
---
description: Przygotowuje opis pull requesta
arguments: [branch, kind]
argument-hint: "[gałąź] [feat|fix|docs]"
disable-model-invocation: true
---

Porównaj gałąź $branch z main. Rodzaj zmian: $kind.
1. Wymień zmienione pliki.
2. Opisz, co zmieni się dla użytkownika.
3. Ułóż opis: cel, rozwiązanie, jak sprawdzić.
```

```text title="W Claude Code"
/prepare-pr feature/refund feat
```

## Wstawienie wyniku polecenia

Wiersz w postaci `` !`polecenie` `` wykona się, zanim Claude zobaczy tekst:

```markdown title=".claude/skills/review-diff/SKILL.md"
---
description: Sprawdza bieżące zmiany
disable-model-invocation: true
---

Zmiany:

!`git diff HEAD`

Znajdź błędy w logice i brakujące sprawdzenia. Stylu nie omawiaj.
```

## Pola nagłówka

| Pole | Po co |
| --- | --- |
| `description` | Kiedy używać. Na tej podstawie Claude sam wybiera skill |
| `argument-hint` | Podpowiedź przy wpisywaniu |
| `arguments` | Nazwy parametrów |
| `allowed-tools` | Nie pytać o zgodę dla tych narzędzi |
| `disallowed-tools` | Zabronić narzędzi na czas pracy |
| `model`, `effort` | Własny model i głębokość rozumowania |
| `disable-model-invocation` | Uruchamianie tylko ręczne |
