import type { Lang } from '../i18n/ui.ts';

export interface Question {
  /** Индекс верного варианта, один для всех языков. */
  answer: number;
  /** Тема с разбором. */
  topic: string;
  text: Record<Lang, { question: string; options: string[]; why: string }>;
}

export const questions: Question[] = [
  {
    answer: 1,
    topic: 'sessions',
    text: {
      ru: {
        question: 'Какая команда продолжит последний диалог в этой папке?',
        options: ['`claude`', '`claude -c`', '`claude -p`', '`/clear`'],
        why: 'Просто `claude` начинает новую сессию, `-p` отвечает один раз и завершается.',
      },
      en: {
        question: 'Which command continues the last conversation in this folder?',
        options: ['`claude`', '`claude -c`', '`claude -p`', '`/clear`'],
        why: 'Plain `claude` starts a new session, and `-p` answers once and exits.',
      },
      pl: {
        question: 'Które polecenie wznowi ostatnią rozmowę w tym folderze?',
        options: ['`claude`', '`claude -c`', '`claude -p`', '`/clear`'],
        why: 'Samo `claude` zaczyna nową sesję, a `-p` odpowiada raz i kończy pracę.',
      },
    },
  },
  {
    answer: 1,
    topic: 'headless',
    text: {
      ru: {
        question: 'Что сделает `claude -p "запрос"`?',
        options: ['Откроет диалог с готовым запросом', 'Ответит и сразу завершится', 'Покажет план без ответа', 'Очистит историю'],
        why: 'Это режим для скриптов: результат идёт в стандартный вывод.',
      },
      en: {
        question: 'What does `claude -p "request"` do?',
        options: ['Opens a conversation with the request filled in', 'Answers and exits at once', 'Shows a plan without an answer', 'Clears the history'],
        why: 'This is the mode for scripts: the result goes to standard output.',
      },
      pl: {
        question: 'Co zrobi `claude -p "prośba"`?',
        options: ['Otworzy rozmowę z gotową prośbą', 'Odpowie i od razu zakończy pracę', 'Pokaże plan bez odpowiedzi', 'Wyczyści historię'],
        why: 'To tryb dla skryptów: wynik trafia na standardowe wyjście.',
      },
    },
  },
  {
    answer: 2,
    topic: 'context',
    text: {
      ru: {
        question: 'Задача закончена, начинаете другую. Что набрать?',
        options: ['`/compact`', '`/rewind`', '`/clear`', '`/context`'],
        why: '`/compact` нужен, когда продолжаете ту же задачу. Старый диалог после `/clear` остаётся в `/resume`.',
      },
      en: {
        question: 'The task is done and you are starting another one. What do you type?',
        options: ['`/compact`', '`/rewind`', '`/clear`', '`/context`'],
        why: '`/compact` is for continuing the same task. After `/clear` the old conversation stays in `/resume`.',
      },
      pl: {
        question: 'Zadanie skończone, zaczynasz następne. Co wpisujesz?',
        options: ['`/compact`', '`/rewind`', '`/clear`', '`/context`'],
        why: '`/compact` przydaje się, gdy kontynuujesz to samo zadanie. Po `/clear` stara rozmowa zostaje w `/resume`.',
      },
    },
  },
  {
    answer: 2,
    topic: 'rewind',
    text: {
      ru: {
        question: 'Какое действие в `/rewind` обычно самое безопасное?',
        options: ['Restore code', 'Restore conversation', 'Restore code and conversation', 'Любое, разницы нет'],
        why: 'Код и память Claude возвращаются в одну точку, поэтому не расходятся.',
      },
      en: {
        question: 'Which `/rewind` action is usually the safest?',
        options: ['Restore code', 'Restore conversation', 'Restore code and conversation', 'Any of them, there is no difference'],
        why: 'The code and Claude\'s memory return to the same point, so they stay in step.',
      },
      pl: {
        question: 'Które działanie w `/rewind` jest zwykle najbezpieczniejsze?',
        options: ['Restore code', 'Restore conversation', 'Restore code and conversation', 'Każde, nie ma różnicy'],
        why: 'Kod i pamięć Claude wracają do tego samego punktu, więc się nie rozjeżdżają.',
      },
    },
  },
  {
    answer: 1,
    topic: 'rewind',
    text: {
      ru: {
        question: 'Чего отмотка точно не вернёт?',
        options: ['Правку, сделанную инструментом Edit', 'Файл, который удалил `rm` и который Claude не правил', 'Последнюю реплику', 'Новый файл от Write'],
        why: 'Снимки делаются для файлов, которые Claude правил своими инструментами. Для остального нужен Git.',
      },
      en: {
        question: 'What will a rewind definitely not bring back?',
        options: ['A change made with the Edit tool', 'A file deleted by `rm` that Claude never edited', 'The last message', 'A new file from Write'],
        why: 'Snapshots cover files Claude changed with its own tools. For everything else you need Git.',
      },
      pl: {
        question: 'Czego cofnięcie na pewno nie przywróci?',
        options: ['Zmiany zrobionej narzędziem Edit', 'Pliku usuniętego przez `rm`, którego Claude nie edytował', 'Ostatniej wiadomości', 'Nowego pliku z Write'],
        why: 'Migawki obejmują pliki zmienione narzędziami Claude. Do reszty potrzebny jest Git.',
      },
    },
  },
  {
    answer: 2,
    topic: 'permissions',
    text: {
      ru: {
        question: 'Правило `allow` разрешает `Bash(git *)`, а `deny` запрещает `Bash(git push *)`. Что будет с `git push`?',
        options: ['Выполнится', 'Claude спросит', 'Будет отклонён', 'Зависит от порядка в файле'],
        why: 'Порядок проверки всегда один: `deny`, `ask`, `allow`.',
      },
      en: {
        question: 'An `allow` rule permits `Bash(git *)` and a `deny` rule blocks `Bash(git push *)`. What happens to `git push`?',
        options: ['It runs', 'Claude asks', 'It is refused', 'It depends on the order in the file'],
        why: 'The order of checks never changes: `deny`, `ask`, `allow`.',
      },
      pl: {
        question: 'Reguła `allow` dopuszcza `Bash(git *)`, a `deny` blokuje `Bash(git push *)`. Co się stanie z `git push`?',
        options: ['Wykona się', 'Claude zapyta', 'Zostanie odrzucony', 'Zależy od kolejności w pliku'],
        why: 'Kolejność sprawdzania jest zawsze taka sama: `deny`, `ask`, `allow`.',
      },
    },
  },
  {
    answer: 1,
    topic: 'permissions',
    text: {
      ru: {
        question: 'Как защитить `.env` от изменений?',
        options: ['`Write(.env)` в `deny`', '`Edit(.env)` в `deny`', 'Просьба в `CLAUDE.md`', '`Glob(.env)` в `deny`'],
        why: 'Пути проверяются только правилами `Edit` и `Read`. Запись `Write(путь)` не действует.',
      },
      en: {
        question: 'How do you protect `.env` from being changed?',
        options: ['`Write(.env)` in `deny`', '`Edit(.env)` in `deny`', 'A request in `CLAUDE.md`', '`Glob(.env)` in `deny`'],
        why: 'Paths are checked only by `Edit` and `Read` rules. `Write(path)` has no effect.',
      },
      pl: {
        question: 'Jak ochronić `.env` przed zmianą?',
        options: ['`Write(.env)` w `deny`', '`Edit(.env)` w `deny`', 'Prośba w `CLAUDE.md`', '`Glob(.env)` w `deny`'],
        why: 'Ścieżki sprawdzają tylko reguły `Edit` i `Read`. Zapis `Write(ścieżka)` nie działa.',
      },
    },
  },
  {
    answer: 1,
    topic: 'claude-md',
    text: {
      ru: {
        question: 'Что делает `/init`?',
        options: ['Сбрасывает настройки', 'Изучает проект и готовит черновик `CLAUDE.md`', 'Создаёт репозиторий Git', 'Запускает тесты'],
        why: 'Черновик стоит прочитать и сократить до того, чего не видно из кода.',
      },
      en: {
        question: 'What does `/init` do?',
        options: ['Resets the settings', 'Studies the project and drafts `CLAUDE.md`', 'Creates a Git repository', 'Runs the tests'],
        why: 'Read the draft and cut it down to what the code itself does not show.',
      },
      pl: {
        question: 'Co robi `/init`?',
        options: ['Resetuje ustawienia', 'Bada projekt i przygotowuje szkic `CLAUDE.md`', 'Tworzy repozytorium Git', 'Uruchamia testy'],
        why: 'Szkic warto przeczytać i skrócić do tego, czego nie widać w kodzie.',
      },
    },
  },
  {
    answer: 2,
    topic: 'claude-md',
    text: {
      ru: {
        question: 'Что лучше написать в `~/.claude/CLAUDE.md`?',
        options: ['Список обработчиков API проекта', 'Версию React в проекте', 'Ваши привычки для всех проектов', 'Пароль от тестовой базы'],
        why: 'Этот файл загружается везде. Сведения о проекте держите в самом проекте, а пароли не храните в этих файлах вообще.',
      },
      en: {
        question: 'What belongs in `~/.claude/CLAUDE.md`?',
        options: ['The list of the project\'s API handlers', 'The React version of a project', 'Your habits for all projects', 'The test database password'],
        why: 'This file loads everywhere. Keep project facts in the project, and never store passwords in these files.',
      },
      pl: {
        question: 'Co warto wpisać do `~/.claude/CLAUDE.md`?',
        options: ['Listę endpointów API projektu', 'Wersję React w projekcie', 'Swoje nawyki dla wszystkich projektów', 'Hasło do bazy testowej'],
        why: 'Ten plik ładuje się wszędzie. Informacje o projekcie trzymaj w projekcie, a haseł nie zapisuj w tych plikach wcale.',
      },
    },
  },
  {
    answer: 1,
    topic: 'custom-commands',
    text: {
      ru: {
        question: 'Вы запустили `/compare a.ts b.ts`. Чему равен `$1`?',
        options: ['`a.ts`', '`b.ts`', '`a.ts b.ts`', 'Пустой строке'],
        why: 'Нумерация идёт с нуля: `$0` это `a.ts`, `$1` это `b.ts`. В курсе было наоборот, поведение изменилось.',
      },
      en: {
        question: 'You ran `/compare a.ts b.ts`. What is `$1`?',
        options: ['`a.ts`', '`b.ts`', '`a.ts b.ts`', 'An empty string'],
        why: 'Numbering starts at zero: `$0` is `a.ts` and `$1` is `b.ts`. The course said otherwise, and the behaviour has changed.',
      },
      pl: {
        question: 'Uruchamiasz `/compare a.ts b.ts`. Ile wynosi `$1`?',
        options: ['`a.ts`', '`b.ts`', '`a.ts b.ts`', 'Pusty tekst'],
        why: 'Numeracja zaczyna się od zera: `$0` to `a.ts`, a `$1` to `b.ts`. W kursie było odwrotnie, zachowanie się zmieniło.',
      },
    },
  },
  {
    answer: 1,
    topic: 'skills',
    text: {
      ru: {
        question: 'Что точнее всего описывает скилл?',
        options: ['Отдельный Claude в своём контексте', 'Инструкция, которая загружается, когда нужна', 'Команда, которая срабатывает по событию', 'Файл с переменными проекта'],
        why: 'Постоянно в контексте лежит только описание, поэтому скиллов может быть много.',
      },
      en: {
        question: 'What describes a skill best?',
        options: ['A separate Claude with its own context', 'An instruction that loads when it is needed', 'A command that fires on an event', 'A file with project variables'],
        why: 'Only the description stays in the context, so you can have many skills.',
      },
      pl: {
        question: 'Co najtrafniej opisuje skill?',
        options: ['Osobny Claude z własnym kontekstem', 'Instrukcja ładowana wtedy, gdy jest potrzebna', 'Polecenie uruchamiane przez zdarzenie', 'Plik ze zmiennymi projektu'],
        why: 'W kontekście stale jest tylko opis, dlatego skilli może być dużo.',
      },
    },
  },
  {
    answer: 1,
    topic: 'skills-vs-subagents',
    text: {
      ru: {
        question: 'Нужно найти все места, где используется класс `User`. Что выбрать?',
        options: ['Скилл', 'Субагента', 'Хук Stop', 'Правило в `CLAUDE.md`'],
        why: 'Поиск читает много файлов. Субагент сделает это у себя и вернёт короткий список.',
      },
      en: {
        question: 'You need every place where the `User` class is used. What do you choose?',
        options: ['A skill', 'A subagent', 'A Stop hook', 'A rule in `CLAUDE.md`'],
        why: 'The search reads many files. A subagent does that on its side and returns a short list.',
      },
      pl: {
        question: 'Trzeba znaleźć wszystkie miejsca użycia klasy `User`. Co wybierasz?',
        options: ['Skill', 'Subagenta', 'Hook Stop', 'Regułę w `CLAUDE.md`'],
        why: 'Wyszukiwanie czyta wiele plików. Subagent zrobi to u siebie i zwróci krótką listę.',
      },
    },
  },
  {
    answer: 1,
    topic: 'subagents',
    text: {
      ru: {
        question: 'Как создать субагента в конце 2026 года?',
        options: ['В меню `/agents`', 'Попросить Claude или добавить файл в `.claude/agents/`', 'Командой `/task`', 'Только через плагин'],
        why: 'Интерактивное меню `/agents` убрали после версии 2.1.197.',
      },
      en: {
        question: 'How do you create a subagent at the end of 2026?',
        options: ['In the `/agents` menu', 'Ask Claude or add a file to `.claude/agents/`', 'With the `/task` command', 'Only through a plugin'],
        why: 'The interactive `/agents` menu was removed after version 2.1.197.',
      },
      pl: {
        question: 'Jak utworzyć subagenta pod koniec 2026 roku?',
        options: ['W menu `/agents`', 'Poprosić Claude albo dodać plik do `.claude/agents/`', 'Poleceniem `/task`', 'Tylko przez wtyczkę'],
        why: 'Interaktywne menu `/agents` usunięto po wersji 2.1.197.',
      },
    },
  },
  {
    answer: 1,
    topic: 'subagents',
    text: {
      ru: {
        question: 'Чем опасны параллельные субагенты, которые пишут код?',
        options: ['Сбросят модель', 'Затрут правки друг друга в одном файле', 'Очистят контекст', 'Отключат хуки'],
        why: 'Дайте им разные файлы или отдельные копии через `isolation: worktree`.',
      },
      en: {
        question: 'What is the danger of parallel subagents that write code?',
        options: ['They reset the model', 'They overwrite each other\'s changes in the same file', 'They clear the context', 'They switch off hooks'],
        why: 'Give them different files or separate copies with `isolation: worktree`.',
      },
      pl: {
        question: 'Czym grożą równoległe subagenty, które piszą kod?',
        options: ['Zresetują model', 'Nadpiszą sobie zmiany w tym samym pliku', 'Wyczyszczą kontekst', 'Wyłączą hooki'],
        why: 'Daj im różne pliki albo osobne kopie przez `isolation: worktree`.',
      },
    },
  },
  {
    answer: 1,
    topic: 'hooks-basics',
    text: {
      ru: {
        question: 'Чем хук надёжнее просьбы в `CLAUDE.md`?',
        options: ['Быстрее работает', 'Его запускает программа, а не решение модели', 'Не требует настройки', 'Работает только в облаке'],
        why: 'Просьбу модель может пропустить, а хук сработает на каждое событие.',
      },
      en: {
        question: 'Why is a hook more reliable than a request in `CLAUDE.md`?',
        options: ['It works faster', 'The program runs it, the model does not decide', 'It needs no setup', 'It works only in the cloud'],
        why: 'The model can miss a request, while a hook fires on every event.',
      },
      pl: {
        question: 'Dlaczego hook jest pewniejszy niż prośba w `CLAUDE.md`?',
        options: ['Działa szybciej', 'Uruchamia go program, a nie decyzja modelu', 'Nie wymaga konfiguracji', 'Działa tylko w chmurze'],
        why: 'Prośbę model może pominąć, a hook zadziała przy każdym zdarzeniu.',
      },
    },
  },
  {
    answer: 2,
    topic: 'hooks-tools',
    text: {
      ru: {
        question: 'Каким кодом PreToolUse отменяет действие?',
        options: ['0', '1', '2', '255'],
        why: 'Код 1 означает ошибку самого хука, и действие продолжается.',
      },
      en: {
        question: 'Which exit code makes PreToolUse cancel the action?',
        options: ['0', '1', '2', '255'],
        why: 'Code 1 means the hook itself failed, and the action goes ahead.',
      },
      pl: {
        question: 'Jakim kodem PreToolUse anuluje działanie?',
        options: ['0', '1', '2', '255'],
        why: 'Kod 1 oznacza błąd samego hooka, a działanie jest kontynuowane.',
      },
    },
  },
  {
    answer: 1,
    topic: 'hooks-tools',
    text: {
      ru: {
        question: 'Хук нужен только для `git push`. Где это указать?',
        options: ['`"matcher": "Bash(git push *)"`', '`"if": "Bash(git push *)"`', '`"command": "git push"`', 'В `CLAUDE.md`'],
        why: '`matcher` сравнивает имя инструмента, а команду проверяет `if`.',
      },
      en: {
        question: 'You need a hook only for `git push`. Where do you say so?',
        options: ['`"matcher": "Bash(git push *)"`', '`"if": "Bash(git push *)"`', '`"command": "git push"`', 'In `CLAUDE.md`'],
        why: '`matcher` compares the tool name, and `if` checks the command.',
      },
      pl: {
        question: 'Hook jest potrzebny tylko dla `git push`. Gdzie to zapisać?',
        options: ['`"matcher": "Bash(git push *)"`', '`"if": "Bash(git push *)"`', '`"command": "git push"`', 'W `CLAUDE.md`'],
        why: '`matcher` porównuje nazwę narzędzia, a polecenie sprawdza `if`.',
      },
    },
  },
  {
    answer: 0,
    topic: 'hooks-session',
    text: {
      ru: {
        question: 'Какое событие подойдёт, чтобы поставить зависимости в начале работы?',
        options: ['SessionStart', 'Stop', 'SubagentStop', 'PreCompact'],
        why: 'С фильтром `startup` хук не будет повторяться после `/clear`.',
      },
      en: {
        question: 'Which event suits installing dependencies when work begins?',
        options: ['SessionStart', 'Stop', 'SubagentStop', 'PreCompact'],
        why: 'With the `startup` filter the hook does not repeat after `/clear`.',
      },
      pl: {
        question: 'Które zdarzenie nadaje się do instalacji zależności na początku pracy?',
        options: ['SessionStart', 'Stop', 'SubagentStop', 'PreCompact'],
        why: 'Z filtrem `startup` hook nie powtórzy się po `/clear`.',
      },
    },
  },
  {
    answer: 1,
    topic: 'hooks-events',
    text: {
      ru: {
        question: 'Где хранить личный хук со звуком, чтобы он не попал в Git?',
        options: ['`.claude/settings.json`', '`.claude/settings.local.json`', '`package.json`', '`.mcp.json`'],
        why: 'Общие настройки команды лежат в `settings.json`, личные в `settings.local.json` или в домашней папке.',
      },
      en: {
        question: 'Where do you keep a personal sound hook so that it stays out of Git?',
        options: ['`.claude/settings.json`', '`.claude/settings.local.json`', '`package.json`', '`.mcp.json`'],
        why: 'Shared team settings live in `settings.json`, personal ones in `settings.local.json` or in your home folder.',
      },
      pl: {
        question: 'Gdzie trzymać osobisty hook z dźwiękiem, żeby nie trafił do Git?',
        options: ['`.claude/settings.json`', '`.claude/settings.local.json`', '`package.json`', '`.mcp.json`'],
        why: 'Wspólne ustawienia zespołu są w `settings.json`, a osobiste w `settings.local.json` albo w folderze domowym.',
      },
    },
  },
  {
    answer: 1,
    topic: 'mcp',
    text: {
      ru: {
        question: 'Какой транспорт выбрать для удалённого сервера MCP?',
        options: ['SSE', 'HTTP', 'stdio', 'FTP'],
        why: 'SSE устарел, stdio нужен для программ на вашем компьютере.',
      },
      en: {
        question: 'Which transport do you choose for a remote MCP server?',
        options: ['SSE', 'HTTP', 'stdio', 'FTP'],
        why: 'SSE is deprecated, and stdio is for programs on your computer.',
      },
      pl: {
        question: 'Jaki transport wybrać dla zdalnego serwera MCP?',
        options: ['SSE', 'HTTP', 'stdio', 'FTP'],
        why: 'SSE jest przestarzały, a stdio służy programom na twoim komputerze.',
      },
    },
  },
];
