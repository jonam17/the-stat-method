# Security scan — 2026-12-12

Run before launch, on the build of v2.82.0. The site is static: no accounts, no database, no forms that post
anywhere, no payments handled on the site (the Support link goes to Stripe's own page), and the calculators
run in the browser. That keeps the attack surface small. The scan looked for what can still go wrong on a site
like this.

## Result: one fix, one addition, nothing else found

| Area | What was checked | Result |
|---|---|---|
| Dependencies | `npm audit`, every advisory traced to its path | **Fixed in v2.83.0.** Three moderate advisories in css-what <8.1.0, build-time only (svgo; the Preact prerender plugin). Pinned to ^8.1.0 with an npm override; npm's own fix would have downgraded astro to 5. The built site was byte-identical before and after (182 pages); `npm audit` reports 0. |
| Secrets | source, scripts, workflows and the built site checked for key and token patterns; `.env` handling | None. `.env` is git-ignored; only `.env.example` is committed. CI already runs gitleaks over the whole history (pinned binary, SHA-256 checked). |
| Build leaks | source maps, local file paths, drafts, scheduled articles | None. No source maps or local paths. No drafts exist. The three scheduled articles (NEAT 12/13, HIIT 12/20, Alcohol 12/27) appear in no built file: page, search index, sitemap, RSS or share image. Their text is readable in the public repo, which is inherent to an open repository. |
| Headers / CSP | `public/_headers` | Strong: CSP with `default-src 'self'`, `frame-ancestors 'none'` (framing opened only for `/embed/*`), `object-src 'none'`, `base-uri` and `form-action` locked, HSTS for a year with subdomains, nosniff, a strict referrer policy and Permissions-Policy. **Added in v2.83.0:** `Cross-Origin-Opener-Policy: same-origin`. **Remaining weakness:** `'unsafe-inline'` in `script-src`. The build has 17 distinct inline scripts and no inline event handlers, so a hash-based CSP is practical: 17 hashes, already planned for after launch. |
| Third parties | every external host referenced by `src`/`href` in the built site | The only script that loads from another site is Umami (cloud.umami.is), and the CSP allows only that host. Everything else is plain links: Stripe, the six social accounts, GitHub, and research sources (DOI, PubMed, USDA, NIH and others). No external fonts, images or iframes. |
| Client-side code | `innerHTML`, `set:html`, `eval`, URL parameters, `postMessage` | Safe. Every `innerHTML` and `set:html` inserts build-time data or numbers parsed from inputs, never raw text a visitor typed. JSON-LD escapes `<`. The embed's `?theme=` is used only if it is exactly `light` or `dark`; the Library's `#hash` is looked up in a fixed list. No `eval`, no `postMessage`. No `target="_blank"` link is missing `rel="noopener"`. |
| GitHub workflows | permissions, triggers, secret handling, action versions | Good. Every workflow has `contents: read` only; no `pull_request_target`; the deploy hook secret is passed through an environment variable and never printed. Actions are pinned to major versions of GitHub's own actions, which is acceptable. |

## Not checkable from the build machine (maintainer)

- **The live site's headers:** the workspace has no route to thestatmethod.com. Run Mozilla Observatory
  (observatory.mozilla.org) once v2.83.0 is live and send the grade. Expect a note about `'unsafe-inline'`.
  (PENDING 87d)
- **Account security:** MFA on GitHub, Cloudflare, Umami and the registrar; GitHub push protection and
  private vulnerability reporting. (PENDING 87)

## Considered and not done

- **`/.well-known/security.txt`:** `SECURITY.md` already gives the reporting route, and security.txt requires an
  `Expires` date that must be renewed every year or the file becomes invalid. Not worth the upkeep for now.
- **Subresource Integrity on the Umami script:** Umami updates the hosted script in place, so a hash would break
  visit statistics without warning. The CSP limiting scripts to that one host is the protection instead.
- **HSTS preload:** hard to undo; a separate decision (see `_headers`).
