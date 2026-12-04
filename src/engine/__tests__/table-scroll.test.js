import { describe, it, expect } from 'vitest';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';
import { rehypeTableScroll } from '../../plugins/rehype-table-scroll.mjs';

const html = md => String(unified().use(remarkParse).use(remarkGfm).use(remarkRehype).use(rehypeTableScroll).use(rehypeStringify).processSync(md));

describe('rehype-table-scroll', () => {
  it('wraps each table once in a focusable, labelled scroll box', () => {
    const out = html('| a | b |\n| - | - |\n| 1 | 2 |\n\ntext\n\n| c |\n| - |\n| 3 |\n');
    expect(out.match(/<div class="table-scroll" tabindex="0" role="region" aria-label="[^"]+"><table>/g)).toHaveLength(2);
    expect(out).toContain('aria-label="Table 1 (scrolls sideways on small screens)"');
    expect(out).toContain('aria-label="Table 2 (scrolls sideways on small screens)"');
  });
  it('skips a chart\'s visually hidden data table', () => {
    const tree = { type: 'root', children: [{ type: 'element', tagName: 'div', properties: { className: ['sr-only'] },
      children: [{ type: 'element', tagName: 'table', properties: {}, children: [] }] }] };
    rehypeTableScroll()(tree);
    expect(tree.children[0].children[0].tagName).toBe('table');
  });
  it('leaves text without tables alone', () => {
    expect(html('just a paragraph')).not.toContain('table-scroll');
  });
});
