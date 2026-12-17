/** Food page titles (v2.64.2, v2.84.0): lead with the food, every word capitalised, fit 65 characters. */
import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { foodPageTitle, foodMetaDescription, titleCase, CALORIES_FIRST } from '../../data/foods-meta.js';

const foods = readdirSync('src/content/foods').filter(f => f.endsWith('.yaml')).map(f => {
  const d = parse(readFileSync(`src/content/foods/${f}`, 'utf8'));
  return { file: f, slug: f.replace(/\.yaml$/, ''), d };
});

describe('food page titles', () => {
  it('title-cases a name', () => expect(titleCase('chicken breast')).toBe('Chicken Breast'));
  it('uses the search name when given', () =>
    expect(foodPageTitle({ name: 'Bananas', searchName: 'Banana' }, 'bananas')).toBe('Banana Nutrition Facts: Calories, Protein, Carbs, Fat'));
  it('capitalises every word of a two-word search name (v2.84.0: "Sweet potato")', () =>
    expect(foodPageTitle({ name: 'Sweet potatoes', searchName: 'Sweet potato' }, 'other')).toMatch(/^Sweet Potato /));
  it('sweet potatoes lead with calories', () =>
    expect(foodPageTitle({ name: 'Sweet potatoes', searchName: 'Sweet potato' }, 'sweet-potatoes')).toBe('Sweet Potato Calories & Nutrition Facts: Protein, Carbs, Fat'));
  for (const { file, slug, d } of foods) {
    it(`${file}: starts with the food, every word capitalised, fits 65 characters`, () => {
      const t = foodPageTitle(d, slug);
      expect(t.length).toBeLessThanOrEqual(65);
      const pattern = CALORIES_FIRST.has(slug)
        ? /^(?:[A-Z][a-z]* )+Calories & Nutrition Facts: Protein, Carbs, Fat$/
        : /^(?:[A-Z][a-z]* )+Nutrition Facts: Calories, Protein, Carbs, Fat$/;
      expect(t).toMatch(pattern);
    });
    it(`${file}: description names the food, carries the first form's numbers and fits 160 characters`, () => {
      expect(foodMetaDescription(d, 'FALLBACK').startsWith(d.name)).toBe(true);
      const desc = foodMetaDescription(d, 'FALLBACK');
      expect(desc).not.toBe('FALLBACK');
      expect(desc.length).toBeLessThanOrEqual(160);
      const v = d.forms[0]; const k = (v.serving ? v.serving.g : 100) / 100;
      expect(desc).toContain(`${Math.round(v.per100.kcal * k)} calories`);
    });
  }
  it('every food title is unique', () => expect(new Set(foods.map(f => foodPageTitle(f.d, f.slug))).size).toBe(foods.length));
  it('worked example: a medium baked sweet potato (114 g) is 103 kcal and 2.3 g protein', () => {
    const d = foods.find(f => f.slug === 'sweet-potatoes').d;
    expect(foodMetaDescription(d, '')).toMatch(/^Sweet potatoes, (baked in skin, )?1 medium sweet potato \(114 g\): 103 calories, 2\.3 g protein/);
  });
});
