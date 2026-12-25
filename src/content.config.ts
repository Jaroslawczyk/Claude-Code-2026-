import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Файлы лежат в папках языков: ru/hooks-basics.md, en/hooks-basics.md, pl/hooks-basics.md.
const topics = defineCollection({
  loader: glob({ pattern: '{ru,en,pl}/*.md', base: './src/content/topics' }),
  schema: z.object({
    title: z.string(),
    /** Одна строка для карточки. */
    card: z.string(),
    /** Памятка: что верно на рубеже 2026/2027. */
    now: z.array(z.string()).min(2),
    /** Errata: что было в январе 2026, что стало и как перейти. */
    changes: z.array(z.object({ was: z.string(), now: z.string(), how: z.string() })),
  }),
});

export const collections = { topics };
