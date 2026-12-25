// Проверка сайта после сборки: ссылки и якоря, рамки кода, полнота переводов, покрытие уроков.
import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';
import { posix } from 'node:path';
import { questions } from '../src/data/quiz.ts';
import { topicMeta } from '../src/data/topics.ts';
import { defaultLang, langs, type Lang } from '../src/i18n/ui.ts';

const BASE = '/Claude-Code-2026-/';
const ORIGIN = 'https://jaroslawczyk.github.io';
const pages = new Map(
  globSync('**/*.html', { cwd: 'dist' }).map((file) => {
    const path = file.replaceAll('\\', '/');
    return [BASE + path.replace(/index\.html$/, ''), readFileSync(`dist/${path}`, 'utf8')];
  }),
);
const perLang = topicMeta.length + 3; // темы, карта, «Что устарело», тест
assert.equal(pages.size, perLang * langs.length + 1, 'число страниц');

const broken: string[] = [];
for (const [url, html] of pages) {
  for (const [, link] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const target = new URL(link!.replaceAll('&amp;', '&'), ORIGIN + url);
    if (target.origin !== ORIGIN) continue;
    const page = pages.get(target.pathname);
    const isFile = target.pathname.startsWith(BASE) && existsSync(posix.join('dist', target.pathname.slice(BASE.length)));
    if (page === undefined && !isFile) broken.push(`${url} → ${link}`);
    const anchor = decodeURIComponent(target.hash.slice(1));
    if (page !== undefined && anchor && !page.includes(`id="${anchor}"`)) broken.push(`${url} → ${link} (нет якоря)`);
  }
  const count = (pattern: RegExp) => html.match(pattern)?.length ?? 0;
  assert.equal(count(/<pre/g), count(/<button[^>]*data-copy/g), `${url}: блок кода без кнопки копирования`);
  assert.doesNotMatch(html, /%(copy|lines|text)%/, `${url}: осталась метка рамки кода`);

  // На английских и польских страницах кириллица допустима только в меню языков.
  if (/^\/Claude-Code-2026-\/(en|pl)\//.test(url)) {
    const rest = html.replaceAll('Русский', '').match(/[^<>]{0,30}[а-яё][^<>]{0,30}/i);
    assert.equal(rest, null, `${url}: непереведённый текст «${rest?.[0]}»`);
  }
}
assert.deepEqual(broken, [], 'битые ссылки');

// Перевод повторяет структуру русского файла: те же разделы, примеры, факты, правки и ссылки.
const shape = (lang: Lang, id: string) => {
  const text = readFileSync(`src/content/topics/${lang}/${id}.md`, 'utf8');
  return {
    facts: text.match(/^ {2}- '/gm)?.length,
    changes: text.match(/^ {2}- was: /gm)?.length,
    headings: text.match(/^## /gm)?.length,
    tableRows: text.match(/^\|/gm)?.length,
    code: [...text.matchAll(/^```(\w+)/gm)].map((match) => match[1]),
    links: [...text.matchAll(/\]\((\.\.\/[^)]+)\)/g)].map((match) => match[1]),
    json: [...text.matchAll(/^```json[^\n]*\n([\s\S]*?)^```/gm)].map((match) => Object.keys(JSON.parse(match[1]!) as object)),
  };
};
for (const { id } of topicMeta) {
  for (const lang of langs) assert.deepEqual(shape(lang, id), shape(defaultLang, id), `${lang}/${id}.md отличается от русского`);
}

// Урок 2.8 — это тест, он перенесён на страницу «Проверь себя».
const lessons = [...Array.from({ length: 38 }, (_, i) => `1.${i + 1}`), ...Array.from({ length: 7 }, (_, i) => `2.${i + 1}`)];
const covered = new Set(topicMeta.flatMap((topic) => topic.lessons));
assert.deepEqual(lessons.filter((lesson) => !covered.has(lesson)), [], 'уроки без темы');

for (const { answer, topic, text } of questions) {
  assert.ok(topicMeta.some(({ id }) => id === topic), `нет темы ${topic}`);
  for (const lang of langs) {
    assert.equal(text[lang].options.length, text[defaultLang].options.length, `варианты: ${text[lang].question}`);
    assert.ok(text[lang].options[answer], `нет верного ответа: ${text[lang].question}`);
  }
}

console.log(`Проверено страниц: ${pages.size}, языков: ${langs.length}, тем: ${topicMeta.length}, уроков: ${lessons.length}, вопросов: ${questions.length}`);
