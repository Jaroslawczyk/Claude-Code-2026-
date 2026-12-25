---
title: 'Czym jest Claude Code'
card: 'Agent, który sam czyta projekt, pisze kod, uruchamia polecenia i doprowadza zadanie do commita.'
now:
  - 'Claude Code działa w terminalu, VS Code, JetBrains, aplikacji na komputer, przeglądarce i telefonie.'
  - 'Darmowy plan Claude nie obejmuje Claude Code. Potrzebny jest Pro, Max, Ultra, Team, Enterprise albo konto Console.'
  - 'Ten sam folder projektu, `CLAUDE.md` i ustawienia działają we wszystkich tych interfejsach.'
changes:
  - was: 'Claude Code to narzędzie wyłącznie terminalowe'
    now: 'Terminal jest jednym z interfejsów: jest aplikacja, rozszerzenia do IDE, chmura i klient mobilny'
    how: 'Nie chcesz terminala? Zainstaluj Claude Desktop i otwórz kartę Code'
---

## Czym agent różni się od podpowiedzi

Zwykły asystent zgaduje następną linię, a zadanie prowadzisz ty. Agent dostaje całe zadanie i sam przechodzi pętlę:

1. czyta pliki i poznaje kod;
2. układa plan;
3. wprowadza zmiany;
4. uruchamia testy;
5. naprawia to, co się zepsuło.

Ty wyznaczasz cel i sprawdzasz wynik. Dlatego taki styl nazywa się programowaniem prowadzonym przez AI, w którym człowiek robi review.

## Pięć rzeczy, które potrafi

| Możliwość | Co to znaczy w praktyce |
| --- | --- |
| Pisać kod | Na prośbę „zrób aplikację TODO” tworzy pliki i logikę |
| Pracować z plikami | Sam znajduje właściwe miejsce, czyta, tworzy i poprawia |
| Obsługiwać Git | Gałąź, commit i pull request w jednym zleceniu |
| Łączyć się z usługami | Baza danych, Notion, GitHub i inne przez MCP |
| Uruchamiać polecenia | Budowanie, testy, linter, start serwera |

## Jak wygląda praca

Uruchom `claude` w folderze projektu i opisz zadanie zwykłymi słowami.

```bash title="Terminal"
cd my-project
claude
```

```text title="Prośba do Claude"
Utwórz aplikację TODO. Dane trzymaj w localStorage.
Potem uruchom serwer deweloperski i sprawdź, czy strona się otwiera.
```

Jeśli w zadaniu jest rozwidlenie, Claude zapyta. Przy prośbie „dodaj logowanie” będzie chciał znać sposób logowania, miejsce przechowywania użytkowników i to, czy potrzebny jest reset hasła. Odpowiadaj uważnie, bo takie decyzje później drogo się zmienia.

## Kiedy lepiej zrobić to ręcznie

Literówkę albo jedną liczbę szybciej poprawisz w edytorze. Agent opłaca się tam, gdzie trzeba przeczytać kilka plików, sprawdzić hipotezę albo powtórzyć zmianę w wielu miejscach.

> Czytaj teksty commitów i opisy pull requestów. Kod jest zwykle poprawny, ale agent nie zawsze podkreśla to, co podkreśliłbyś ty.
