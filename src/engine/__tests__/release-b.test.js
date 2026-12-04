/**
 * Site audit release B (v2.63.0): RSS feed, HSTS, `citations mark` fix, secret scan.
 */
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { rssXml, escapeXml, rfc822 } from '../../data/rss.js';
import { isPublished } from '../../data/publishing.js';
import { markReference } from '../../../scripts/lib/citation-mark.mjs';

describe('RSS feed', () => {
  const items = [
    { slug: 'zone-2', title: 'Zone 2 & you', dek: 'What <the> evidence "says"', category: 'Exercise',
      published: new Date('2026-12-06T00:00:00Z') },
    { slug: 'older', title: 'Older', dek: 'd', category: 'Health', published: new Date('2026-11-29T00:00:00Z'),
      updated: new Date('2026-12-01T00:00:00Z') },
  ];
  const xml = rssXml({ origin: 'https://thestatmethod.com', title: 'T', description: 'D', items });

  it('escapes the five XML characters', () => {
    expect(escapeXml(`a&b<c>d"e'f`)).toBe('a&amp;b&lt;c&gt;d&quot;e&apos;f');
    expect(xml).toContain('<title>Zone 2 &amp; you</title>');
    expect(xml).toContain('What &lt;the&gt; evidence &quot;says&quot;');
    expect(xml).not.toMatch(/&(?!amp;|lt;|gt;|quot;|apos;)/);
  });
  it('gives each item a permalink guid with a trailing slash', () => {
    expect(xml).toContain('<guid isPermaLink="true">https://thestatmethod.com/articles/zone-2/</guid>');
    expect(xml).toContain('<link>https://thestatmethod.com/articles/older/</link>');
  });
  it('uses RFC 822 dates', () => {
    expect(rfc822(new Date('2026-12-06T00:00:00Z'))).toBe('Sun, 06 Dec 2026 00:00:00 GMT');
    expect(xml).toContain('<pubDate>Sun, 06 Dec 2026 00:00:00 GMT</pubDate>');
  });
  it('dates the channel by the newest content, not the build time', () => {
    expect(xml).toContain('<lastBuildDate>Sun, 06 Dec 2026 00:00:00 GMT</lastBuildDate>');
    expect(rssXml({ origin: 'https://x.test', title: 'T', description: 'D', items })).toBe(xml.replaceAll('https://thestatmethod.com', 'https://x.test'));
  });
  it('declares itself with atom:link rel=self', () => {
    expect(xml).toContain('<atom:link href="https://thestatmethod.com/rss.xml" rel="self" type="application/rss+xml"/>');
  });
  it('keeps items in the order given (newest first from publishedArticles)', () => {
    expect(xml.indexOf('zone-2')).toBeLessThan(xml.indexOf('older'));
  });
  it('builds an empty but valid channel with no articles', () => {
    const empty = rssXml({ origin: 'https://x.test', title: 'T', description: 'D', items: [] });
    expect(empty).not.toContain('<item>');
    expect(empty).not.toContain('lastBuildDate');
    expect(empty).toContain('</channel>');
  });
  it('the feed page lists published articles only (same rule as /articles/)', () => {
    const page = readFileSync('src/pages/rss.xml.js', 'utf8');
    expect(page).toContain('publishedArticles()');
    const now = new Date('2026-12-04T12:00:00Z');
    expect(isPublished({ draft: false, published: new Date('2026-12-06') }, now)).toBe(false);
    expect(isPublished({ draft: true, published: new Date('2026-11-01') }, now)).toBe(false);
  });
  it('every page advertises the feed', () => {
    const layout = readFileSync('src/layouts/BaseLayout.astro', 'utf8');
    expect(layout).toContain('<link rel="alternate" type="application/rss+xml"');
    expect(layout).toContain('<a href="/rss.xml">RSS feed</a>');
  });
});

describe('HSTS', () => {
  const headers = readFileSync('public/_headers', 'utf8');
  const siteBlock = headers.split(/\n(?=\S)/).find(b => b.split('\n')[0].trim() === '/*');
  it('is sent site-wide for a year with subdomains', () => {
    expect(siteBlock).toMatch(/^\s+Strict-Transport-Security: max-age=31536000; includeSubDomains$/m);
  });
  it('does not opt into the preload list (a separate decision)', () => {
    expect(headers).not.toMatch(/^\s+Strict-Transport-Security:.*preload/m);
  });
  it('is not detached on embed pages', () => {
    expect(headers).not.toMatch(/! Strict-Transport-Security/);
  });
});

describe('citations mark', () => {
  const doc = refs => `---\ntitle: "x"\nreferences:\n${refs}draft: false\n---\n\nBody [1].\n`;
  const r1 = '  - text: "One"\n    url: "https://a.test"\n';
  const r2 = '  - text: "Two"\n';

  it('adds verified: true to an unmarked reference, inside its own block', () => {
    const { text, status } = markReference(doc(r1 + r2), 1);
    expect(status).toBe('added');
    expect(text).toBe(doc('  - text: "One"\n    url: "https://a.test"\n    verified: true\n' + r2));
  });
  it('marks the nth reference, not another', () => {
    const { text } = markReference(doc(r1 + r2), 2);
    expect(text).toBe(doc(r1 + '  - text: "Two"\n    verified: true\n'));
  });
  it('leaves an already-marked reference alone (the old bug added a second line)', () => {
    const src = doc('  - text: "One"\n    verified: true\n    url: "https://a.test"\n' + r2);
    expect(markReference(src, 1)).toEqual({ text: src, status: 'unchanged' });
  });
  it('turns verified: false into true in place', () => {
    const { text, status } = markReference(doc('  - text: "One"\n    verified: false\n' + r2), 1);
    expect(status).toBe('updated');
    expect(text).toBe(doc('  - text: "One"\n    verified: true\n' + r2));
    expect(text.match(/verified:/g)).toHaveLength(1);
  });
  it('reports a reference that does not exist and changes nothing', () => {
    const src = doc(r1);
    expect(markReference(src, 2)).toEqual({ text: src, status: 'not-found' });
    expect(markReference('no frontmatter', 1).status).toBe('not-found');
  });
  it('never touches the body, even if it looks like a reference', () => {
    const src = doc(r1) + '\n  - text: "not a ref"\n';
    expect(markReference(src, 2).status).toBe('not-found');
  });
  it('is idempotent on every real article', async () => {
    const { readdirSync } = await import('node:fs');
    for (const f of readdirSync('src/content/articles').filter(f => /\.mdx?$/.test(f))) {
      const src = readFileSync(`src/content/articles/${f}`, 'utf8');
      const n = (src.split('\n---')[0].match(/^  - text:/gm) || []).length;
      for (let i = 1; i <= n; i++) {
        const once = markReference(src, i).text;
        expect(markReference(once, i)).toEqual({ text: once, status: 'unchanged' });
        expect(once.match(/verified:/g)?.length ?? 0).toBeLessThanOrEqual(n);
      }
    }
  });
});

describe('repository hygiene', () => {
  it('scans history for secrets in CI with a checksum-pinned gitleaks', () => {
    const ci = readFileSync('.github/workflows/ci.yml', 'utf8');
    expect(ci).toMatch(/fetch-depth: 0/);
    expect(ci).toMatch(/SHA256: [0-9a-f]{64}/);
    expect(ci).toContain('sha256sum -c -');
    expect(ci).toContain('gitleaks git .');
  });
  it('keeps CLAUDE.local.md out of git', () => {
    expect(readFileSync('.gitignore', 'utf8').split('\n')).toContain('CLAUDE.local.md');
  });
});
