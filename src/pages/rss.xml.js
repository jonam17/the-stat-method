/**
 * /rss.xml — the articles feed (site audit 2026-12, release B). See src/data/rss.js.
 */
import { publishedArticles } from '../data/articles.js';
import { rssXml } from '../data/rss.js';
import { SITE } from '../site.config.js';

export async function GET({ site }) {
  const origin = (site?.origin || SITE.url).replace(/\/$/, '');
  const articles = await publishedArticles();
  const body = rssXml({
    origin,
    title: `${SITE.name} — Articles`,
    description: 'Sourced articles on training, nutrition and recovery from The Stat Method. Every claim cites its source.',
    items: articles.map(a => ({
      slug: a.id, title: a.data.title, dek: a.data.dek, category: a.data.category,
      published: a.data.published, updated: a.data.updated,
    })),
  });
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
