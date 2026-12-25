---
title: 'Cofanie: /rewind'
card: 'Przywrócić kod i rozmowę do chwili, gdy wszystko jeszcze działało.'
now:
  - 'Każda twoja prośba tworzy punkt kontrolny. Przechowywane są migawki 100 ostatnich.'
  - 'Menu otwiera `/rewind`, `/undo` albo `Esc` `Esc` przy pustym polu wpisywania.'
  - 'Pliki zmieniane tylko przez Bash i zmiany większości subagentów się nie cofają.'
changes:
  - was: 'Są trzy warianty przywracania'
    now: 'Doszły dwa warianty streszczania: przed wybraną wiadomością i po niej'
    how: 'Jeśli kod jest dobry, a rozmowa długa, wybierz Summarize zamiast cofania'
  - was: 'Zmiany przez Bash nigdy się nie cofają'
    now: 'Jeśli Claude edytował już plik swoimi narzędziami, cofnięcie odwróci też późniejsze zmiany z Bash'
    how: 'Nie licz na to przy usuwaniu: najpierw zrób commit'
  - was: 'Za granicę `/clear` nie można wrócić'
    now: 'Na górze menu jest wiersz z poprzednią sesją, dopóki nie wyjdziesz z programu'
    how: 'Otwórz `/rewind` i wybierz `/resume … (previous session)`, a później używaj `/resume`'
  - was: 'Cofnięcie kasuje drugi wariant rozwiązania'
    now: '`/branch` zachowuje pierwotną rozmowę i otwiera kopię'
    how: 'Do porównania podejść użyj `/branch` razem z osobną gałęzią Git'
---

## Jak z tego korzystać

```text title="W Claude Code"
/rewind
```

Pojawi się lista twoich próśb. Wybierz tę, do której chcesz wrócić, i działanie:

| Działanie | Kod | Rozmowa |
| --- | --- | --- |
| Restore code and conversation | wraca | wraca |
| Restore conversation | zostaje | wraca |
| Restore code | wraca | zostaje |
| Summarize from here | zostaje | streszcza się wszystko po punkcie |
| Summarize up to here | zostaje | streszcza się wszystko przed punktem |

Zwykle potrzebny jest pierwszy wariant. Wtedy pamięć Claude zgadza się z plikami. Jeśli cofnąłeś tylko kod, powiedz o tym w następnej wiadomości, inaczej Claude uzna zmiany za wprowadzone.

## Typowy przypadek

1. Prosisz: „zrefaktoryzuj moduł płatności”.
2. Claude dzieli funkcje, a ty chciałeś tylko jasnych nazw.
3. `Esc` `Esc`, wybierasz tę prośbę, przywracasz kod i rozmowę.
4. Tekst prośby wrócił do pola wpisywania. Doprecyzowujesz: „Struktury nie zmieniaj, popraw tylko nazwy”.

To lepsze niż pisanie „nie, przywróć jak było”: nieudana próba znika z kontekstu i nie myli modelu.

## Porównanie dwóch rozwiązań

```bash title="Terminal"
git switch -c variant-a
git add -A
git commit -m "Wariant A"
git switch main
```

Potem wróć do punktu przed pierwszym rozwiązaniem i poproś o drugie. Oba warianty zostaną w Git.

## Czego cofanie nie uratuje

- plików usuniętych przez `rm`, `mv` albo skrypt, jeśli Claude wcześniej ich nie edytował;
- zmian zrobionych w tle przez subagenta;
- zmian w bazie danych i usługach zewnętrznych;
- twoich świeżych zmian w tym samym pliku: cofnięcie je nadpisze.

> Punkty kontrolne żyją około 30 dni i służą do szybkich prób. Przed dużym zadaniem zrób commit.
