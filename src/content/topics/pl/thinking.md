---
title: 'Głębokość rozumowania: /effort i ultrathink'
card: 'Kiedy kazać Claude myśleć dłużej i ile to kosztuje.'
now:
  - 'Głębokość ustawia `/effort`: low, medium, high, xhigh, max. Nowe modele domyślnie używają medium.'
  - 'Słowo `ultrathink` w prośbie pogłębia rozumowanie na jedną turę.'
  - 'Zwroty „think” i „think hard” niczego nie włączają.'
  - 'Rozumowanie płaci się jak tokeny wyjściowe.'
changes:
  - was: '`ultrathink` przydziela 31 999 tokenów na rozumowanie'
    now: 'Stałego budżetu nie ma. Słowo podnosi jedną turę do poziomu `xhigh`'
    how: 'Pisz `ultrathink` w zwykłej prośbie. Jeśli słowo nie podświetliło się tęczą, podnieś poziom przez `/effort xhigh`'
  - was: 'Głębokość ustawia się przez `MAX_THINKING_TOKENS`'
    now: 'Nowe modele nie biorą tej liczby pod uwagę: same decydują, ile myśleć'
    how: 'Usuń zmienną i ustaw `CLAUDE_CODE_EFFORT_LEVEL` albo `/effort`'
  - was: 'Tryb rozumowania włącza się i wyłącza w `/config`'
    now: 'W Opus 5.5+, Sonnet 5.5+, Haiku 5.5 i Fable nie da się go wyłączyć'
    how: 'Żeby model myślał mniej, ustaw `/effort low`'
---

## Poziomy

| Poziom | Do czego |
| --- | --- |
| `low` | Zmiany nazw, szkice, krótkie pytania |
| `medium` | Zwykłe programowanie z jasnym zadaniem |
| `high` | Naprawa błędu w starym kodzie, dużo przypadków brzegowych |
| `xhigh` | Architektura, zawiłe przyczyny |
| `max` | Najtrudniejsze zadania bez twojego udziału, na przykład szukanie luk |

```text title="W Claude Code"
/effort high
/effort status
```

Poziom zapamiętuje się osobno dla każdego modelu. `max` działa tylko do końca sesji.

## Jedna głęboka tura

```text title="Prośba do Claude"
Test płatności pada mniej więcej raz na dwadzieścia uruchomień.
Wymień możliwe przyczyny, sprawdź każdą i wskaż główną. ultrathink
```

Przydaje się tam, gdzie liczy się rozumowanie: wybór architektury, niestabilny błąd, wolne zapytanie do bazy, przegląd bezpieczeństwa.

## Kiedy to przesada

Przy prostym zadaniu wysoki poziom traci czas i pieniądze, a czasem szkodzi: model szuka złożoności tam, gdzie jej nie ma. Jeśli odpowiedź jest słaba, najpierw doprecyzuj prośbę. Przykład oczekiwanego wyniku pomaga częściej niż dodatkowa minuta myślenia.

## Ultracode

`/effort ultracode` włącza osobny tryb: przy dużych zadaniach Claude sam uruchamia grupy subagentów i sprawdza ich wnioski. Zużywa to znacznie więcej tokenów, więc włączaj go świadomie.
