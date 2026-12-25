import type { ShikiConfig } from 'astro';
import { ui, type Lang } from '../i18n/ui.ts';

type Transformer = NonNullable<ShikiConfig['transformers']>[number];

const LABELS: Record<string, string> = {
  bash: 'Bash', powershell: 'PowerShell', json: 'JSON', markdown: 'Markdown',
  text: '%text%', javascript: 'JavaScript', typescript: 'TypeScript', diff: 'Diff', yaml: 'YAML',
};

const el = (tagName: string, properties: Record<string, string>, children: unknown[]) =>
  ({ type: 'element', tagName, properties, children }) as never;
const text = (value: string) => ({ type: 'text', value });

/**
 * Оборачивает каждый блок кода в рамку IDE. Имя вкладки берётся из ```lang title="…".
 * Язык страницы здесь неизвестен, поэтому подписи — метки %copy%, их заменяет localizeFrames().
 */
export function ideFrame(): Transformer {
  return {
    name: 'ide-frame',
    root(root) {
      const pre = root.children[0];
      if (pre?.type !== 'element') return;
      const lang = this.options.lang;
      const label = LABELS[lang] ?? lang;
      const raw = this.options.meta?.__raw ?? '';
      const title = /title="([^"]+)"/.exec(raw)?.[1];
      if (!title) throw new Error(`У блока кода нет title: ${this.source.slice(0, 60)}`);
      const lines = this.source.split('\n').length;
      pre.properties['aria-label'] = `${title}, ${label}`;

      root.children = [
        el('figure', { class: 'ide' }, [
          el('figcaption', { class: 'ide-bar' }, [
            el('span', { class: 'ide-tab' }, [text(title)]),
            el('button', { class: 'ide-copy', type: 'button', 'data-copy': '' }, [text('%copy%')]),
          ]),
          pre,
          el('div', { class: 'ide-status', 'aria-hidden': 'true' }, [
            el('span', {}, [text(label)]),
            el('span', {}, [text(`%lines%: ${lines}`)]),
            el('span', {}, [text('UTF-8')]),
          ]),
        ]),
      ];
    },
  };
}

export const localizeFrames = (html: string, lang: Lang) =>
  html
    .replaceAll('%copy%', ui[lang].copy)
    .replaceAll('%lines%', ui[lang].codeLines)
    .replaceAll('%text%', ui[lang].codeText);
