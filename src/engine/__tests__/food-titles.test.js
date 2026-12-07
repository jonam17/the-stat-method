/** Food page titles (v2.64.2): lead with "<Food> Nutrition Facts", fit the 65-character audit limit. */
import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { foodPageTitle, titleCase } from '../../data/foods-meta.js';

const foods = readdirSync('src/content/foods').filter(f => f.endsWith('.yaml')).map(f => {
  const s = readFileSync(`src/content/foods/${f}`, 'utf8');
  return { file: f, name: s.match(/^name: (.*)$/m)[1].trim(), searchName: s.match(/^searchName: (.*)$/m)?.[1].trim() };
});

describe('food page titles', () => {
  it('title-cases a name', () => expect(titleCase('chicken breast')).toBe('Chicken breast'.replace('b', 'B')));
  it('uses the search name when given', () =>
    expect(foodPageTitle({ name: 'Bananas', searchName: 'Banana' })).toBe('Banana Nutrition Facts: Calories, Protein, Carbs, Fat'));
  for (const f of foods) {
    it(`${f.file}: starts with the food and fits 65 characters`, () => {
      const t = foodPageTitle(f);
      expect(t.length).toBeLessThanOrEqual(65);
      expect(t).toMatch(/^[A-Z][A-Za-z ]+ Nutrition Facts: Calories, Protein, Carbs, Fat$/);
    });
  }
  it('every food title is unique', () => expect(new Set(foods.map(foodPageTitle)).size).toBe(foods.length));
});
