---
title: 'Instalacja na macOS, Windows i Linuksie'
card: 'Jedno polecenie dla każdego systemu i omówienie częstych błędów.'
now:
  - 'Natywny instalator nie wymaga Node.js i sam aktualizuje się w tle.'
  - 'Na Windows uprawnienia administratora nie są potrzebne. Warto mieć Git for Windows: bez niego Claude działa przez PowerShell.'
  - 'Na Windows sandbox dla poleceń jest dostępny tylko w WSL2.'
changes:
  - was: 'Przy błędzie uprawnień uruchom instalator przez `sudo`'
    now: 'Instalator zapisuje do folderu domowego: `~/.local/bin/claude`. `sudo` nie jest potrzebne'
    how: 'Jeśli wcześniej instalowałeś przez `sudo`, usuń starą wersję i zainstaluj ponownie bez niego'
  - was: 'Pakiet npm to osobna wersja na Node.js'
    now: 'npm instaluje ten sam gotowy plik binarny. Node.js 18+ potrzebuje tylko samo npm'
    how: 'Aktualizuj tak: `npm install -g @anthropic-ai/claude-code@latest`. Polecenie `npm update -g` może zostawić starą wersję'
  - was: 'Jeśli antywirus blokuje instalację, wyłącz ochronę'
    now: 'Są kanały pakietów: WinGet, Homebrew, apt, dnf, apk'
    how: 'Zainstaluj przez `winget install Anthropic.ClaudeCode` i nie wyłączaj antywirusa'
---

## Czego potrzebujesz

- macOS 13+, Windows 10 (1809) lub nowszy, Ubuntu 20.04+, Debian 10+ albo Alpine 3.19+;
- 4 GB pamięci RAM;
- płatne konto Claude albo konto Console.

## Windows

Otwórz PowerShell. Na początku linii powinno być `PS`.

```powershell title="PowerShell"
irm https://claude.ai/install.ps1 | iex
```

Inne warianty:

```powershell title="WinGet (aktualizacja ręczna)"
winget install Anthropic.ClaudeCode
```

```bash title="Wiersz polecenia CMD"
curl -fsSL https://claude.ai/install.cmd -o install.cmd && install.cmd && del install.cmd
```

WSL2 wybierz, jeśli projekt żyje w Linuksie albo potrzebujesz sandboxa. W WSL użyj polecenia dla Linuksa.

## macOS, Linux i WSL

```bash title="Terminal"
curl -fsSL https://claude.ai/install.sh | bash
```

```bash title="Homebrew (aktualizacja ręczna)"
brew install --cask claude-code
```

## Sprawdzenie

Otwórz nowe okno terminala, żeby odświeżyć `PATH`.

```bash title="Terminal"
claude --version
claude doctor
```

`claude doctor` pokazuje sposób instalacji, stan aktualizacji i błędy w plikach ustawień.

## Częste błędy

| Co widzisz | Przyczyna | Co zrobić |
| --- | --- | --- |
| Nie znaleziono `claude` | Terminal pamięta stary `PATH` | Otwórz nowe okno, a potem sprawdź, czy `~/.local/bin` jest w `PATH` |
| `The token '&&' is not a valid statement separator` | Polecenie dla CMD uruchomiono w PowerShell | Weź polecenie dla PowerShell |
| `'irm' is not recognized` | Polecenie dla PowerShell uruchomiono w CMD | Otwórz PowerShell |
| Dwie wersje naraz | Została instalacja przez npm | Usuń ją poleceniem poniżej |

```bash title="Przejście z npm na wersję natywną"
npm uninstall -g @anthropic-ai/claude-code
curl -fsSL https://claude.ai/install.sh | bash
```
