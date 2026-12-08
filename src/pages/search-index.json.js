import { publishedArticles } from '../data/articles.js';
import { liveTools } from '../data/tools.js';
import { publishedNutrients, KINDS } from '../data/nutrients.js';
import { publishedExercises } from '../data/exercises.js';
import { publishedFoods } from '../data/foods.js';
import { publishedChains } from '../data/fast-food.js';

/**
 * Prebuilt search index, emitted as a static file at build time.
 *
 * The corpus is every live tool, article, nutrient, exercise, food and fast-food
 * chain, plus a handful of reference pages (counts come from the data, so this
 * comment does not track them). Individual menu items are left out: they would
 * swamp the results. It ships as one small JSON file and is searched entirely
 * in the browser. No search service, no runtime, nothing to keep online. It is
 * fetched lazily on first interaction with the search box rather than on page
 * load, so it costs nothing to anyone who never searches.
 */

// Reference pages worth finding by name. Kept explicit rather than globbed:
// the pages directory also holds endpoints, 404 and the dynamic article route,
// none of which should appear in results.
const PAGES = [
  { url: '/tools/', title: 'All calculators', desc: 'Every instrument on the site, by category.', kind: 'Page' },
  { url: '/articles/', title: 'All articles', desc: 'Long-form explainers with cited sources.', kind: 'Page' },
  { url: '/methodology/', title: 'Methodology', desc: 'Every equation used, and the paper it came from.', kind: 'Page' },
  { url: '/library/foods/', title: 'Foods', desc: 'Everyday foods: calories, protein, carbs, fat and fiber.', kind: 'Page' },
  { url: '/library/fast-food/', title: 'Fast food', desc: 'The biggest US chains, menus ranked by protein per 100 calories.', kind: 'Page' },
  { url: '/resources/', title: 'Resources', desc: 'Reference material and further reading.', kind: 'Page' },
  { url: '/editorial-policy/', title: 'Editorial policy', desc: 'How articles are sourced, reviewed and corrected.', kind: 'Page' },
  { url: '/about/', title: 'About', desc: 'What this site is and who makes it.', kind: 'Page' },
  { url: '/privacy/', title: 'Privacy', desc: 'What is collected. Calculator inputs stay in your browser.', kind: 'Page' },
  { url: '/terms/', title: 'Terms', desc: 'Terms of use.', kind: 'Page' },
];

export async function GET() {
  const articles = await publishedArticles();
  const nutrients = await publishedNutrients();
  const exercises = await publishedExercises();
  const foods = await publishedFoods();
  const chains = await publishedChains();

  const entries = [
    ...liveTools()
      .filter(t => t.slug)
      .map(t => ({
        url: `/tools/${t.slug}/`,
        title: t.name,
        desc: t.desc,
        cat: t.category,
        kind: 'Calculator',
      })),

    ...articles.map(a => ({
      url: `/articles/${a.id}/`,
      title: a.data.title,
      desc: a.data.dek,
      cat: a.data.category,
      kind: 'Article',
    })),

    ...nutrients.map(n => ({
      url: `/library/${KINDS.find(k => k.key === n.data.kind).slug}/${n.id}/`,
      title: n.data.name,
      desc: n.data.dek,
      cat: 'Library',
      kind: 'Library',
    })),

    ...exercises.map(e => ({
      url: `/library/exercises/${e.id}/`,
      title: e.data.name,
      desc: e.data.dek,
      cat: 'Library',
      kind: 'Library',
    })),

    ...foods.map(f => ({
      url: `/library/foods/${f.id}/`,
      title: f.data.name,
      desc: f.data.dek,
      cat: 'Food',
      kind: 'Food',
    })),

    ...chains.map(c => ({
      url: `/library/fast-food/${c.id}/`,
      title: c.data.name,
      desc: `${c.data.name} menu ranked by protein per 100 calories, from the chain's own nutrition figures.`,
      cat: 'Fast food',
      kind: 'Fast food',
    })),

    ...PAGES,
  ];

  return new Response(JSON.stringify(entries), {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
