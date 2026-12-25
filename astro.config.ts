import { defineConfig } from 'astro/config';
import { ideFrame } from './src/lib/ide-frame.ts';

export default defineConfig({
  site: 'https://jaroslawczyk.github.io',
  base: '/Claude-Code-2026-',
  trailingSlash: 'always',
  markdown: {
    shikiConfig: {
      themes: { light: 'light-plus', dark: 'dark-plus' },
      defaultColor: false,
      transformers: [ideFrame()],
    },
  },
});
