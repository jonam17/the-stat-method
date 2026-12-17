/**
 * Exercise page titles (v2.84.0, from the 12/16 Search Console export). The old title,
 * "Seated leg curl — Library — The Stat Method", spent a third of its length on site structure while
 * people searched "seated hamstring curl", "seated leg curl", "seated cable row". The new title leads
 * with the exercise, adds the other name people search for where the data showed one, and names what
 * the page holds (main muscles, how to do it, the evidence). BaseLayout adds the brand when it fits.
 * Kept free of astro:content for tests.
 */
import { titleCase } from './foods-meta.js';

export const TITLE_MAX = 65;

/** The other name people search for, only where Search Console showed it. */
export const EXERCISE_ALIASES = {
  'seated-leg-curl': 'Seated Hamstring Curl',
  'lying-leg-curl': 'Lying Hamstring Curl',
};

const TAILS = [': How to Do It, Muscles Worked and Evidence', ': Form, Muscles and Evidence', ': Form and Evidence', ''];

export function exercisePageTitle(slug, name) {
  const alias = EXERCISE_ALIASES[slug];
  const head = titleCase(name) + (alias ? ` (${alias})` : '');
  for (const tail of TAILS) {
    const t = head + tail;
    if (t.length <= TITLE_MAX) return t;
  }
  return head;
}
