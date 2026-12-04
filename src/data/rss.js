/**
 * RSS 2.0 feed of the articles (site audit 2026-12, release B). Built by hand rather
 * than with @astrojs/rss: about forty lines, no new dependency, and testable here.
 *
 * Only published articles go in: the page passes publishedArticles(), so drafts and
 * future-dated articles stay out, exactly as on /articles/. The daily scheduled build
 * adds an article to the feed on the day it goes live.
 *
 * Each item carries the title, link, date and the article's dek as description —
 * not the full text, so readers come to the page, where sources and caveats sit
 * beside the claims.
 */

const XML_ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' };
export const escapeXml = s => String(s).replace(/[&<>"']/g, c => XML_ESCAPES[c]);

/** RFC 822 date, as RSS 2.0 requires: "Sun, 06 Dec 2026 00:00:00 GMT". */
export const rfc822 = d => new Date(d).toUTCString();

/**
 * @param {object} o
 * @param {string} o.origin   site origin, no trailing slash
 * @param {string} o.title    channel title
 * @param {string} o.description
 * @param {Array<{slug:string,title:string,dek:string,category:string,published:Date,updated?:Date}>} o.items
 *        newest first
 */
export function rssXml({ origin, title, description, items }) {
  const feedUrl = `${origin}/rss.xml`;
  // lastBuildDate is the newest article date, not the build time, so the file only
  // changes when the content does (daily rebuilds would otherwise rewrite it).
  const newest = items.reduce((m, i) => Math.max(m, +(i.updated ?? i.published)), 0);
  const entries = items.map(i => {
    const url = `${origin}/articles/${i.slug}/`;
    return [
      '    <item>',
      `      <title>${escapeXml(i.title)}</title>`,
      `      <link>${escapeXml(url)}</link>`,
      `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
      `      <pubDate>${rfc822(i.published)}</pubDate>`,
      `      <category>${escapeXml(i.category)}</category>`,
      `      <description>${escapeXml(i.dek)}</description>`,
      '    </item>',
    ].join('\n');
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(title)}</title>`,
    `    <link>${escapeXml(origin)}/articles/</link>`,
    `    <description>${escapeXml(description)}</description>`,
    '    <language>en-us</language>',
    `    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml"/>`,
    ...(newest ? [`    <lastBuildDate>${rfc822(newest)}</lastBuildDate>`] : []),
    ...entries,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
}
