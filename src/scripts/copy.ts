export function setupCopyButtons(): void {
  const { copyIdle = '', copyDone = '', copyManual = '' } = document.body.dataset;

  document.addEventListener('click', async (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>('[data-copy]');
    const code = button?.closest('.ide')?.querySelector('pre code');
    if (!button || !code) return;

    try {
      await navigator.clipboard.writeText(code.textContent ?? '');
      button.textContent = copyDone;
    } catch {
      // Браузер закрыл Clipboard API: копируем выделение старым способом.
      getSelection()?.selectAllChildren(code);
      button.textContent = document.execCommand('copy') ? copyDone : copyManual;
    }
    setTimeout(() => (button.textContent = copyIdle), 2000);
  });
}
