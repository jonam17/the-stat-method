/** Exercise page titles (v2.84.0): lead with the exercise, no "Library" crumb, fit 65 characters. */
import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { exercisePageTitle, EXERCISE_ALIASES, TITLE_MAX } from '../../data/exercises-meta.js';

const exercises = readdirSync('src/content/exercises').filter(f => f.endsWith('.yaml')).map(f => ({
  slug: f.replace(/\.yaml$/, ''),
  name: readFileSync(`src/content/exercises/${f}`, 'utf8').match(/^name: (.*)$/m)[1].trim(),
}));

describe('exercise page titles', () => {
  it('seated leg curl carries the name people search for', () =>
    expect(exercisePageTitle('seated-leg-curl', 'Seated leg curl')).toBe('Seated Leg Curl (Seated Hamstring Curl): Form and Evidence'));
  it('aliases only point at real exercises', () =>
    Object.keys(EXERCISE_ALIASES).forEach(s => expect(exercises.map(e => e.slug)).toContain(s)));
  for (const { slug, name } of exercises) {
    it(`${slug}: starts with the exercise, no Library crumb, fits ${TITLE_MAX}`, () => {
      const t = exercisePageTitle(slug, name);
      expect(t.length).toBeLessThanOrEqual(TITLE_MAX);
      expect(t.toLowerCase().startsWith(name.toLowerCase())).toBe(true);
      expect(t).not.toMatch(/Library/);
    });
  }
  it('every exercise title is unique', () =>
    expect(new Set(exercises.map(e => exercisePageTitle(e.slug, e.name))).size).toBe(exercises.length));
});
