# The Stat Method — Deployment Runbook

This is the final owner/operator runbook for the first public deployment.

## 1. GitHub

Create or confirm the production repository. Keep `main` protected if you want pull requests to be the only path to production.

Recommended CI gate:

```bash
npm ci
npx playwright install --with-deps chromium
npm run qa:calculators
npm run qa:ui
npm test
npm run build
npm run check:placeholders
npm run citations -- lint
npm run audit
npm run qa:growth
```

The included GitHub Actions workflow runs this verification on pushes to `main` and on pull requests.

## 2. Production values

Set these values only after the real brand/domain/legal decisions are final:

```text
PUBLIC_SITE_URL=https://your-real-domain.com
STATMETHOD_GITHUB_HANDLE=your-real-github-handle
STATMETHOD_LEGAL_STATE=California
STATMETHOD_CONTACT_EMAIL=hello@your-real-domain.com
```

`PUBLIC_SITE_URL` must be the canonical HTTPS origin without a path/query/fragment. The others must be real values; do not commit secrets.

Run:

```bash
npm run qa:production
```

## 3. Cloudflare Pages

For the current static Astro build use:

- Production branch: `main`
- Build command: `npm run build`
- Build directory: `dist`
- Node: 22
- Environment: set `PUBLIC_SITE_URL` plus the owner-specific values above

Connect the Pages project to the GitHub repository rather than manually uploading build output, so future commits create deployments and preview builds.

## 4. Domain

Attach the real custom domain and verify HTTPS. HSTS is on (since v2.63.0, `public/_headers`), so every
hostname under the domain must serve HTTPS.

Confirm:

- `https://your-domain/`
- `https://your-domain/robots.txt`
- `https://your-domain/sitemap-index.xml`
- `https://your-domain/manifest.webmanifest`

## 5. Search Console

Use a Google Search Console **Domain property** for the root domain. Domain-property verification is DNS-based and covers the domain's protocols and subdomains. After verification, submit the site's `sitemap-index.xml` URL and inspect the five priority calculator URLs.

## 6. Analytics

Visit statistics use **Umami Cloud** (free Hobby plan: 100K events a month, 1 website, 6 months of data, no API), since v2.64.0.
The tag is in `BaseLayout.astro`, configured by `ANALYTICS` in `src/site.config.js` (website ID, script URL, `domains`).
It honours Do Not Track, does nothing on any host but thestatmethod.com (so local runs, CI and audits send nothing),
and is not loaded on `/embed/` pages. The CSP allows `cloud.umami.is` (script) and `gateway.umami.is` (data) site-wide.
Events go through `src/data/track.js` or `data-umami-event` attributes: a fixed name and the tool page, never a typed value.
Any new event, field or host means updating `/privacy/` in the same release (`analytics.test.js` pins the current list).

Read the numbers in the Umami dashboard; the monthly routine exports a CSV into the tracker Sheet (Hobby has no API).
Do not send calculator inputs, health measurements, or other entered values to analytics.

## 7. Security headers

`public/_headers` is already included. Verify the deployed response contains the baseline headers, including
`Strict-Transport-Security: max-age=31536000; includeSubDomains` (no `preload`). Set HSTS in `_headers`
only; leave Cloudflare's own HSTS setting off so the header is not sent twice.

## 8. Final smoke test

After deployment manually test:

- homepage and primary CTA
- one calculator from each major category
- article index + representative article
- methodology
- privacy / terms / ad disclosure
- 404 behavior
- robots and sitemap
- mobile navigation
- browser console for errors

## 9. Rollback

If a deployment introduces a regression, revert the Git commit and let the Git-connected Pages project redeploy the previous known-good revision. Keep the last successful launch build tagged in Git.
