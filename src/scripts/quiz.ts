const form = document.querySelector<HTMLFormElement>('.quiz');
const score = form?.querySelector<HTMLElement>('[data-score]');

form?.addEventListener('change', (event) => {
  const input = event.target as HTMLInputElement;
  const field = input.closest('fieldset');
  const note = field?.querySelector<HTMLElement>('[data-result] p');
  const verdict = note?.querySelector('strong');
  if (!field || !note || !verdict) return;

  const right = input.value === field.dataset['answer'];
  field.dataset['state'] = right ? 'right' : 'wrong';
  verdict.textContent = right ? 'Верно.' : 'Не совсем.';
  note.hidden = false;

  const done = form.querySelectorAll('[data-state]').length;
  const correct = form.querySelectorAll('[data-state="right"]').length;
  if (score) score.textContent = `Отвечено ${done} из ${form.querySelectorAll('fieldset').length}, верно ${correct}`;
});
form?.addEventListener('submit', (event) => event.preventDefault());
