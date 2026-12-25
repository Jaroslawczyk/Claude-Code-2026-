// Проверка собранного сайта: ссылки ведут на существующие страницы и якоря,
// у каждого блока кода есть рамка и кнопка, все уроки курса покрыты.
import assert from 'node:assert/strict';
import { globSync, existsSync, readFileSync } from 'node:fs';
import { posix } from 'node:path';
import { questions } from '../src/data/quiz.ts';

const BASE = '/Claude-Code-2026-/';
const ORIGIN = 'https://site.test';
const pages = new Map(
  globSync('**/*.html', { cwd: 'dist' }).map((file) => {
    const path = file.replaceAll('\\', '/');
    return [BASE + path.replace(/index\.html$/, ''), readFileSync(`dist/${path}`, 'utf8')];
  }),
);
assert.ok(pages.size >= 29, `собрано только ${pages.size} страниц`);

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
  assert.equal(count(/<pre/g), count(/<button[^>]*data-copy/g), `${url}: блок кода без кнопки «Скопировать»`);
}
assert.deepEqual(broken, [], 'битые ссылки');

const covered = new Set<string>();
for (const file of globSync('src/content/topics/*.md')) {
  const list = /^lessons: \[(.+)\]/m.exec(readFileSync(file, 'utf8'))![1]!;
  for (const [, lesson] of list.matchAll(/'([\d.]+)'/g)) covered.add(lesson!);
}
// Урок 2.8 — это тест, он перенесён на страницу «Проверь себя».
const lessons = [...Array.from({ length: 38 }, (_, i) => `1.${i + 1}`), ...Array.from({ length: 7 }, (_, i) => `2.${i + 1}`)];
assert.deepEqual(lessons.filter((lesson) => !covered.has(lesson)), [], 'уроки без темы');

for (const { text, options, answer, topic } of questions) {
  assert.ok(options[answer], `нет верного ответа: ${text}`);
  assert.ok(pages.has(`${BASE}topics/${topic}/`), `нет темы ${topic}: ${text}`);
}

console.log(`Проверено страниц: ${pages.size}, уроков: ${lessons.length}, вопросов: ${questions.length}`);
