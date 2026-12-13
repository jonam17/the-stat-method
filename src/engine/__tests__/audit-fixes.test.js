// v2.65.2: fixes from the December outside audits (ChatGPT codebase audit, Gemini site audit).
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { TOOLS } from '../../data/tools.js';

const read = (p) => readFileSync(new URL(`../../../${p}`, import.meta.url), 'utf8');

describe('outside-audit fixes (v2.65.2)', () => {
  it('site search is a combobox that tells screen readers which result is active', () => {
    const s = read('src/components/SiteSearch.astro');
    expect(s).toContain('role="combobox"');
    expect(s).toContain('aria-controls="search-results"');
    expect(s).toContain("setAttribute('aria-activedescendant'");
    expect(s).toContain('data-search-status');
  });

  it('site search covers foods and fast-food chains', () => {
    const s = read('src/pages/search-index.json.js');
    expect(s).toContain('publishedFoods()');
    expect(s).toContain('publishedChains()');
    expect(s).not.toContain('18 tools + 19 articles');
  });

  it('package.json asks for the Node version the locked Astro needs', () => {
    const pkg = JSON.parse(read('package.json'));
    const lock = JSON.parse(read('package-lock.json'));
    const floor = (r) => (r.match(/(\d+)\.(\d+)\.(\d+)/) || []).slice(1).map(Number);
    const ours = floor(pkg.engines.node);
    const astro = floor(lock.packages['node_modules/astro'].engines.node);
    const cmp = ours[0] - astro[0] || ours[1] - astro[1] || ours[2] - astro[2];
    expect(cmp).toBeGreaterThanOrEqual(0);
  });

  it('UI QA has no check that always passes', () => {
    expect(read('scripts/qa-ui.mjs')).not.toMatch(/\|\|\s*true\s*,/);
  });

  it('segmented controls are named by their visible label', () => {
    const s = read('src/components/ToolShell.jsx');
    expect(s).toContain('aria-labelledby={label ? `${uid}-label` : undefined}');
  });

  it('structured data escapes "<" so content cannot close the script element', () => {
    const s = read('src/layouts/BaseLayout.astro');
    expect(s).toContain(".replace(/</g, '\\\\u003c')");
    expect(s).not.toMatch(/set:html=\{JSON\.stringify\(/);
  });

  it('jargon-heavy tool cards say what the tool is for', () => {
    const desc = (slug) => TOOLS.find(t => t.slug === slug).desc;
    expect(desc('powerlifting-score')).toMatch(/different body weights/);
    expect(desc('calories-burned')).not.toMatch(/^MET/);
    expect(desc('rpe-converter')).toMatch(/how hard it should feel/);
    const dri = TOOLS.find(t => t.name === 'Micronutrient & DRI Reference');
    expect(dri.desc).toMatch(/already on its Library page/);
    expect(dri.more.href).toBe('/library/');
  });
});

describe('less labelling (v2.65.3)', () => {
  it('Tools rows carry no numbers and no LIVE pill', () => {
    const s = read('src/pages/tools/index.astro');
    expect(s).not.toContain('pill-live');
    expect(s).not.toContain('tp-num');
    expect(s).not.toMatch(/padStart\(2, '0'\)\} \/ \{group\}/);
    expect(s).not.toContain('07 / IN DEVELOPMENT');
  });
  it('calculators show a plain label, not a number and the tagline', () => {
    const s = read('src/layouts/ToolLayout.astro');
    expect(s).not.toContain('01 / RUN THE INSTRUMENT');
    expect(s).not.toContain('MEASURE · UNDERSTAND · IMPROVE');
  });
  it('Home uses plain section names and keeps its tagline once', () => {
    const s = read('src/pages/index.astro');
    for (const old of ['THE INSTRUMENTS', 'THE LIBRARY', 'FIELD NOTES', 'hp-num', 'instrument-num']) expect(s).not.toContain(old);
    for (const now of ['>Calculators<', '>Reference library<', '>Latest articles<']) expect(s).toContain(now);
    // v2.82.0 (UI audit, maintainer 12/11): the hero kicker strip and the repeated tagline eyebrow are gone too;
    // the header carries the tagline once.
    expect(s).not.toContain('MEASURE · UNDERSTAND · IMPROVE');
    expect(s).not.toContain('hero-kicker');
  });
  it('Resources rows are not numbered', () => {
    const s = read('src/pages/resources.astro');
    expect(s).not.toContain('rs-num');
    expect(s).not.toMatch(/num\(gi \+ 1\)/);
  });
});

// v2.71.0: "On this page" grid with a one-line description per section; Nourish added.
describe('page index descriptions and Nourish (v2.71.0)', () => {
  it('every Resources group has a one-line summary of at most 70 characters', async () => {
    const { RESOURCES } = await import('../../data/resources.js');
    for (const g of RESOURCES) {
      expect(typeof g.summary, g.group).toBe('string');
      expect(g.summary.length, g.group).toBeLessThanOrEqual(70);
    }
  });
  it('Nourish is listed under Testing & clinical services with a caveat', async () => {
    const { RESOURCES } = await import('../../data/resources.js');
    const g = RESOURCES.find(x => x.group === 'Testing & clinical services');
    const n = g.items.find(i => i.name === 'Nourish');
    expect(n).toBeDefined();
    expect(n.caveat).toMatch(/GLP-1/);
  });
  it('the index keeps its "On this page" heading and passes descriptions on both hub pages', async () => {
    const { readFileSync } = await import('node:fs');
    expect(readFileSync('src/components/PageIndex.astro', 'utf8')).toMatch(/heading = 'On this page'/);
    expect(readFileSync('src/pages/resources.astro', 'utf8')).toMatch(/desc: g\.summary/);
    expect(readFileSync('src/pages/tools/index.astro', 'utf8')).toMatch(/desc: categoryIntro\[g\]/);
  });
});

// v2.72.0: homepage tools list is a chosen five, Baseline first; orange hover; heading wording.
describe('homepage tools list (v2.72.0)', () => {
  it('lists five live tools, Baseline first', async () => {
    const { readFileSync } = await import('node:fs');
    const { liveTools } = await import('../../data/tools.js');
    const src = readFileSync('src/pages/index.astro', 'utf8');
    const list = JSON.parse(src.match(/const HOME_TOOLS = (\[[^\]]*\])/)[1].replace(/'/g, '"'));
    expect(list).toHaveLength(5);
    expect(list[0]).toBe('baseline');
    for (const s of list) expect(liveTools().some(t => t.slug === s), s).toBe(true);
    expect(src).toMatch(/References you can check\./);
  });
  it('tool rows use the orange hover cue', async () => {
    const { readFileSync } = await import('node:fs');
    expect(readFileSync('src/styles/global.css', 'utf8')).toMatch(/\.instrument-row:hover \.instrument-name\{[^}]*var\(--signal\)/);
  });
});

// v2.73.0: the six brand accounts, linked from the footer and About at launch (SOCIAL_LINKS_SHOWN).
describe('social links (v2.73.0)', () => {
  it('builds the six account addresses from the handles, in display order', async () => {
    const { socialLinks } = await import('../../site.config.js');
    expect(socialLinks().map(l => l.key)).toEqual(['instagram', 'youtube', 'tiktok', 'pinterest', 'threads', 'x']);
    const by = Object.fromEntries(socialLinks().map(l => [l.key, l.url]));
    expect(by.instagram).toBe('https://www.instagram.com/thestatmethod/');
    expect(by.youtube).toBe('https://www.youtube.com/@TheStatMethod');
    expect(by.tiktok).toBe('https://www.tiktok.com/@thestatmethod');
    expect(by.pinterest).toBe('https://www.pinterest.com/thestatmethod/');
    expect(by.threads).toBe('https://www.threads.com/@thestatmethod');
    expect(by.x).toBe('https://x.com/thestatmethod');
  });
  it('lists no Reddit account and only https addresses', async () => {
    const { SOCIAL, socialLinks } = await import('../../site.config.js');
    expect(SOCIAL).not.toHaveProperty('reddit');
    for (const l of socialLinks()) expect(l.url).toMatch(/^https:\/\//);
  });
  it('the visible links are gated by one switch and carry the click event and rel="me"', () => {
    const layout = readFileSync('src/layouts/BaseLayout.astro', 'utf8');
    const about = readFileSync('src/pages/about.astro', 'utf8');
    const privacy = readFileSync('src/pages/privacy.astro', 'utf8');
    for (const src of [layout, about]) {
      expect(src).toMatch(/SOCIAL_LINKS_SHOWN/);
      expect(src).toMatch(/data-umami-event="social-click"/);
      expect(src).toMatch(/rel="me noopener"/);
    }
    expect(privacy).toMatch(/SOCIAL_LINKS_SHOWN/);
  });
  it('the structured data lists every account', () => {
    expect(readFileSync('src/layouts/BaseLayout.astro', 'utf8')).toMatch(/const sameAs = socialLinks\(\)\.map\(l => l\.url\)/);
  });
});

describe('footer follow icons (v2.73.0)', () => {
  it('has a mark for every account and labels each icon-only link', async () => {
    const { SOCIAL_ICONS } = await import('../../data/social-icons.js');
    const { socialLinks } = await import('../../site.config.js');
    for (const l of socialLinks()) expect(SOCIAL_ICONS[l.key], l.key).toMatch(/^M[\d.\-\s]/);
    const layout = readFileSync('src/layouts/BaseLayout.astro', 'utf8');
    expect(layout).toMatch(/aria-label=\{`The Stat Method on \$\{l\.label\}`\}/);
    expect(layout).toMatch(/<svg[^>]*aria-hidden="true"/);
  });
  it('tiles are square and turn signal orange on hover', () => {
    const css = readFileSync('src/styles/global.css', 'utf8');
    expect(css).toMatch(/\.foot \.foot-social a\{[^}]*border-radius:0/);
    expect(css).toMatch(/\.foot \.foot-social a:hover[^{]*\{background:var\(--signal\)/);
  });
});

// v2.75.0: the calculator link in the article summary box (the page's top link) is counted like the end link.
describe('article top calculator link is tracked (v2.75.0)', () => {
  it('the summary-box link carries the article-to-calculator event with spot "top"', () => {
    const s = readFileSync('src/components/ArticleBrief.astro', 'utf8');
    expect(s).toMatch(/class="brief-cta"[^>]*data-umami-event="article-to-calculator"[^>]*data-umami-event-tool=\{tool\.slug\}[^>]*data-umami-event-spot="top"/);
  });
});

// v2.80.0: a security policy with a private reporting route, linked from the README.
describe('security policy (v2.80.0)', () => {
  it('SECURITY.md exists, gives a private route and is linked from the README', () => {
    const s = readFileSync('SECURITY.md', 'utf8');
    expect(s).toMatch(/hello@thestatmethod\.com/);
    expect(s).toMatch(/not in a public GitHub issue/);
    expect(readFileSync('README.md', 'utf8')).toMatch(/\(SECURITY\.md\)/);
  });
});

// v2.81.0: accessibility statement, visible focus on the macro % fields, dark sticky bar pinned.
describe('accessibility fixes (v2.81.0)', () => {
  it('the statement page exists, names WCAG 2.2 AA and a reporting route, and is in the footer', () => {
    const page = readFileSync('src/pages/accessibility.astro', 'utf8');
    expect(page).toMatch(/WCAG\) 2\.2 at level AA/);
    expect(page).toMatch(/LEGAL\.supportEmail/);
    expect(page).toMatch(/href="\/report\/"/);
    expect(page).toMatch(/Limitations we know about/);
    expect(readFileSync('src/layouts/BaseLayout.astro', 'utf8')).toMatch(/<a href="\/accessibility\/">Accessibility<\/a>/);
  });
  it('the macro % fields get the same solid focus ring as other inputs', () => {
    const css = readFileSync('src/styles/global.css', 'utf8');
    expect(css).toMatch(/\.pctwrap input:focus\{border-color:var\(--signal\);box-shadow:0 0 0 2px var\(--signal\)\}/);
    expect(css).not.toMatch(/rgba\(226,85,27,\.15\)/);
  });
  it('every light-text panel on background:var(--ink) is pinned dark in dark mode, the sticky bar included', () => {
    const css = readFileSync('src/styles/global.css', 'utf8');
    expect(css).toMatch(/:root\[data-theme="dark"\] \.calc-stickybar\{background:#171717/);
  });
  it('the smoke check covers reflow at 320px', () => {
    expect(readFileSync('scripts/smoke-qa.mjs', 'utf8')).toMatch(/width: 320/);
  });
});

// v2.82.0: UI consistency audit (docs/ui-audit-2026-12-11.md).
describe('UI consistency (v2.82.0)', () => {
  const css = readFileSync('src/styles/global.css', 'utf8');
  const astro = p => readFileSync(p, 'utf8');
  it('no text is set below 10px and labels use the 10/11px steps', () => {
    const all = [css, ...['src/pages/index.astro', 'src/pages/articles/index.astro', 'src/pages/library/index.astro',
      'src/pages/resources.astro', 'src/pages/tools/index.astro', 'src/pages/articles/[category].astro'].map(astro)].join('\n');
    expect(all).not.toMatch(/font-size:\s*(8|8\.5|9|9\.5|10\.5)px/);
  });
  it('corners are square everywhere', () => {
    expect(css).not.toMatch(/border-radius:\s*999px/);
  });
  it('headings are weight 600; only the wordmark keeps 700', () => {
    expect(css).toMatch(/h1,h2,h3,h4,h5,h6\{font-weight:600\}/);
    expect(css).toMatch(/\.brandname\{font-family:var\(--display\);font-weight:700/);
  });
  it('every Library index uses the article wrapper', () => {
    for (const p of ['src/pages/library/[kind]/index.astro', 'src/pages/library/exercises/[...index].astro',
                     'src/pages/library/foods/[...index].astro']) expect(astro(p)).toMatch(/<article class="article lib-page">/);
  });
  it('References is a real heading, styled the same on articles and Library pages', () => {
    for (const p of ['src/pages/articles/[...slug].astro', 'src/pages/library/[kind]/[slug].astro', 'src/pages/library/exercises/[slug].astro'])
      expect(astro(p)).toMatch(/<h2 class="eyebrow"[^>]*>References<\/h2>/);
  });
  it('the category filter matches /articles/: square segments with counts', () => {
    const cat = astro('src/pages/articles/[category].astro');
    expect(cat).toMatch(/All <em>\{total\}<\/em>/);
    expect(css).toMatch(/\.cat-filter\{display:inline-flex;flex-wrap:wrap;margin:0 0 22px;border:1px solid var\(--line-strong\)\}/);
  });
  it('orange is not used for links at rest on the homepage', () => {
    const home = astro('src/pages/index.astro');
    expect(home).toMatch(/\.hp-go\{[^}]*color:var\(--ink\)/);
    expect(home).toMatch(/\.hp-caption span:last-child\{color:var\(--ink\)\}/);
  });
  it('↗ only on links that leave the page or open a new tab', () => {
    expect(astro('src/layouts/ToolLayout.astro')).not.toMatch(/VIEW ALL ↗|ALL ARTICLES ↗|<em>↗<\/em>/);
    expect(astro('src/pages/index.astro')).not.toContain('↗');
    expect(astro('src/pages/about.astro')).toMatch(/Every calculator on GitHub ↗/);
  });
  it('tool pages say "Tools", like the nav', () => {
    expect(astro('src/layouts/ToolLayout.astro')).toMatch(/<a href="\/tools\/">Tools<\/a>/);
    expect(astro('src/pages/tools/index.astro')).not.toMatch(/Toolkit|TOOLKIT|<br \/>to show/);
  });
});

// v2.83.0: security scan (12/12).
describe('security scan fixes (v2.83.0)', () => {
  it('css-what is pinned to the patched release until its parents catch up', () => {
    const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
    expect(pkg.overrides?.['css-what']).toBe('^8.1.0');
  });
  it('the site sends Cross-Origin-Opener-Policy: same-origin', () => {
    const headers = readFileSync('public/_headers', 'utf8');
    const site = headers.split(/\n(?=\S)/).find(b => b.split('\n')[0].trim() === '/*');
    expect(site).toMatch(/^\s+Cross-Origin-Opener-Policy: same-origin$/m);
  });
});
