---
title: 'Polecenia i skróty klawiszowe'
card: 'Ściągawka: uruchamianie, polecenia z ukośnikiem i klawisze na co dzień.'
now:
  - 'Na co dzień wystarczą `claude`, `claude -c`, `/clear` i `/exit`.'
  - 'Wpisz `/` i początek słowa: lista poleceń sama się przefiltruje.'
  - 'Część poleceń to teraz skille: `/code-review`, `/simplify`, `/verify`, `/doctor`.'
changes:
  - was: '`claude commit` sam napisze wiadomość commita'
    now: 'W dokumentacji nie ma osobnego polecenia `commit`'
    how: 'Po prostu poproś: `claude "zrób commit zmian z jasną wiadomością"`'
  - was: '`/doctor` tylko pokazuje błędy'
    now: '`/doctor` proponuje też poprawki, a `claude doctor` w terminalu tylko czyta'
    how: 'Uruchom `/doctor` i zatwierdź potrzebne zmiany. Instrukcje sprawdzi `/doctor prompt-audit`'
  - was: '`/vim`, `/pr-comments`, `/ultraplan`'
    now: 'Te polecenia usunięto'
    how: 'Vim włącza się w `/config`, komentarze do PR Claude przeczyta na prośbę, a zamiast `/ultraplan` jest `/plan`'
---

## W terminalu

| Polecenie | Co robi |
| --- | --- |
| `claude` | Nowa sesja |
| `claude "zadanie"` | Nowa sesja od razu z zadaniem |
| `claude -c` | Kontynuacja ostatniej rozmowy w tym folderze |
| `claude -r` | Wybór rozmowy z listy |
| `claude -p "pytanie"` | Odpowiedź i zakończenie, bez interfejsu |
| `claude -w nazwa` | Sesja w osobnej kopii roboczej Git |
| `claude --cloud "zadanie"` | Uruchomienie zadania w chmurze |
| `claude update` | Aktualizacja Claude Code |

```bash title="Terminal"
claude -c
claude -p "Przeczytaj README.md i streść w trzech zdaniach"
```

## W sesji

| Polecenie | Co robi |
| --- | --- |
| `/help` | Pomoc |
| `/clear` | Start z czystym kontekstem |
| `/compact` | Streszczenie rozmowy |
| `/context` | Pokazuje, co zajmuje kontekst |
| `/resume` | Powrót do wcześniejszej rozmowy |
| `/rewind` | Cofnięcie rozmowy i kodu |
| `/model`, `/effort` | Model i głębokość rozumowania |
| `/permissions` | Reguły dostępu |
| `/usage` | Zużycie i limity |
| `/diff` | Wszystkie zmiany w folderze roboczym |

## Nowości z 2026 roku

| Polecenie | Po co |
| --- | --- |
| `/btw pytanie` | Zapytać na boku, nie zaśmiecając rozmowy |
| `/goal warunek` | Pracować, aż warunek zostanie spełniony |
| `/loop 10m zadanie` | Powtarzać prośbę co jakiś czas |
| `/branch` | Rozgałęzić rozmowę i spróbować innej drogi |
| `/background` | Wysłać sesję do pracy w tle |
| `/code-review` | Sprawdzić swoje zmiany przed commitem |
| `/verify` | Uruchomić aplikację i upewnić się, że zmiana działa |
| `/import` | Przenieść ustawienia z Codex, Gemini CLI albo Cursora |

## Klawisze

| Klawisz | Działanie |
| --- | --- |
| `Esc` | Zatrzymać Claude i zachować to, co zrobione |
| `Esc` `Esc` | Przy pustym polu otworzyć cofanie, inaczej wyczyścić szkic |
| `Shift+Tab` | Następny tryb uprawnień |
| `Ctrl+C` | Przerwać; przy pustym polu drugie naciśnięcie zamyka program |
| `Ctrl+O` | Szczegółowy dziennik: co wywołano i co zwróciły hooki |
| `Ctrl+B` | Wysłać bieżące polecenie w tło |
| `Alt+V` (Windows), `Ctrl+V` | Wkleić obraz |
| `!` na początku linii | Samodzielnie wykonać polecenie terminala |
| `@` | Wskazać plik |

```text title="Pole wpisywania Claude Code"
! git status
@src/config.ts które zmienne są tu obowiązkowe?
```
