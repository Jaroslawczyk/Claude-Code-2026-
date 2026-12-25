// Выполняется до отрисовки, чтобы не мигала чужая тема. Поэтому это обычный JS, а не модуль.
(function () {
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) { /* хранилище закрыто настройками браузера */ }
  var dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
})();
