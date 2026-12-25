export function setupCopyButtons(): void {
  document.addEventListener('click', async (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>('[data-copy]');
    const code = button?.closest('.ide')?.querySelector('pre code');
    if (!button || !code) return;

    try {
      await navigator.clipboard.writeText(code.textContent ?? '');
      button.textContent = 'Скопировано';
    } catch {
      // Браузер закрыл Clipboard API: копируем выделение старым способом.
      getSelection()?.selectAllChildren(code);
      button.textContent = document.execCommand('copy') ? 'Скопировано' : 'Нажмите Ctrl+C';
    }
    setTimeout(() => (button.textContent = 'Скопировать'), 2000);
  });
}
