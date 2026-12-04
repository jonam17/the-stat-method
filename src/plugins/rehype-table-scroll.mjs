/**
 * Wraps every Markdown table in a horizontally scrollable box.
 *
 * A wide table (five columns of numbers, uppercase spaced headers) can be wider than a
 * 360px phone. Without a wrapper the whole page then scrolls sideways, which the release
 * audit rejects — and how wide a table renders depends on the fonts installed, so a table
 * that passes locally can fail in CI (v2.61.0, the powerlifting article). With the wrapper
 * only the table scrolls. The box is focusable and labelled so keyboard users can scroll
 * it too (WCAG 2.1.1; axe `scrollable-region-focusable`).
 */
import { visit, SKIP } from 'unist-util-visit';

export function rehypeTableScroll() {
  return tree => {
    let n = 0;   // each region needs its own name (axe `landmark-unique`)
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName !== 'table' || !parent || index == null) return;
      const cls = parent.type === 'element' ? parent.properties?.className ?? [] : [];
      // Already wrapped, or a chart's screen-reader table (visually hidden, so no scroll box or tab stop).
      if (cls.includes?.('table-scroll') || cls.includes?.('sr-only')) return;
      parent.children[index] = {
        type: 'element', tagName: 'div',
        properties: { className: ['table-scroll'], tabIndex: 0, role: 'region', ariaLabel: `Table ${++n} (scrolls sideways on small screens)` },
        children: [node],
      };
      return SKIP;
    });
  };
}
