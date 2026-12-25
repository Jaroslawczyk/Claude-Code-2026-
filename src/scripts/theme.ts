export function setupTheme(): void {
  const root = document.documentElement;
  const button = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  if (!button) return;

  const render = () => {
    const dark = root.dataset['theme'] === 'dark';
    button.textContent = dark ? 'Светлая бумага' : 'Тёмная бумага';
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
