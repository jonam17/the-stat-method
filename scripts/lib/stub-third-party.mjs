/**
 * The QA scripts open every page of the built site in a browser. Since v2.64.0 each page asks for the
 * Umami script, a third-party host. An audit must not depend on one (offline runs, a CI network
 * hiccup or an Umami outage would fail a release), and must not send visits to Umami either, so
 * requests to Umami's two hosts are answered with an empty file. Call once after `chromium.launch`;
 * it covers every page and context opened from that browser afterwards.
 */
export const UMAMI_HOSTS = /^https:\/\/(cloud|gateway)\.umami\.is\//;

export function stubThirdParties(browser) {
  const stub = ctx => ctx.route(UMAMI_HOSTS, route => route.fulfill({
    status: 200,
    contentType: route.request().url().endsWith('.js') ? 'text/javascript' : 'text/plain',
    headers: { 'access-control-allow-origin': '*' },
    body: '',
  }));
  const newContext = browser.newContext.bind(browser);
  browser.newContext = async (options) => { const ctx = await newContext(options); await stub(ctx); return ctx; };
  browser.newPage = async (options) => (await browser.newContext(options)).newPage();
  return browser;
}
