// v2.66.1: the three-bar S from brand guide v4 replaces the old bar glyph and the "E" favicon.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { pageCardSvg } from '../../og/card.js';

const read = (p) => readFileSync(new URL(`../../../${p}`, import.meta.url), 'utf8');
const S_PATH = 'M0 0h24v4h-24zM20 0h4v7h-4zM0 0h4v14h-4zM20 10h4v14h-4zM0 20h24v4h-24zM0 17h4v7h-4z';

describe('brand mark (v2.66.1)', () => {
  it('header and footer draw the S at 24px, themed by currentColor and --signal', () => {
    const s = read('src/layouts/BaseLayout.astro');
    expect(s.split(S_PATH).length - 1).toBe(2);
    expect(s).toContain('fill="var(--signal)"');
    expect(s).not.toContain('<i></i><i></i><i></i>');
    expect(read('src/styles/global.css')).toContain('.glyph{display:block;width:24px;height:24px');
  });
  it('the favicon is the S on whole pixels, not the old E', () => {
    const svg = read('public/favicon.svg');
    expect(svg).not.toContain('M16 18h32v8H24');
    const nums = svg.match(/<path d="([^"]+)"/)[1].match(/[\d.]+/g);
    expect(nums.every(n => Number.isInteger(Number(n)))).toBe(true);
  });
  it('the web manifest uses the name, not "STATMETHOD", and the kit icons', () => {
    const m = JSON.parse(read('public/manifest.webmanifest'));
    expect(m.name).toBe('The Stat Method');
    expect(m.icons.map(i => i.src)).toEqual(expect.arrayContaining(['/icon-192.png', '/icon-512.png', '/icon-maskable-512.png']));
    expect(m.icons.find(i => i.purpose === 'maskable').src).toBe('/icon-maskable-512.png');
  });
  it('per-page share cards carry the S', () => {
    const svg = pageCardSvg({ kicker: 'Tool', title: 'TDEE Calculator', subtitle: 'x', footLeft: 'a', footRight: 'b' });
    expect(svg).toContain(S_PATH);
  });
  it('the home title matches the descriptor (health, fitness, nutrition)', () => {
    expect(read('src/pages/index.astro')).toContain('title="The Stat Method — Health, Fitness & Nutrition Tools"');
  });
});
