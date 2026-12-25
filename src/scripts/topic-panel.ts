export function setupTopicPanel(): void {
  const panel = document.querySelector<HTMLElement>('#topics');
  if (!panel) return;

  const scrollToCurrent = () => {
    const current = panel.querySelector<HTMLElement>('[aria-current="page"]');
    if (current) panel.scrollTop = current.offsetTop - panel.clientHeight / 3;
  };
  scrollToCurrent();
  panel.addEventListener('toggle', scrollToCurrent);

  const input = panel.querySelector<HTMLInputElement>('input[type="search"]');
  const empty = panel.querySelector<HTMLElement>('[data-empty]');
  input?.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();
    let found = 0;
    for (const group of panel.querySelectorAll<HTMLElement>('[data-group]')) {
      let visible = 0;
      for (const card of group.querySelectorAll<HTMLElement>('[data-search]')) {
        const match = card.dataset['search']!.includes(query);
        card.hidden = !match;
        if (match) visible += 1;
      }
      group.hidden = visible === 0;
      found += visible;
    }
    if (empty) empty.hidden = found > 0;
  });
}
