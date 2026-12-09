/**
 * The site-wide share card, for pages without their own.
 *
 * Since v2.66.1 this is the designed card from the brand kit (The-Stat-Method-Logo-Kit,
 * web/og-image.png: the three-bar S, the wordmark, the tagline and the descriptor inside
 * Datum corners), served as-is. Per-page cards are still generated (src/og/pages.js) and
 * carry the same mark. The old generated default needed the instrument count; the kit
 * card names no count, so nothing on it can go stale.
 */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export async function GET() {
  // The build runs from the repo root.
  const png = await readFile(join(process.cwd(), 'src/og/site-card.png'));
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
}
