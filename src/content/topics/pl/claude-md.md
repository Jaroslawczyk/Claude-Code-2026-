---
title: 'CLAUDE.md: zasady projektu'
card: 'Jeden plik, żeby nie tłumaczyć projektu w każdej sesji.'
now:
  - 'Trzymaj plik poniżej 200 wierszy. Długiego Claude przestrzega gorzej.'
  - 'Wszystkie znalezione `CLAUDE.md` są łączone i wzajemnie się nie unieważniają.'
  - 'Jeśli nie ma `CLAUDE.md`, Claude Code przeczyta `AGENTS.md`.'
  - 'Poza twoimi zasadami jest pamięć automatyczna: Claude sam zapisuje poprawki w `~/.claude/projects/`.'
changes:
  - was: 'Przy konflikcie wygrywa plik o wyższym priorytecie'
    now: 'Pliki są po prostu sklejane od ogółu do szczegółu. Z dwóch sprzecznych zasad Claude może wybrać dowolną'
    how: 'Nie licz na nadpisywanie: usuń sprzeczności z plików'
  - was: '`CLAUDE.local.md` sam trafia do `.gitignore`'
    now: 'Dokumentacja prosi, by dodać go do `.gitignore` ręcznie'
    how: 'Wykonaj `echo CLAUDE.local.md >> .gitignore`'
  - was: 'Claude Code wymaga własnego pliku, nawet gdy jest `AGENTS.md`'
    now: 'Od wersji 2.1.277 `AGENTS.md` jest czytany bezpośrednio, jeśli nie ma `CLAUDE.md`'
    how: 'Zostaw jeden `AGENTS.md` albo dołącz go z `CLAUDE.md` wierszem `@AGENTS.md`'
  - was: 'Claude sam niczego nie zapamiętuje'
    now: 'Jest automatyczna pamięć projektu'
    how: 'Obejrzysz ją, poprawisz i wyłączysz w `/memory`'
---

## Utworzenie szkicu

```text title="W Claude Code"
/init
```

Claude zbada projekt i zaproponuje plik z poleceniami budowania, strukturą i zasadami. Przeczytaj szkic i skróć go: zostaw to, czego nie da się wyczytać z kodu.

## Co pisać

```markdown title="CLAUDE.md"
# Sklep

Sklep internetowy na Next.js. Ceny są przechowywane w groszach, jako liczby całkowite.

## Polecenia
- `pnpm dev`: serwer deweloperski na porcie 3000
- `pnpm test`: testy, uruchamiaj po każdej zmianie
- `pnpm typecheck`: sprawdzenie typów przed commitem

## Zasady
- Handlery API leżą w `src/app/api/`
- Dane wejściowe sprawdzaj schematami z `src/schemas/`
- Nie używaj `any`. Jeśli typ jest nieznany, weź `unknown` i zawężaj

## Nie wolno
- Zmieniać migracji, które są już w main
- Usuwać testów, żeby build przeszedł
```

Dobrą zasadę da się sprawdzić. „Wcięcie 2 spacje” zadziała, „pisz starannie” nie.

## Kiedy dodać wiersz

- Claude popełnił ten sam błąd drugi raz.
- Na review znaleziono coś, co powinien wiedzieć.
- Piszesz na czacie to samo wyjaśnienie co wczoraj.

## Gdzie leżą pliki

| Miejsce | Dla kogo |
| --- | --- |
| `/etc/claude-code/CLAUDE.md`, na Windows `C:\Program Files\ClaudeCode\CLAUDE.md` | Cała organizacja |
| `~/.claude/CLAUDE.md` | Ty, we wszystkich projektach |
| `./CLAUDE.md` albo `./.claude/CLAUDE.md` | Zespół, przechowywany w Git |
| `./CLAUDE.local.md` | Ty, tylko w tym projekcie |
| `folder/CLAUDE.md` | Ładuje się, gdy Claude pracuje z plikami tego folderu |

Osobiste nawyki zapisuj w pliku domowym. Adresy lokalnej bazy i dane testowe trzymaj w `CLAUDE.local.md`. Haseł nie powinno być w żadnym z nich.

```markdown title="~/.claude/CLAUDE.md"
# Moje zasady
- Odpowiadaj po polsku
- Wiadomości commitów według Conventional Commits, po angielsku
- Przed dużą zmianą pokaż plan
```

## Sprawdzenie, co się załadowało

```text title="W Claude Code"
/context all
/memory
```

Pliki są wymienione w sekcji Memory files.

## CLAUDE.md i settings.json

`CLAUDE.md` to prośba zwykłym językiem. `settings.json` to konfiguracja programu. Jeśli jakieś działanie nie może się zdarzyć w żadnych okolicznościach, prośba nie wystarczy: potrzebne są [uprawnienia](../permissions/) albo [hook](../hooks-tools/).

> Co kilka miesięcy uruchamiaj `/doctor prompt-audit`. Znajdzie zasady dla starych modeli, linki do usuniętych plików i sprzeczności.
