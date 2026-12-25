---
title: 'PreToolUse i PostToolUse'
card: 'Zabraniamy niebezpiecznych rzeczy przed startem i formatujemy kod po zmianie.'
now:
  - 'Kod wyjścia 2 w PreToolUse zatrzymuje działanie. Tekst ze stderr zobaczy Claude.'
  - 'Kod 1 niczego nie blokuje: to po prostu błąd hooka.'
  - '`matcher` porównuje tylko nazwę narzędzia. Polecenie filtruje pole `if`.'
  - 'Hooki działają też wewnątrz subagentów.'
changes:
  - was: 'Polecenie można podać w `matcher`: `Bash(npm install)`'
    now: '`matcher` to nazwa narzędzia, taki zapis nie pasuje do niczego'
    how: 'Zostaw `"matcher": "Bash"` i dodaj w hooku `"if": "Bash(npm install *)"`'
  - was: 'Kod 2 blokuje tylko w PreToolUse'
    now: 'Zatrzymuje też UserPromptSubmit, Stop, SubagentStop, PreCompact i inne zdarzenia'
    how: 'Sprawdź tabelę Exit code 2 behavior per event. W PostToolUse na anulowanie jest za późno, ale Claude zobaczy komunikat'
  - was: 'Hook, który padł, i tak przepuszcza działanie i nie da się tego zmienić'
    now: 'Jest pole `onFailure: "block"`'
    how: 'Dodaj je w hookach odpowiedzialnych za bezpieczeństwo'
  - was: 'Hook szuka w poleceniu `-r` albo `-f`'
    now: 'Takie sprawdzenie z kursu łapie też niewinne `grep -r` czy `tail -f`'
    how: 'Sprawdzaj samo polecenie `rm`, jak w przykładzie poniżej'
---

## Kody wyjścia

| Kod | Co się dzieje |
| --- | --- |
| `0` | Hook się nie sprzeciwia. Dalej decydują zwykłe uprawnienia |
| `2` | Działanie anulowano, powód ze stderr trafia do Claude |
| każdy inny | Błąd samego hooka, działanie trwa dalej |

Typowy błąd: napisać `exit 1` i myśleć, że zakaz działa.

## Zakaz rm -r

```json title=".claude/settings.json"
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "node",
            "args": ["${CLAUDE_PROJECT_DIR}/.claude/hooks/block-rm.mjs"],
            "onFailure": "block"
          }
        ]
      }
    ]
  }
}
```

```javascript title=".claude/hooks/block-rm.mjs"
import { readFileSync } from 'node:fs';

const { tool_input } = JSON.parse(readFileSync(0, 'utf8'));
const command = tool_input?.command ?? '';

// rm z flagą -r, -R, -rf, -fr albo --recursive w dowolnej części polecenia
const recursiveRm = /(^|[\s;&|(])rm\s+(-\S+\s+)*(-[a-z]*r|--recursive)/i;

if (recursiveRm.test(command)) {
  console.error('Usuwanie rekurencyjne jest zabronione. Podaj folder, usunę go sam.');
  process.exit(2);
}
```

Sprawdź skrypt, zanim na nim polegniesz:

```bash title="Terminal"
echo '{"tool_input":{"command":"rm -rf build"}}' | node .claude/hooks/block-rm.mjs; echo "kod $?"
echo '{"tool_input":{"command":"grep -r TODO src"}}' | node .claude/hooks/block-rm.mjs; echo "kod $?"
```

Pierwszy wiersz powinien dać `kod 2`, drugi `kod 0`.

> To ochrona przed przypadkiem, a nie przed złą wolą: folder można usunąć też przez Pythona. Ważne dane trzymaj w Git i w kopii zapasowej.

To samo sprawdzenie w Bash, jeśli zainstalowano `jq`:

```bash title=".claude/hooks/block-rm.sh"
#!/bin/bash
command=$(jq -r '.tool_input.command // empty') || exit 2

if grep -qiE '(^|[[:space:];&|(])rm[[:space:]]+(-[^[:space:]]+[[:space:]]+)*(-[a-z]*r|--recursive)' <<< "$command"; then
  echo 'Usuwanie rekurencyjne jest zabronione.' >&2
  exit 2
fi
```

## Formatowanie po zmianie

```json title=".claude/settings.json"
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          {
            "type": "command",
            "command": "node",
            "args": ["${CLAUDE_PROJECT_DIR}/.claude/hooks/format.mjs"]
          }
        ]
      }
    ]
  }
}
```

```javascript title=".claude/hooks/format.mjs"
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const { tool_input } = JSON.parse(readFileSync(0, 'utf8'));
const file = tool_input?.file_path;

if (!file || !/\.(ts|tsx|js|jsx|json|css)$/.test(file)) process.exit(0);

const prettier = join(process.env.CLAUDE_PROJECT_DIR, 'node_modules/prettier/bin/prettier.cjs');
const result = spawnSync(process.execPath, [prettier, '--write', file], { encoding: 'utf8' });

if (result.status !== 0) {
  console.error(result.stderr);
  process.exit(2);
}
```

Kod 2 niczego tu nie anuluje: plik jest już zapisany. Za to Claude zobaczy błąd Prettiera i poprawi składnię.

## Filtry

| `matcher` | Zadziała dla |
| --- | --- |
| `"Bash"` | Dowolnego polecenia Bash |
| `"Edit\|Write"` | Zmiany i tworzenia pliku |
| `"mcp__github__.*"` | Wszystkich narzędzi serwera github |
| `"*"`, `""` albo bez pola | Wszystkiego |

Wielkość liter ma znaczenie: `bash` nie pasuje. Polecenie albo plik doprecyzuje `if`:

```json title="Fragment hooka"
{
  "matcher": "Bash",
  "hooks": [
    {
      "type": "command",
      "if": "Bash(git push *)",
      "command": "npm test"
    }
  ]
}
```

Tutaj `npm test` z błędem zwróci kod 1 i push i tak się wykona. Żeby go zatrzymać, napisz `npm test || exit 2`.

## Uprawnienia czy hook

Prosty zakaz według wzorca zapisz w [uprawnieniach](../permissions/): `"deny": ["Bash(rm -rf *)"]`. Hook jest potrzebny, gdy decyzja zależy od warunków: gałęzi, pory, zawartości pliku.
