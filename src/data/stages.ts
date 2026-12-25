import type { Lang } from '../i18n/ui.ts';

export const stages: { id: number; text: Record<Lang, { title: string; goal: string }> }[] = [
  {
    id: 1,
    text: {
      ru: { title: 'Знакомство', goal: 'Понять, что это за инструмент, сколько он стоит и какую модель брать.' },
      en: { title: 'Getting to know it', goal: 'Learn what the tool is, what it costs and which model to pick.' },
      pl: { title: 'Poznanie narzędzia', goal: 'Zrozumieć, czym jest to narzędzie, ile kosztuje i który model wybrać.' },
    },
  },
  {
    id: 2,
    text: {
      ru: { title: 'Первый запуск', goal: 'Поставить, войти в аккаунт и впервые изменить код чужими руками.' },
      en: { title: 'First launch', goal: 'Install it, sign in and let someone else change your code for the first time.' },
      pl: { title: 'Pierwsze uruchomienie', goal: 'Zainstalować, zalogować się i po raz pierwszy zmienić kod cudzymi rękami.' },
    },
  },
  {
    id: 3,
    text: {
      ru: { title: 'Ежедневная работа', goal: 'Настроить права, держать контекст чистым и уметь отматывать назад.' },
      en: { title: 'Daily work', goal: 'Set permissions, keep the context clean and know how to rewind.' },
      pl: { title: 'Codzienna praca', goal: 'Ustawić uprawnienia, utrzymać czysty kontekst i umieć się cofnąć.' },
    },
  },
  {
    id: 4,
    text: {
      ru: { title: 'Память проекта', goal: 'Один раз записать правила и больше их не повторять.' },
      en: { title: 'Project memory', goal: 'Write the rules down once and stop repeating them.' },
      pl: { title: 'Pamięć projektu', goal: 'Raz zapisać zasady i więcej ich nie powtarzać.' },
    },
  },
  {
    id: 5,
    text: {
      ru: { title: 'Скиллы и агенты', goal: 'Превратить повторяющиеся просьбы в команды, а разведку поручить помощникам.' },
      en: { title: 'Skills and agents', goal: 'Turn repeated requests into commands and hand research to helpers.' },
      pl: { title: 'Skille i agenci', goal: 'Zamienić powtarzane prośby w polecenia, a rozpoznanie zlecić pomocnikom.' },
    },
  },
  {
    id: 6,
    text: {
      ru: { title: 'Хуки', goal: 'Автоматизировать то, что должно срабатывать всегда, а не «обычно».' },
      en: { title: 'Hooks', goal: 'Automate what must happen every time, not just “usually”.' },
      pl: { title: 'Hooki', goal: 'Zautomatyzować to, co ma działać zawsze, a nie „zwykle”.' },
    },
  },
  {
    id: 7,
    text: {
      ru: { title: 'Интеграции', goal: 'Подключить внешние сервисы, облако и запуск из скриптов.' },
      en: { title: 'Integrations', goal: 'Connect external services, the cloud and scripted runs.' },
      pl: { title: 'Integracje', goal: 'Podłączyć usługi zewnętrzne, chmurę i uruchamianie ze skryptów.' },
    },
  },
];
