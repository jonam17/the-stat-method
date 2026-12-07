/**
 * Event counts for the visit statistics (Umami, v2.64.0). The only analytics call in the codebase
 * that runs in the browser from our own scripts; links use `data-umami-event` attributes instead.
 *
 * Rules (the Privacy page states them, a test pins them):
 *  - the event NAME is all that is sent, plus at most the tool's page name ("tdee");
 *  - never a value a visitor typed or a result computed from it;
 *  - silent when the tracker is absent (blocked, Do Not Track, local, CI) — nothing may break.
 */
export const EVENTS = ['copy-results', 'save-pdf', 'embed-open', 'search-open'];

/** The tool slug from the page address (/tools/<slug>/), or '' elsewhere. Not user input. */
export function toolFromPath(pathname) {
  const m = /^\/tools\/([a-z0-9-]+)\/?$/.exec(pathname || '');
  return m ? m[1] : '';
}

export function track(name, win = typeof window === 'undefined' ? undefined : window) {
  try {
    if (!win || !win.umami || typeof win.umami.track !== 'function') return;
    const tool = toolFromPath(win.location?.pathname);
    if (tool) win.umami.track(name, { tool });
    else win.umami.track(name);
  } catch { /* analytics must never break a page */ }
}
