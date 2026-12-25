export function setupTheme(): void {
  const root = document.documentElement;
  const button = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  if (!button) return;

  const label = button.querySelector('[data-theme-label]');
  const render = () => {
    // На кнопке написано, какая тема включится.
    const next = root.dataset['theme'] === 'dark' ? 'light' : 'dark';
    if (label) label.textContent = button.dataset[next] ?? '';
  };

  button.addEventListener('click', () => {
    const next = root.dataset['theme'] === 'dark' ? 'light' : 'dark';
    root.dataset['theme'] = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Хранилище недоступно: тема просто не запомнится.
    }
    render();
  });
  render();
}
