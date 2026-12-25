import { getCollection, type CollectionEntry } from 'astro:content';
import { stages } from '../data/stages.ts';
import { topicMeta, type TopicMeta } from '../data/topics.ts';
import { defaultLang, langs, type Lang } from '../i18n/ui.ts';

export interface Topic extends TopicMeta {
  entry: CollectionEntry<'topics'>;
  data: CollectionEntry<'topics'>['data'];
}

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Файл из public: одинаковый для всех языков. */
export const asset = (path: string) => `${base}${path}`;
/** Страница на нужном языке. Русский живёт в корне, остальные в /en/ и /pl/. */
export const href = (lang: Lang, path: string) => `${base}${lang === defaultLang ? '' : `/${lang}`}${path}`;
export const topicPath = (id: string) => `/topics/${id}/`;

/** Пути для [...lang]: у языка по умолчанию приставки нет. */
export const langPaths = () =>
  langs.map((lang) => ({ params: { lang: lang === defaultLang ? undefined : lang }, props: { lang } }));

export async function getTopics(lang: Lang): Promise<Topic[]> {
  const entries = new Map((await getCollection('topics')).map((entry) => [entry.id, entry]));
  return topicMeta.map((meta) => {
    const entry = entries.get(`${lang}/${meta.id}`);
    if (!entry) throw new Error(`Нет перевода: src/content/topics/${lang}/${meta.id}.md`);
    return { ...meta, entry, data: entry.data };
  });
}

export async function getRoadmap(lang: Lang) {
  const topics = await getTopics(lang);
  return stages.map(({ id, text }) => ({ id, ...text[lang], topics: topics.filter((t) => t.stage === id) }));
}

/** Короткие строки frontmatter: экранируем HTML и превращаем `код` в <code>. */
export const inline = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
