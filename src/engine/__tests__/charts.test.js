/**
 * Article charts (src/charts). Only five row colours exist (.ch-f0–.ch-f4 in global.css), so an
 * interval chart with more rows would draw some bars with no colour at all — invisible in dark
 * mode. Such charts must set `rowFill`.
 */
import { describe, it, expect } from 'vitest';
import { CHARTS } from '../../charts/definitions.js';
import { renderChart } from '../../charts/render.js';

const ROW_COLOURS = 5;

describe('interval charts', () => {
  const defs = Object.entries(CHARTS).map(([id, make]) => [id, make()]).filter(([, d]) => d.type === 'interval');

  it('every interval chart with more rows than colours sets one rowFill', () => {
    for (const [id, d] of defs) {
      if (d.rows.length > ROW_COLOURS) expect(d.rowFill, id).toBeTypeOf('number');
      if (d.rowFill != null) expect(d.rowFill, id).toBeLessThan(ROW_COLOURS);
    }
  });

  it('rowFill gives every bar the same colour; without it rows take colours in turn', () => {
    const rows = [1, 2, 3].map(n => ({ label: `r${n}`, low: n, high: n + 1, point: n + 0.5 }));
    const base = { type: 'interval', kind: 'paper', source: 'Test', title: 't', desc: 'd', caption: 'c', x: { label: 'x' }, rows };
    const classes = def => [...renderChart('t', def).matchAll(/ci-bar (ch-f\d)/g)].map(m => m[1]);
    expect(classes(base)).toEqual(['ch-f0', 'ch-f1', 'ch-f2']);
    expect(classes({ ...base, rowFill: 3 })).toEqual(['ch-f3', 'ch-f3', 'ch-f3']);
  });

  it('the Zone 2 heart-rate chart caption is computed from its rows', () => {
    const d = CHARTS['zone2-heart-rate-by-method']();
    const means = d.rows.map(r => r.point);
    expect(Math.min(...means)).toBe(130);
    expect(Math.max(...means)).toBe(154);
    expect(d.caption).toContain('from 130 to 154 beats');
    expect(d.caption).toContain('24 apart');
  });
});
