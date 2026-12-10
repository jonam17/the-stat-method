/**
 * Visit statistics (v2.64.0): Umami Cloud. These tests pin what the Privacy page promises:
 * nothing typed by a visitor is ever sent, Do Not Track is honoured, embeds load nothing from
 * Umami, and the CSP allows exactly the two Umami hosts and nothing else.
 */
import { describe, it, expect, vi } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { track, toolFromPath, EVENTS } from '../../data/track.js';
import { ANALYTICS } from '../../site.config.js';

const read = p => readFileSync(p, 'utf8');
const walk = d => readdirSync(d).flatMap(f => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

describe('track()', () => {
  const win = (path = '/tools/tdee/') => ({ location: { pathname: path }, umami: { track: vi.fn() } });

  it('sends the event name and the tool page, nothing else', () => {
    const w = win();
    track('copy-results', w);
    expect(w.umami.track).toHaveBeenCalledWith('copy-results', { tool: 'tdee' });
  });
  it('sends the name alone away from a tool page', () => {
    const w = win('/articles/zone-2-training/');
    track('search-open', w);
    expect(w.umami.track).toHaveBeenCalledWith('search-open');
  });
  it('is silent when the tracker is absent, blocked or broken', () => {
    expect(() => track('save-pdf', { location: { pathname: '/' } })).not.toThrow();
    expect(() => track('save-pdf', undefined)).not.toThrow();
    const boom = { location: { pathname: '/tools/tdee/' }, umami: { track() { throw new Error('x'); } } };
    expect(() => track('save-pdf', boom)).not.toThrow();
  });
  it('reads the tool only from /tools/<slug>/', () => {
    expect(toolFromPath('/tools/one-rep-max/')).toBe('one-rep-max');
    expect(toolFromPath('/tools/one-rep-max')).toBe('one-rep-max');
    expect(toolFromPath('/embed/tdee/')).toBe('');
    expect(toolFromPath('/tools/tdee/?weight=80')).toBe('');
    expect(toolFromPath(undefined)).toBe('');
  });
  it('has a fixed list of event names', () => {
    expect(EVENTS).toEqual(['copy-results', 'save-pdf', 'embed-open', 'search-open']);
  });
});

describe('what the code may send', () => {
  const src = [...walk('src/components'), ...walk('src/layouts'), ...walk('src/pages')]
    .filter(f => /\.(astro|jsx|js)$/.test(f));

  it('every track() and umami.track() call uses a literal event name and no data', () => {
    const calls = [];
    for (const f of src) {
      for (const m of read(f).matchAll(/\b(?:window\.umami\??\.track|umami\.track|track)\(([^)]*)\)/g)) {
        if (/function track|export function track/.test(m[0])) continue;
        calls.push([f, m[1].trim()]);
      }
    }
    expect(calls.length).toBeGreaterThanOrEqual(4);
    for (const [f, arg] of calls) expect(arg, f).toMatch(/^'[a-z-]+'$/);
  });
  it('every data-umami-event attribute carries only a fixed name, the tool slug and a fixed spot', () => {
    for (const f of src) {
      for (const m of read(f).matchAll(/data-umami-event(?:-([a-z]+))?=(\{[^}]*\}|"[^"]*")/g)) {
        const [, key, val] = m;
        if (!key) expect(val, f).toMatch(/^"(article-to-calculator|social-click)"$/);
        else if (key === 'tool') expect(val, f).toBe('{tool.slug}');
        else if (key === 'platform') expect(val, f).toBe('{l.key}');
        else if (key === 'spot') expect(val, f).toMatch(/^"(top|end)"$/);
        else throw new Error(`${f}: unexpected data-umami-event-${key}`);
      }
    }
  });
  it('the search box sends only the fact that it was opened', () => {
    const s = read('src/components/SiteSearch.astro');
    expect(s).toContain("window.umami?.track('search-open')");
    expect(s).not.toMatch(/umami[^;]*input\.value/);
  });
});

describe('tracker tag', () => {
  const layout = read('src/layouts/BaseLayout.astro');
  it('honours Do Not Track, ignores other hosts, and drops URL hashes', () => {
    expect(layout).toContain('data-do-not-track="true"');
    expect(layout).toContain('data-domains={ANALYTICS.domains}');
    expect(layout).toContain('data-exclude-hash="true"');
  });
  it('turns off nothing about privacy: no performance, error or distinct-id options', () => {
    for (const a of ['data-performance', 'data-errors', 'data-distinct-id', 'data-before-send', 'data-host-url'])
      expect(layout).not.toContain(a);
  });
  it('points at Umami Cloud with this site\'s ID, limited to the real hostname', () => {
    expect(ANALYTICS.scriptSrc).toBe('https://cloud.umami.is/script.js');
    expect(ANALYTICS.websiteId).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/);
    expect(ANALYTICS.domains).toBe('thestatmethod.com');
  });
  it('is not on embed pages', () => {
    const embed = read('src/pages/embed/[tool].astro');
    expect(embed).not.toMatch(/umami|ANALYTICS|BaseLayout/i);
  });
});

describe('QA scripts', () => {
  it('every script that launches a browser stubs Umami first, so audits never touch a third party', () => {
    const files = readdirSync('scripts').filter(f => f.endsWith('.mjs')).map(f => join('scripts', f));
    const launching = files.filter(f => /chromium\.launch\(/.test(read(f)));
    expect(launching.length).toBeGreaterThanOrEqual(4);
    for (const f of launching) expect(read(f), f).toMatch(/stubThirdParties\(browser\)/);
  });
  it('the stub covers exactly Umami\'s two hosts', async () => {
    const { UMAMI_HOSTS } = await import('../../../scripts/lib/stub-third-party.mjs');
    expect(UMAMI_HOSTS.test('https://cloud.umami.is/script.js')).toBe(true);
    expect(UMAMI_HOSTS.test('https://gateway.umami.is/api/send')).toBe(true);
    expect(UMAMI_HOSTS.test('https://evil.example/cloud.umami.is/')).toBe(false);
    expect(UMAMI_HOSTS.test('https://cloud.umami.is.evil.example/')).toBe(false);
  });
});

describe('Content-Security-Policy', () => {
  const headers = read('public/_headers');
  const csp = block => block.match(/Content-Security-Policy: (.*)/g).pop().replace('Content-Security-Policy: ', '');
  const blocks = headers.split(/\n(?=\/\S*\n)/);
  const site = csp(blocks.find(b => b.startsWith('/*')));
  const embed = csp(blocks.find(b => b.startsWith('/embed/*')));
  const directive = (p, n) => (p.split('; ').find(d => d.startsWith(n + ' ')) || '').split(' ').slice(1);

  it('allows the Umami script and data hosts site-wide, and nothing else outside self', () => {
    expect(directive(site, 'script-src')).toEqual(["'self'", "'unsafe-inline'", 'https://cloud.umami.is']);
    expect(directive(site, 'connect-src')).toEqual(["'self'", 'https://gateway.umami.is']);
  });
  it('keeps every other directive closed', () => {
    expect(directive(site, 'default-src')).toEqual(["'self'"]);
    expect(directive(site, 'img-src')).toEqual(["'self'", 'data:', 'blob:']);
    expect(directive(site, 'frame-ancestors')).toEqual(["'none'"]);
  });
  it('leaves the embed policy without Umami', () => {
    expect(embed).not.toMatch(/umami/);
    expect(directive(embed, 'frame-ancestors')).toEqual(['*']);
  });
});

describe('Privacy page', () => {
  const p = read('src/pages/privacy.astro').replace(/\s+/g, ' ');   // source lines wrap
  it('no longer claims there is no analytics', () => {
    expect(p).not.toMatch(/no analytics/i);
    expect(p).not.toMatch(/no tracking of any kind/i);
    expect(p).not.toMatch(/nothing about you/i);
    expect(p).not.toMatch(/No\s+analytics provider/i);
  });
  it('describes the visit statistics honestly', () => {
    for (const s of ['id="visit-statistics"', 'Umami', 'cloud.umami.is', 'gateway.umami.is', 'Do Not Track',
      'data processing agreement', 'does not run on calculators embedded', 'Changes'])
      expect(p, s).toContain(s);
    // the IP statement is attributed to Umami, not asserted as our own claim
    expect(p).toMatch(/Umami states that its analytics records do not store/);
  });
  it('is dated for this change and notes it under Changes', () => {
    expect(p).toContain("const updated = 'December 2026'");
    expect(p).toMatch(/December 2026:<\/strong> added anonymous visit statistics/);
  });
  it('lists every event the code can send', () => {
    for (const s of ['Copy results', 'Save as PDF', 'embed-code button', 'article to its', 'site search'])
      expect(p, s).toContain(s);
  });
  it('keeps the promise about calculator inputs', () => {
    expect(p).toContain("is never transmitted to us or to anyone else");
    expect(p).toContain("never written into the page's web address");
  });
});
