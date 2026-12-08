/** First-visit fixes (v2.64.3), from the 12/6 outside review. */
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
const read = p => readFileSync(p, 'utf8');

describe('first visit', () => {
  it('the home page Library section shows foods and fast food, counted from the data', () => {
    const s = read('src/pages/index.astro');
    expect(s).toContain('href="/library/foods/"');
    expect(s).toContain('href="/library/fast-food/"');
    expect(s).toContain('{foods.length} foods · {foodForms} forms');
    expect(s).toContain('{chains.length} chains · {chainItems} items');
    expect(s).not.toContain('How much of each nutrient you need, and exercises for each muscle group');
  });
  it('the Tools page points first-time visitors to the Baseline', () => {
    const s = read('src/pages/tools/index.astro');
    expect(s).toContain('Not sure where to start? Start with the Baseline.');
    expect(s).toContain('<a class="start-tool" href="/tools/baseline/">');
    expect(s).not.toContain('SEO_PRIORITY_TOOLS');   // the five-tool block, which repeated the category list, is gone (v2.64.4)
  });
  it('every tool page says its fields start with example values, and never hides that', () => {
    const s = read('src/layouts/ToolLayout.astro');
    expect(s).toContain('data-example-note');
    expect(s).toContain('The fields start with example values');
    // v2.65.2: after the first change the note changes its words and stays. Hiding it after one
    // edit let a half-example result pass as the visitor's own.
    expect(s).toContain("still holds an example value");
    expect(s).not.toMatch(/note\.hidden\s*=\s*true/);
  });
});
