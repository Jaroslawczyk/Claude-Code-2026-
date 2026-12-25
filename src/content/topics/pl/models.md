---
title: 'Modele: Opus, Sonnet, Haiku, Fable'
card: 'Który model wybrać do zadania i jak przełączać się przez `/model`.'
now:
  - 'Domyślnie w planach Pro, Max, Ultra i Team działa Opus 5.6. Opus 5.6 i Sonnet 5.6 wymagają wersji 2.1.354 lub nowszej.'
  - 'Wszystkie cztery modele mają okno kontekstu 1 mln tokenów.'
  - 'Aliasy `opus`, `sonnet`, `haiku`, `fable` same prowadzą do aktualnej wersji.'
  - '`opusplan` myśli na Opus w trybie planu, a kod pisze na Sonnet.'
changes:
  - was: 'Główne modele to Opus 4.5, Sonnet 4.5, Haiku 4.5'
    now: 'Opus 5.6, Sonnet 5.6, Haiku 5.5 i najmocniejszy Fable 5.2'
    how: 'Zamień pełne nazwy na aliasy: `opus`, `sonnet`, `haiku`. Sonnet 4.5 wyłączono 30 listopada 2026, a Opus 4.5 zniknie 22 stycznia 2027'
  - was: 'Opus kosztuje $15 za wejście i $75 za wyjście'
    now: 'Opus 5.6 kosztuje $4 i $20 za milion tokenów'
    how: 'Stara cena dotyczyła Opus 4 i 4.1. Przelicz budżet: Opus jest teraz tylko dwa razy droższy od Sonnet'
  - was: 'Zaczynaj od Sonnet, a Opus włączaj do trudnych zadań'
    now: 'Dokumentacja radzi zaczynać od Opus, a Sonnet brać do małych i jasnych zadań'
    how: 'Zostaw model domyślny i schodź niżej, gdy zadanie jest proste'
  - was: '`/model` zmienia model tylko w bieżącej sesji'
    now: 'Wybór klawiszem Enter zapisuje się też dla nowych sesji'
    how: 'Aby zmienić model tylko teraz, naciśnij `s` na liście `/model`'
---

## Kogo wołać do którego zadania

| Model | Wybierz, gdy | Przykład |
| --- | --- | --- |
| Opus 5.6 | Trzeba zrozumieć i się nie pomylić | Nowa funkcja, refaktoryzacja, trudny błąd |
| Sonnet 5.6 | Zadanie jest jasne i małe | Testy według wzoru, dokumentacja, drobna zmiana |
| Haiku 5.5 | Liczy się szybkość i niska cena | Znaleźć plik, wyjaśnić błąd, przejrzeć wynik |
| Fable 5.2 | Praca jest długa i ciężka | Zadanie na wiele godzin, zawiłe śledztwo |

Fable zużywa więcej. W planie Pro płaci się za niego osobnymi kredytami, w Max jest wliczony do połowy limitu tygodniowego.

## Przełączanie

```text title="W Claude Code"
/model
/model sonnet
/model opusplan
```

Bez argumentu otworzy się lista. `Enter` wybiera model i go zapamiętuje, `s` wybiera tylko na tę sesję. Strzałkami w lewo i w prawo zmienisz tam także głębokość rozumowania.

```bash title="Przy uruchomieniu"
claude --model haiku
```

## Model dla projektu

```json title=".claude/settings.json"
{
  "model": "sonnet"
}
```

Priorytet z góry na dół:

1. `/model` w sesji;
2. flaga `--model`;
3. zmienna `ANTHROPIC_MODEL`;
4. pole `model` w ustawieniach;
5. zmienna `ANTHROPIC_DEFAULT_MODEL`.

Co działa w tej chwili, pokaże polecenie `/status`.

## Model na każdy etap zadania

```text title="Jeden dzień pracy"
/model haiku
Które moduły odpowiadają za płatności?

/model opus
Zaprojektuj zwrot płatności i go zaimplementuj.

/model sonnet
Dopisz testy na wzór tests/payment.test.ts.
```

> Każda zmiana modelu czyści pamięć podręczną i następna odpowiedź kosztuje więcej. Przełączaj się na granicy zadań, a nie co drugą wiadomość.
