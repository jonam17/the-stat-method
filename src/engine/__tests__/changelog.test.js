import { describe, it, expect } from 'vitest';
import { buildChangelog } from '../../data/changelog.js';
import { peekValue } from '../../data/result-peek.js';

const art = (id, published, changelog) => ({ id, data: { title: id, published: new Date(published), changelog: changelog.map(([d, note]) => ({ date: new Date(d), note })) } });

describe('buildChangelog', () => {
  it('marks "First published." as New and other notes as Revised, newest first', () => {
    const rows = buildChangelog([art('a', '2026-08-06', [['2026-08-14', 'Fixed a threshold.'], ['2026-08-06', 'First published.']])]);
    expect(rows.map(r => r.kind)).toEqual(['Revised', 'New']);
    expect(rows[1].note).toBe('');
    expect(rows[0].href).toBe('/articles/a/');
  });
  it('adds a New entry on the publish date when there is no first-published note', () => {
    const rows = buildChangelog([art('b', '2026-11-01', [['2026-11-05', 'Chart source added.']])]);
    expect(rows).toHaveLength(2);
    expect(rows[1]).toMatchObject({ kind: 'New', date: new Date('2026-11-01') });
  });
  it('sorts across articles by date', () => {
    const rows = buildChangelog([art('old', '2026-01-01', []), art('new', '2026-12-01', [])]);
    expect(rows.map(r => r.title)).toEqual(['new', 'old']);
  });
});

describe('peekValue', () => {
  it('drops the ± range and keeps a symbol unit attached', () => expect(peekValue('16.4', '% ± 3.5')).toBe('16.4%'));
  it('spaces a word unit', () => expect(peekValue('2,970', 'kcal/day')).toBe('2,970 kcal/day'));
  it('handles no unit and no value', () => {
    expect(peekValue('21.1')).toBe('21.1');
    expect(peekValue('', '%')).toBe('');
  });
});
