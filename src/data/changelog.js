/**
 * Site changelog (v2.62.0). Builds the /changelog/ list from the articles' own `changelog`
 * front matter, so the page and each article's revision history can never disagree.
 * An article with no "First published." note still gets one "New" entry on its publish date.
 */
const FIRST = /^first published\.?$/i;

export function buildChangelog(articles) {
  return articles.flatMap(a => {
    const href = `/articles/${a.id}/`, title = a.data.title;
    const log = a.data.changelog ?? [];
    const rows = log.map(c => FIRST.test(c.note.trim())
      ? { date: c.date, kind: 'New', note: '', title, href }
      : { date: c.date, kind: 'Revised', note: c.note, title, href });
    if (!log.some(c => FIRST.test(c.note.trim()))) rows.push({ date: a.data.published, kind: 'New', note: '', title, href });
    return rows;
  }).sort((x, y) => +y.date - +x.date);
}
