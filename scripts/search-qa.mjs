#!/usr/bin/env node
/**
 * Browser checks for two behaviours a source scan cannot see (v2.65.2):
 *
 * 1. Site search announces the highlighted result to screen readers. The input is a combobox
 *    whose aria-activedescendant follows the arrow keys, and a live region reads the count.
 *    Foods and fast-food chains are in the index.
 * 2. The example-values note on a calculator stays visible after the first change and says
 *    that unchanged fields are still examples.
 *
 * Serves dist/ (run after `npm run build`). Exit code 1 on any failure.
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { stubThirdParties } from './lib/stub-third-party.mjs';

const DIST = 'dist', PORT = 4402;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.webp': 'image/webp', '.woff2': 'font/woff2' };

function serve(dir, port) {
  const server = createServer(async (req, res) => {
    try {
      let p = decodeURIComponent(req.url.split('?')[0]);
      if (p.endsWith('/')) p += 'index.html';
      const body = await readFile(join(dir, p));
      res.writeHead(200, { 'Content-Type': MIME[extname(p)] ?? 'application/octet-stream' }).end(body);
    } catch { res.writeHead(404).end('not found'); }
  });
  return new Promise(r => server.listen(port, () => r(server)));
}

const { chromium } = await import('playwright');
const server = await serve(DIST, PORT);
const exePath = process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined;
const browser = await chromium.launch(exePath ? { executablePath: exePath } : {});
await stubThirdParties(browser);
const page = await browser.newPage();
const base = `http://localhost:${PORT}`;

let failures = 0;
const check = (ok, what) => { console.log(`  ${ok ? '✓' : '✗'} ${what}`); if (!ok) failures++; };

try {
  // ---- search ----
  await page.goto(`${base}/`);
  await page.keyboard.press('/');
  const input = page.locator('[data-search-input]');
  await input.waitFor({ state: 'visible' });
  check(await input.getAttribute('role') === 'combobox', 'search box is a combobox');
  check(await input.getAttribute('aria-controls') === 'search-results', 'search box controls the results list');

  await input.fill('oats');
  await page.waitForSelector('#search-opt-0');
  check(await input.getAttribute('aria-expanded') === 'true', 'results open: aria-expanded is true');
  check(await input.getAttribute('aria-activedescendant') === 'search-opt-0', 'first result is the active one');
  check(/oats/i.test(await page.locator('#search-opt-0').innerText()), '"oats" finds the Oats food page');
  check(/result/.test(await page.locator('[data-search-status]').innerText()), 'result count is announced');

  await input.fill('');
  await input.type('chick');
  await page.waitForSelector('#search-opt-0');
  const opts = await page.locator('[role="option"]').allInnerTexts();
  check(opts.some(t => /chick-fil-a/i.test(t)), '"chick" finds Chick-fil-A');
  if (opts.length > 1) {
    await page.keyboard.press('ArrowDown');
    check(await input.getAttribute('aria-activedescendant') === 'search-opt-1', 'ArrowDown moves the active result');
    check(await page.locator('#search-opt-1').getAttribute('aria-selected') === 'true', 'moved-to result is aria-selected');
    check(await page.locator('#search-opt-0').getAttribute('aria-selected') === 'false', 'previous result is no longer selected');
  }
  check(await page.evaluate(() => document.activeElement?.matches('[data-search-input]')), 'focus stays in the search box');

  await input.fill('zzzzqx');
  await page.waitForTimeout(100);
  check(await input.getAttribute('aria-expanded') === 'false', 'no matches: aria-expanded is false');
  check(await input.getAttribute('aria-activedescendant') === null, 'no matches: no active result');
  await page.keyboard.press('Escape');

  // ---- example-values note ----
  await page.goto(`${base}/tools/tdee-calculator/`);
  const note = page.locator('[data-example-note]');
  check(await note.isVisible(), 'example note shows on load');
  const weight = page.getByLabel('Weight', { exact: false }).first();
  await weight.fill('75');
  await page.waitForTimeout(100);
  check(await note.isVisible(), 'example note is still visible after one change');
  check(/still holds an example value/.test(await note.innerText()), 'note now says unchanged fields are examples');
} catch (e) {
  console.error(e);
  failures++;
} finally {
  await browser.close();
  server.close();
}

console.log(`\nSearch and example-note browser checks — ${failures} failure(s)`);
process.exit(failures ? 1 : 0);
