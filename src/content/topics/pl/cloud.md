---
title: 'Claude Code w chmurze'
card: 'Uruchamiamy zadanie z przeglądarki albo telefonu i odbieramy wynik w terminalu.'
now:
  - 'Sesje w chmurze są w planach Pro, Max, Ultra, Team oraz Enterprise na miejscach z Claude Code.'
  - 'Za maszynę wirtualną nie ma osobnej opłaty, zużywa się limit planu.'
  - 'Sesja pracuje dalej, gdy laptop jest zamknięty.'
  - 'Klonowanie i pull requesty wymagają GitHuba.'
changes:
  - was: 'Dostęp mają tylko Pro i Max'
    now: 'Doszły Ultra, Team i Enterprise'
    how: 'W Team i Enterprise dostęp może ograniczyć administrator'
  - was: 'Poziomy sieci: None, Trusted, Full, Custom'
    now: 'Zostały trzy: None, Limited, Full'
    how: 'Zamiast Trusted i Custom wybierz Limited i wpisz swoje domeny'
  - was: 'Zadanie uruchamia się tylko na stronie'
    now: 'Także z terminala, aplikacji i telefonu'
    how: 'W folderze repozytorium wykonaj `claude --cloud "zadanie"`'
  - was: 'Działa tylko z GitHubem, inne repozytoria są niedostępne'
    now: 'Repozytorium z GitLab albo Bitbucket można wysłać jako archiwum, ale sesja nie wypchnie wyniku z powrotem'
    how: 'Ustaw `CCR_FORCE_BUNDLE=1` albo użyj własnego GitLab CI'
---

## Pierwsze uruchomienie

1. Otwórz claude.ai/code i zaloguj się.
2. Podłącz GitHub i wybierz repozytoria.
3. Utwórz środowisko i poziom dostępu do sieci.
4. Opisz zadanie.

```text title="Zadanie dla chmury"
Sprawdź pokrycie testami w src/billing.
Dopisz testy zwrotów i płatności częściowej.
Gdy wszystko będzie zielone, otwórz pull request.
```

Repozytorium jest kopiowane na maszynę wirtualną. Claude pracuje tam i wysyła gałąź do GitHuba.

## Z terminala do chmury i z powrotem

```bash title="Terminal"
claude --cloud "Zaktualizuj zależności i napraw to, co się zepsuło"
claude --teleport
```

`--teleport` zabiera sesję z chmury do ciebie. Potrzebne są to samo konto, kopia tego samego repozytorium i czysty stan Git: zrób commit albo odłóż swoje zmiany do stash.

## Dostęp do sieci

| Poziom | Co jest dozwolone |
| --- | --- |
| None | Nic |
| Limited | Rejestry pakietów, GitHub i domeny z twojej listy |
| Full | Dowolne strony |

Zaczynaj od Limited. Jeśli testy sięgają do zewnętrznego API, dodaj jego domenę, inaczej żądania się nie powiodą.

## Zależności

Jeśli repozytorium jest używane i lokalnie, i w chmurze, zainstaluj zależności hookiem. Zmienna `CLAUDE_CODE_REMOTE` ma wartość `true` tylko w chmurze.

```bash title=".claude/hooks/cloud-setup.sh"
#!/bin/bash
[ "$CLAUDE_CODE_REMOTE" = "true" ] || exit 0

cd "$CLAUDE_PROJECT_DIR" || exit 1
[ -f package-lock.json ] && npm ci --silent
[ -f requirements.txt ] && pip install -q -r requirements.txt
exit 0
```

Podłącza się go w [SessionStart](../hooks-session/). Do pakietów systemowych nadaje się setup script w ustawieniach środowiska: jego wynik trafia do pamięci podręcznej.

## Chmura czy komputer

| Sytuacja | Gdzie |
| --- | --- |
| Kilka niezależnych zadań naraz | Chmura |
| Drobna zmiana w drodze | Chmura z telefonu |
| Potrzebna lokalna baza, urządzenie albo sekrety | Komputer |
| Często zaglądasz i poprawiasz na bieżąco | Komputer |

Jest i trzecia droga. `/remote-control` zostawia sesję na twoim komputerze, a sterować nią można z telefonu.

> Nie wpisuj haseł produkcyjnych do zmiennych środowiska w chmurze. Załóż osobne klucze testowe z minimalnymi uprawnieniami.
