---
title: 'Pierwsza sesja i pierwsza zmiana'
card: 'Od pustego folderu do działającej funkcji w dziesięć minut.'
now:
  - 'Uruchamiaj `claude` w katalogu głównym projektu: bieżący folder staje się obszarem roboczym.'
  - 'Nowa sesja w terminalu i VS Code zaczyna się w trybie `auto`: zmiany wchodzą bez pytań, a ryzykowne działania sprawdza klasyfikator.'
  - 'Chcesz zatwierdzać każdą zmianę? Uruchom `claude --permission-mode manual`.'
changes:
  - was: 'Przed każdą zmianą pojawia się okno potwierdzenia'
    now: 'Od wersji 2.1.283 sesja startuje w trybie `auto` i nie pyta o zwykłe działania'
    how: 'Do nauki włącz tryb ręczny: `Shift+Tab` albo flaga `--permission-mode manual`'
  - was: '`Shift+Tab` przełącza trzy tryby'
    now: 'Trybów jest więcej: manual, accept edits, plan, auto oraz bypass, jeśli dopuszczono go przy starcie'
    how: 'Patrz na pasek stanu pod polem wpisywania: widać tam bieżący tryb'
---

## Przygotowanie folderu do ćwiczeń

Za pierwszym razem ćwicz w osobnym folderze. Git pozwoli zobaczyć i cofnąć każdą zmianę.

```bash title="Terminal"
mkdir claude-practice
cd claude-practice
git init
claude --permission-mode manual
```

## Prośba o utworzenie pliku

```text title="Prośba do Claude"
Utwórz main.js, który wypisuje "Hello" w konsoli.
```

W trybie ręcznym Claude pokaże przyszły plik i trzy odpowiedzi: zastosować, stosować wszystkie zmiany w tej sesji albo powiedzieć, co zrobić inaczej. Trzecia opcja przydaje się częściej, niż się wydaje, bo od razu można doprecyzować zadanie.

## Prośba o zmianę pliku

```text title="Prośba do Claude"
Dodaj funkcję greet(name), która wypisuje powitanie z imieniem.
Wywołaj ją dla Anny i uruchom plik, żeby sprawdzić.
```

```javascript title="main.js"
console.log('Hello');

function greet(name) {
  console.log(`Cześć, ${name}!`);
}

greet('Anna');
```

Zwróć uwagę na ostatnie zdanie prośby. Agent, który wie, jak sprawdzić wynik, sam znajdzie i naprawi część swoich błędów.

## Poznawanie dużego projektu

Nie zaczynaj od „napraw błąd”. Najpierw pozwól Claude się rozejrzeć:

1. „Opowiedz krótko, co to za projekt”.
2. „Które pliki odpowiadają za logowanie użytkownika?”
3. „Po wylogowaniu sesja pozostaje aktywna. Znajdź przyczynę i napraw”.

Plików nie trzeba dodawać ręcznie. Jeśli znasz dokładne miejsce, wskaż je przez `@`:

```text title="Prośba do Claude"
Weź @src/auth/login.ts za wzór i zrób wylogowanie.
```

## Tryby uprawnień

| Tryb | Co dzieje się bez pytania |
| --- | --- |
| manual (`default`) | Tylko czytanie plików |
| accept edits | Zmiany w plikach i proste polecenia, jak `mkdir` i `mv` |
| plan | Czytanie i badanie, bez zmian |
| auto | Wszystko, ale ryzykowne działania sprawdza osobny model |

Więcej w temacie [Uprawnienia i bezpieczeństwo](../permissions/).

## Wyjście i powrót

Wpisz `/exit` albo naciśnij dwa razy `Ctrl+C`. Rozmowa się zapisze i można do niej [wrócić](../sessions/).

> Claude odpowiada w języku, w którym piszesz, także po polsku. Nazwy funkcji, treści błędów i terminy zostawiaj jak w kodzie, wtedy szukanie w projekcie jest dokładniejsze.
