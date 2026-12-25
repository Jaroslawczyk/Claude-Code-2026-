---
title: 'Plany, płatność i logowanie'
card: 'Subskrypcja czy API, ile to kosztuje pod koniec 2026 i jak się zalogować.'
now:
  - 'Pro kosztuje $20 miesięcznie albo $17 przy płatności rocznej. Max kosztuje $100, Ultra $200.'
  - 'Ultra znosi limit pięciogodzinny dla zweryfikowanych kont. Limit tygodniowy zostaje.'
  - 'Max zawiera $100, a Ultra $200 kredytów API miesięcznie.'
  - 'Zużycie i limity pokazuje `/usage`. Polecenia `/cost` i `/stats` otwierają ten sam ekran.'
changes:
  - was: 'Max występuje jako 5x za $100 i 20x za $200'
    now: 'Max kosztuje $100 i daje pięciokrotność Pro. Za $200 jest teraz osobny plan Ultra'
    how: 'Porównaj limity na stronie z cenami: Ultra daje dziesięciokrotność tygodniowego limitu Pro'
  - was: 'Zapytanie dłuższe niż 200 tysięcy tokenów kosztuje więcej'
    now: 'Modele Claude 4.6 i nowsze mają jedną cenę dla całego okna 1 mln tokenów. Wyjątek: Haiku 5.5 drożeje powyżej 100 tysięcy'
    how: 'Usuń z obliczeń podwójną stawkę dla Sonnet i Opus'
  - was: 'Konsola dewelopera jest pod adresem console.anthropic.com'
    now: 'Konsola i klucze są na platform.claude.com'
    how: 'Zaktualizuj zakładki i linki w dokumentacji zespołu'
  - was: 'Dane logowania zawsze leżą na dysku zaszyfrowane'
    now: 'Szyfrowanie jest na macOS (Pęk kluczy). Na Linuksie i Windows to plik `~/.claude/.credentials.json`, chroniony prawami dostępu'
    how: 'Na wspólnym komputerze załóż osobnego użytkownika systemu i nie kopiuj tego pliku'
---

## Dwa sposoby płacenia

| | Subskrypcja Claude | API przez Console |
| --- | --- | --- |
| Rachunek | Taki sam co miesiąc | Według liczby tokenów |
| Ograniczenie | Limity pięciogodzinny i tygodniowy | Saldo i limit zapytań |
| Dla kogo | Pracujesz z Claude Code codziennie | Rzadkie uruchomienia, CI, skrypty, rozliczanie projektów |

Zacznij od subskrypcji. API wybierz, gdy Claude Code uruchamia serwer, a nie człowiek. Oba konta można założyć na ten sam adres e-mail.

## Tokeny: za co się płaci

Token to kawałek tekstu. Angielskie słowo zajmuje zwykle jeden lub dwa tokeny, polskie częściej więcej. Osobno liczy się:

- **tokeny wejściowe**: twoja prośba, przeczytane pliki, historia rozmowy;
- **tokeny wyjściowe**: odpowiedź, kod i rozumowanie modelu. Są pięć razy droższe.

| Model | Wejście za 1 mln | Wyjście za 1 mln |
| --- | --- | --- |
| Fable 5.2 | $8 | $40 |
| Opus 5.6 | $4 | $20 |
| Sonnet 5.6 | $2 | $10 |
| Haiku 5.5 (do 100 tys. tokenów na wejściu) | $0.10 | $0.50 |

Kontekst wysyłany ponownie pochodzi z pamięci podręcznej. Dla Opus 5.6 to $0.20 za milion zamiast $4.

## Logowanie

```bash title="Pierwsze uruchomienie"
claude
```

Otworzy się przeglądarka ze stroną logowania. Na serwerze bez przeglądarki skopiuj pokazany link i otwórz go na swoim komputerze. Konto można zmienić w każdej chwili:

```text title="W Claude Code"
/login
/logout
/status
```

## Jak wydawać mniej

1. Zaglądaj do `/usage` w środku dnia, a nie wtedy, gdy limit już się skończył.
2. Zmieniasz zadanie? Wpisz `/clear`. Stara rozmowa jest wysyłana z każdą wiadomością.
3. Do szukania w plikach i prostych pytań wystarczy Haiku.
4. Zmniejsz głębokość rozumowania poleceniem `/effort low`, jeśli zadanie jest proste.
5. Hałaśliwą pracę, na przykład czytanie logów, oddaj [subagentowi](../subagents/).

> Płać za subskrypcję na oficjalnej stronie. Nie podawaj danych karty ani hasła w zewnętrznych botach i serwisach odsprzedaży: ryzykujesz i pieniądze, i konto. Lista krajów, w których usługa działa, jest na anthropic.com/supported-countries.
