// Reminder only: which fast-food chains still need a "How to order" carousel, or need theirs rebuilt.
// Compares src/content/fast-food/*.yaml with docs/CAROUSEL-LOG.md. Always exits 0.
import { readFileSync, readdirSync } from 'node:fs';

const DIR = 'src/content/fast-food';
const chains = readdirSync(DIR).filter(f => f.endsWith('.yaml')).map(f => {
  const text = readFileSync(`${DIR}/${f}`, 'utf8');
  return { slug: f.replace(/\.yaml$/, ''), checked: text.match(/checked:\s*["']?(\d{4}-\d{2}-\d{2})/)?.[1] ?? '' };
});
const rows = readFileSync('docs/CAROUSEL-LOG.md', 'utf8').split('\n')
  .filter(l => /^\|\s*\d+\s*\|/.test(l))
  .map(l => l.split('|').slice(1, -1).map(c => c.trim()))
  .map(([, slug, , status, checked, planned]) => ({ slug, status, checked, planned }));
const row = new Map(rows.map(r => [r.slug, r]));

const missing = chains.filter(c => !row.has(c.slug)).map(c => c.slug);
const todo = rows.filter(r => r.status === 'todo').map(r => r.slug);
const stale = chains.filter(c => row.get(c.slug)?.checked && c.checked > row.get(c.slug).checked).map(c => c.slug);
const gone = rows.filter(r => !chains.some(c => c.slug === r.slug)).map(r => r.slug);
const next = rows.find(r => r.status !== 'posted');

console.log(`\nCarousels — ${chains.length} chains · ${rows.filter(r => r.status !== 'todo').length} made · ${rows.filter(r => r.status === 'posted').length} posted`);
if (missing.length) console.log(`  ! NEW CHAIN, no carousel yet: ${missing.join(', ')} (add a row to docs/CAROUSEL-LOG.md)`);
if (todo.length) console.log(`  ! still to make: ${todo.join(', ')}`);
if (stale.length) console.log(`  ! data re-checked since the carousel was made, rebuild: ${stale.join(', ')}`);
if (gone.length) console.log(`  ! in the log but not on the site: ${gone.join(', ')}`);
if (!missing.length && !todo.length && !stale.length && !gone.length) console.log('  ✓ every chain has a current carousel');
if (next) console.log(`  next to post: ${next.slug}${next.planned ? ` (${next.planned})` : ''}`);
console.log('');
