import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const topics = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/topics' }),
  schema: z.object({
    title: z.string(),
    /** Одна строка для карточки. */
    card: z.string(),
    stage: z.number().int().min(1).max(7),
    order: z.number().int(),
    /** Уроки курса, которые покрывает тема. */
    lessons: z.array(z.string()).min(1),
    /** Памятка: что верно на рубеже 2026/2027. */
    now: z.array(z.string()).min(2),
    /** Errata: что было в январе 2026, что стало и как перейти. */
    changes: z.array(z.object({ was: z.string(), now: z.string(), how: z.string() })),
    sources: z.array(z.url()).min(1),
  }),
});

export const collections = { topics };
