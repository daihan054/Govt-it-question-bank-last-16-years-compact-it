import katex from 'katex';
import { Marked } from 'marked';

export type ImageSizes = Record<string, [number, number]>;

const esc = (s: string) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const REPO = /^\/?repo\//;
const MATH = /(```[\s\S]*?```|`[^`\n]*`)|\$\$([\s\S]+?)\$\$|\$((?:\\.|[^$\n\\])+?)\$/g;
const cache = new Map<string, Marked>();

function parser(repoBase: string, sizes?: ImageSizes): Marked {
  const hit = !sizes && cache.get(repoBase);
  if (hit) return hit;
  const fix = (href: string) => (REPO.test(href) ? repoBase + href.replace(REPO, '') : href);
  const marked = new Marked({
    gfm: true,
    renderer: {
      html: token => esc(token.text),
      link(token) {
        const inner = this.parser.parseInline(token.tokens);
        return /^(https?:|\/?repo\/)/i.test(token.href)
          ? `<a href="${esc(fix(token.href))}" target="_blank" rel="noopener noreferrer">${inner}</a>` : inner;
      },
      image(token) {
        if (!/^(\/?repo\/|https?:)/.test(token.href)) return esc(token.text);
        const size = sizes?.[token.href.replace(/^\//, '')];
        const dims = size ? ` width="${size[0]}" height="${size[1]}"` : '';
        return `<img src="${esc(fix(token.href))}" alt="${esc(token.text)}" loading="lazy" decoding="async"${dims}>`;
      },
    },
  });
  if (!sizes) cache.set(repoBase, marked);
  return marked;
}

export function renderMarkdown(text: string, repoBase: string, sizes?: ImageSizes): string {
  const math: string[] = [];
  const nonce = 'M' + Math.random().toString(36).slice(2, 10) + 'x';
  const safe = String(text).replace(MATH, (_m, code: string | undefined, block: string | undefined, one: string | undefined) => {
    if (code) return code;
    math.push(katex.renderToString((block || one)!, { throwOnError: false, displayMode: !!block }));
    return `@@${nonce}${math.length - 1}@@`;
  });
  const html = parser(repoBase, sizes).parse(safe, { async: false }) as string;
  const slot = new RegExp(`@@${nonce}(\\d+)@@`, 'g');
  return html.replace(/<[^>]*>/g, tag => tag.replace(slot, '')).replace(slot, (_m, i: string) => math[+i]);
}
