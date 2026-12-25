---
title: 'Poprawki interfejsu ze zrzutu ekranu'
card: 'Pokaż problem na obrazku i opisz, jak powinno być.'
now:
  - 'Na Windows obraz wkleja `Alt+V`, na macOS `Ctrl+V`, a w iTerm2 także `Cmd+V`.'
  - 'Znacznik `[Image #1]` w polu wpisywania oznacza, że obraz został przyjęty.'
  - 'Claude potrafi sam otworzyć stronę i sprawdzić poprawkę przez Claude in Chrome albo `/verify`.'
changes:
  - was: 'Na Windows obraz wkleja się przez `Ctrl+V`'
    now: 'Dla Windows i WSL przypisano `Alt+V`'
    how: 'Jeśli obraz się nie wkleił, naciśnij `Alt+V` albo podaj ścieżkę do pliku z obrazem'
  - was: 'Zrzuty przed i po robisz samodzielnie'
    now: 'Claude może otworzyć aplikację w przeglądarce i obejrzeć wynik'
    how: 'Dopisz do prośby: „otwórz stronę i sprawdź przy szerokości 390 pikseli”'
---

## Zrobienie zrzutu

| System | Klawisze |
| --- | --- |
| Windows | `Win+Shift+S` |
| macOS | `Cmd+Ctrl+Shift+4` kopiuje obszar do schowka |

Na macOS skrót bez `Ctrl` zapisuje zrzut do pliku. Plik też się nada: podaj w prośbie jego ścieżkę.

## Napisanie prośby

Dobra prośba odpowiada na trzy pytania: gdzie, co jest teraz, co ma być.

```text title="Prośba do Claude"
[Image #1]
Karta produktu, strona /catalog, szerokość 390 pikseli.
Teraz: nazwa jest ucinana po pierwszym wierszu.
Ma być: do trzech wierszy, dalej wielokropek.
Stos: Next.js, Tailwind CSS.
```

Porównaj to z „popraw kartę”. Przy takiej prośbie Claude będzie zgadywać, co właściwie ci się nie podoba.

## Do czego jeszcze przydaje się obraz

- **Makieta projektanta.** Strukturę i odstępy Claude odtworzy blisko. Dokładne wymiary i kolory dopisz liczbami.
- **Ekran z błędem.** Widać tekst i to, co było wokół. Długą treść błędu lepiej skopiować osobno.
- **Cudzy interfejs jako wzór.** Bierz zasadę układu. Logo, ikon i tekstów cudzej strony używać nie wolno.

## Sprawdzenie wyniku

```text title="Prośba do Claude"
Uruchom serwer deweloperski, otwórz /catalog w przeglądarce
i sprawdź kartę przy szerokości 390, 768 i 1440 pikseli.
```

> Wycinaj tylko potrzebny fragment. Zrzut całego ekranu zajmuje kontekst i rozprasza model. Przed wysłaniem usuń z kadru hasła, klucze i cudze dane.
