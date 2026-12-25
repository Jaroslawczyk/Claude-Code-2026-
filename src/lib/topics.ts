import { getCollection, type CollectionEntry } from 'astro:content';
import { stages } from '../data/stages.ts';

export type Topic = CollectionEntry<'topics'>;

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const href = (path: string) => `${base}${path}`;
export const topicHref = (topic: Topic) => href(`/topics/${topic.id}/`);

export async function getTopics(): Promise<Topic[]> {
  const topics = await getCollection('topics');
  return topics.sort((a, b) => a.data.stage - b.data.stage || a.data.order - b.data.order);
}

export async function getRoadmap() {
  const topics = await getTopics();
  return stages.map((stage) => ({ ...stage, topics: topics.filter((t) => t.data.stage === stage.id) }));
}

/** Короткие строки frontmatter: экранируем HTML и превращаем `код` в <code>. */
export const inline = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
