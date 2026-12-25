---
title: 'Sesje: zacząć, wznowić, nazwać'
card: 'Jak wrócić do wczorajszej pracy i nie stracić kontekstu.'
now:
  - '`claude -c` otwiera ostatnią sesję tego folderu, `claude -r` pokazuje listę.'
  - 'Nazwę nadaje `/rename` albo flaga `claude -n`. Sesję z nazwą otworzysz od razu.'
  - 'Przy powrocie odtwarza się rozmowa. Pliki pozostają takie, jakie są na dysku.'
changes:
  - was: 'Praca równoległa to kilka okien terminala'
    now: 'Są sesje w tle i wspólny ekran `claude agents`'
    how: 'Wyślij bieżącą sesję w tło poleceniem `/background`, a listę oglądaj w `claude agents`'
  - was: 'Aby spróbować innej drogi, zacznij nową sesję'
    now: '`/branch` kopiuje rozmowę do bieżącego miejsca, a oryginał zostaje nietknięty'
    how: 'Wpisz `/branch nazwa`, a z terminala użyj `claude -c --fork-session`'
---

## Czym jest sesja

Sesja to jedna rozmowa razem z historią. W jej trakcie można powiedzieć „cofnij to, co właśnie zrobiłeś”, i Claude zrozumie. Nowe uruchomienie `claude` zaczyna czystą sesję, która nie pamięta poprzedniej, poza `CLAUDE.md` i pamięcią automatyczną.

## Wznawianie pracy

```bash title="Terminal"
claude --continue
claude --resume
claude --resume auth-refactor
claude --from-pr 128
```

| Polecenie | Kiedy |
| --- | --- |
| `claude -c` | Kontynuujesz od tego samego miejsca |
| `claude -r` | Potrzebna jest sesja inna niż ostatnia |
| `claude -r nazwa` | Znasz nazwę |
| `claude --from-pr 128` | Szukasz sesji, w której powstał pull request |

## Nadawaj nazwy

Na liście widać tylko początek rozmowy. Po tygodniu nie odróżnisz pięciu sesji „popraw testy”.

```bash title="Terminal"
claude -n auth-refactor
```

```text title="W Claude Code"
/rename auth-refactor
```

Na liście `/resume` działają: `Ctrl+R` zmienia nazwę, `Space` pokazuje podgląd, `Ctrl+A` sesje wszystkich projektów, a `Ctrl+B` sesje bieżącej gałęzi Git.

## Jedno zadanie, jedna sesja

Zadanie skończone? Wpisz `/clear`. Poprzednia rozmowa nigdzie nie zniknie: zostanie w `/resume`.

```text title="W Claude Code"
/clear platnosci-gotowe
```

Słowo po poleceniu stanie się nazwą sesji, z której wychodzisz.

## Dwa zadania jednocześnie

Dwie sesje w jednym folderze będą sobie nadpisywać zmiany. Daj każdej osobną kopię roboczą:

```bash title="Dwa terminale"
claude --worktree fix-login
claude --worktree new-report
```

Każda kopia dostaje własną gałąź, a gotową pracę scalasz jak zwykle.
