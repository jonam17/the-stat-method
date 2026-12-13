# Conventions

Rules this codebase already follows. They exist because each one was learned by getting it
wrong — the note after each says how. Follow them when adding anything.

---

## 1. Safety rails

**Refuse, do not warn.** When a request is unsafe, do not compute the result and put a warning
beside it. Compute nothing. A tool that produces a trajectory toward a harmful goal has already
done the harm, whatever text sits next to it.

**Route refusals through `Panel`'s `notice` prop.** `notice` takes precedence over children, so
the numbers are never built. Rendering a warning *above* the results leaves the results on
screen — that was a real bug in Hand Portions.

**Refusal copy names no numbers.** No weights, no thresholds, no "you are X below Y". For
someone restricting, a stated shortfall reads as achievement. Warnings lead with what the tool
*did* ("we've held this target at 1,200 kcal"), not how far under the request fell.

**Rails may be raised, never lowered, without a source.** Tightening on evidence is fine.
Loosening on a literature review, without a clinician, is not.

**Every rail needs an invariant test.** Test the property ("no exported function returns below
the floor across this sweep"), not the mechanism. Future callers are then covered without
writing new tests.

> *Learned:* the underweight guard originally only caught tools with a target weight. Tools
> with a goal *direction* — "Cut", no target — sailed through. A deficit with no stated target
> is still a deficit.

## 2. Guarding a nulled result object

When a `useMemo` returns a reduced object (`{ blocked: true }`, `{ incomplete: true }`),
**guard every sibling block that reads it**, not just the first.

> *Learned:* the deficit planner guarded its first child but five later blocks still read
> `r.sim`. They threw on `undefined.toFixed()`, React unmounted the whole island, and the
> *inputs* disappeared — which is why the tool looked like it vanished while typing.

## 3. Dark mode

**Never use `background:var(--ink)` without a dark-mode pin.** `--ink` also paints body text;
once it flips, the panel and its text collapse to the same value.

Every such rule needs `:root[data-theme="dark"] .thing{background:#171717;color:#F2F1EE}`.

Currently pinned: `.results` `.stat` `.cta-card` `.band` `.pctrow`.

**Measure contrast, do not eyeball it.** AA is 4.5:1 for body text, 3:1 for graphics. Compute
it. Safety copy currently runs 8.4:1–14.7:1 and should stay there — it is the most important
text on the site and should be the most legible.

> *Learned:* `.cta-card` shipped unreadable on every article in dark mode. The same trap had
> already been caught and pinned for `.results`; nobody checked whether it applied elsewhere.
> When you fix one instance of a class of bug, grep for the rest.

## 4. Inputs

**`<Num>` requires `min` and `max`.** No defaults. Ranges are physiological, per field — a
barbell load and a neck circumference are not the same shape of number. Out-of-range values are
*reported*, never silently clamped.

**Use `<TimePicker>`, never `<input type="time">`.** The native control renders per browser and
OS locale, so a visitor on a 24-hour locale saw a 24-hour field on a US-facing site.

**Resize the layout when you change the control.** A three-select picker does not fit where a
one-field input did.

> *Learned:* the caffeine drink row kept its four-column grid after the time control tripled in
> width. The source select collapsed to a single character.

## 5. Colour

`--signal` (orange) is reserved for the one thing the page wants you to act on. Do not use it
for state.

| Meaning | Token | Light | Dark |
|---|---|---|---|
| Live / free / good | green | `#2F6B43` | `#7FC79A` |
| Freemium / neutral info | blue | `#2A6070` | `#7FBBD0` |
| Paid / caution | amber | `#8A5A12` | `#E0B063` |
| Research / neutral | grey | `#4A4A46` | `#B8B8B2` |
| Affiliate / disclosure | signal | `#9A3D10` | `#FF9E73` |

Affiliate deliberately uses signal: it is a **disclosure**, not metadata, and must not be
mistakable for one.

**Pills carry categories, not opinions.** "Paid" is a category; "Best-in-class for accuracy" is
an endorsement and belongs in prose.

## 6. Citations

Six checks, ordered by what they actually caught across 80 citations. Full version in
`docs/citation-checklist.md`.

1. **Exists** — lowest yield; nearly everything passes
2. **Supports the specific claim** — not just the topic
3. **Population fit** — *highest yield*. Who was studied vs who uses the tool
4. **Provenance of the number** — for anything backing an engine constant
5. **Funding / competing interests** — 4 for 4 on nutrition papers
6. **Superseded since** — anything pre-2010 or sole support for a headline figure

**Never write an identifier from memory.** Not a PMID, DOI, volume or page. If it was not on
screen, it does not go in the file. If a source cannot be confirmed, omit the link and say so.

**An article publishes a verification claim only at 100%.** "2 of 5 verified" reads weaker than
saying nothing. `npm run citations complete <file>` refuses below full.

**Place inline `[n]` markers last.** Inserting a citation renumbers everything after it, and a
shifted marker that still lands in range cannot be detected automatically. Run
`npm run citations markers <file>` after any reference-list edit.

## 7. Tool listings

Use `liveTools()`, never raw `TOOLS`. The raw list contains unreleased entries.

## 8. Before shipping

```bash
npm run qa:release          # production config · calculators · UI · tests · build ·
                            # placeholders · citation lint · Playwright audit
```

`qa:production` needs `dist/`, so build first. Env values must be **shell exports or host
environment settings** — a `.env` file satisfies the build but not the standalone QA scripts.

**The Playwright audit is not optional.** It is the only check that runs a real browser. Since v2.12.1
it also sweeps the header at every width from 320 to 1440px (mouse and touch) and checks that every
control on every page is 44px on a touch screen; new controls need a `pointer: coarse` rule in the
MOBILE & PERFORMANCE section at the end of `global.css`. A
nested `<p>` shipped past 230 passing unit tests and a clean build; only the audit caught it.

## 9. Dependencies

Do not upgrade for the sake of it. As of Astro 7.2.0: `npm audit` reports zero
vulnerabilities, and 7.3.1 installs only with `--legacy-peer-deps` because `@astrojs/mdx`
peers have not settled. Verified working on 7.3.1 + mdx 8.0.0 — but a flag that suppresses
peer checking is a reason to wait, not proceed.

**UPDATED 2026-09-19.** Both conditions were met: a CRITICAL advisory appeared against
astro <=7.2.7 (RCE via AVIF image optimization; authorization bypass in base-path handling),
and the peer conflict that previously required `--legacy-peer-deps` has resolved. Now on
astro 7.3.3 + @astrojs/mdx 8.0.1, `npm audit` clean.

**Not acted on, 2026-10-01: GHSA-ch52-4w7c-c8xp (http-cache-semantics, via astro).** No patched
version exists; `npm audit fix --force` would downgrade astro to 2.10.9. The flaw lets one visitor
read another's response from a shared HTTP cache. This site is fully prerendered: astro runs only at
build time, nothing it runs serves visitors, and no session cookies exist, so there is no shared cache
to read. Revisit when a patched version ships (kornelski/http-cache-semantics#56) — then upgrade
through the normal update, not `--force`.

**Resolved, 2026-10-13 (v2.20.0).** A patched http-cache-semantics (4.3.0) shipped, and `npm audit` had
also picked up advisories against sharp (librsvg, which renders the share cards), source-map-js and
smol-toml. All four were fixed by a plain `npm audit fix` — patch versions only, astro unchanged at
7.3.3 — and `npm audit` reports zero vulnerabilities.

**Override, 2026-12-12 (v2.83.0, security scan): css-what pinned to ^8.1.0.** Three moderate advisories
(GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942, GHSA-9j36-46c5-8qff: CSS selector injection and stack
exhaustion) hit css-what <8.1.0, reached through svgo (astro's SVG optimiser) and node-html-parser
(@preact/preset-vite's prerender plugin). Both run only at build time on our own files, so visitors
were never exposed. `npm audit fix --force` offered to downgrade astro to 5.15.9; instead
`package.json` has `"overrides": { "css-what": "^8.1.0" }`. The lockfile change was css-what alone, and
the built site was byte-for-byte identical before and after (diff of all 182 pages). `npm audit`: 0.
**Remove the override** once svgo and node-html-parser depend on css-select 7+ / css-what 8.1+ on their
own (check with `npm ls css-what` after the next Astro or Preact update).

**A note on the upgrade itself.** Deleting `package-lock.json` and installing from scratch
trips an npm resolver crash (`Cannot read properties of null (reading 'edgesOut')`). The
working sequence is: install once with `--legacy-peer-deps` to generate the lockfile, delete
`node_modules` only, then `npm install` normally. Do not delete the lockfile.

**The standing rule is unchanged: do not upgrade for its own sake — upgrade when an advisory
says to.** `npm audit` is the trigger, not a version number being available.

## 10. Deployment (Cloudflare)

**`wrangler.jsonc` must stay in the repo.** It declares the site as static assets with no
`main` entry and no Astro adapter.

Without it, `wrangler deploy` auto-detects Astro, assumes SSR, and runs `astro add cloudflare`
inside the build container — injecting an adapter this project does not use. On Astro 7.2.0
that adapter fails with `[MISSING_EXPORT] "renderForPrerender"`.

> *Learned:* the first deploy failed exactly this way. The site had already built successfully
> — 48 pages, "Build command completed" — and the failure came from auto-config rebuilding it
> with an adapter bolted on. Read past the first success in a deploy log; the error may be
> from a second build you did not ask for.

**Do not add an Astro adapter.** Every page is prerendered. An adapter would move rendering to
request time, defeat the static hosting model, and re-introduce the version conflict above.

Environment values go in the Cloudflare dashboard, not in a committed file. (Hardcoding the
non-secret fallbacks in `site.config.js` is fine for the handle, state and contact email; the
domain should still come from the environment.)

**Preview origins are never indexed.** `BaseLayout` emits `noindex` automatically when
`SITE.url` is a `workers.dev` / `pages.dev` host or still contains a placeholder, and flips to
`index,follow` the moment a real domain is set. Nothing to remember at cutover.

## 11. Links to the repository

Use `repoUrl()` from `site.config.js`, never a hand-written GitHub URL. The site tells readers
"every calculator on GitHub" and "the maths is on GitHub with unit tests" — those claims should
land on the code, not a profile page. `AUTHOR.repo` is the single place the repository name
lives.

The sponsors link is separate and correctly stays on the profile: `github.com/sponsors/<handle>`
is a GitHub account URL, not a repository one.

## 12. Claims about the site itself

**The homepage must not outrun the work.** Every trust claim has to be true on the day it
ships, not true once something pending is finished.

> *Learned:* the live homepage stated *"Reviewed by professionals — health articles are checked
> by credentialed reviewers, credited by name on the page."* No article had a reviewer;
> clinical review is still pending. A site whose entire argument is that it does not overstate
> things was overstating the one thing that matters most. Replaced with a claim that is true —
> all 80 citations verified against their originals.

**The README's headline counts are checked.** `npm run qa:readme` (part of `qa:release`) fails when
"N calculators · N sourced articles · N unit tests" no longer matches the registry, the non-draft
articles and the tests Vitest collects. Keep other counts out of the README; they go stale unchecked.

Do not restore a review claim until a named clinician has signed off. The article schema only
emits `reviewedBy` when `reviewStatus === 'reviewed'`; the marketing copy must be held to the
same standard as the structured data.

**Monetisation must not create data.** Donations go through a Stripe Payment Link — an
outbound link, like an affiliate link. Stripe hosts the whole flow and this site receives
nothing back.

A server-side Checkout integration with a donations table was specified and declined. It would
have stored donor emails and messages, which would falsify four published claims: "nothing
stored, no signup", "your numbers never leave your device", "no database", and the CCPA
statement that we hold no personal information to disclose or delete. Before adding any
feature that receives user data, check it against `/privacy/` and the homepage trust block
first — those are promises, not copy.

**Dev affordances must not ship.** `AdSlot` rendered a grey "Ad slot — 728 × 90" placeholder
to real visitors while ads were disabled, despite a comment saying it rendered nothing in
production. It is now gated on `import.meta.env.DEV`.

## 13. Releases

**Every change that ships gets a tag and a README changelog entry.** No exceptions for small
changes — a security fix shipped untagged is exactly the one you will later need to find.

- **Version with semver.** `MAJOR.MINOR.PATCH`:
  - **Major** — brand, canonical URL, or anything that breaks a published promise or link
  - **Minor** — new content, tools, pages, resources, or features
  - **Patch** — fixes, wording, dependency and security updates with no new capability
- **Add the changelog entry to `README.md` in the same commit**, newest first, under the tag
  it ships as. Group by what a reader cares about, not by file.
- **Name phased work in the heading**, e.g. `v2.1.0 — Phase 1 Revision`.
- **Tag annotated, and push with `--follow-tags`** so the tag and commit cannot drift apart:

  ```bash
  git tag -a vX.Y.Z -m "Summary"
  git push --follow-tags
  ```

> *Learned:* between v2.0.0 and v2.1.0 several changes shipped untagged — including a
> security upgrade for a critical Astro advisory. They had to be reconstructed into the v2.1.0
> entry after the fact. Tagging at the time is cheaper than archaeology.

## 14. Features that export a result

**Anything that copies, prints, shares or saves a result must render inside the results
panel's normal branch** — the one a safety rail's `notice` replaces. Placement is the safety
mechanism: a refused result then has nothing to export, with no separate check to forget.

`src/components/__tests__/result-actions.test.jsx` pins this for Save results. Extend it for
any new export.

> *Learned:* the Macro Calculator builds its own results section rather than using `Panel`, so
> it needed its buttons placed by hand inside its own `!r.blocked` guard. A tool that bypasses
> the shared component also bypasses whatever the shared component was protecting.

## 15. Contact routes and the privacy policy

**Every way a reader can send us something must be described in `/privacy/`.** The site
collecting nothing is not the same as us receiving nothing. An address that invites mail, on a
page that says no personal information is collected, is a false statement the moment someone
writes.

## 16. Recommending people and products

- **Verify credentials against a current primary source** — the person's institution, not a
  list. Titles in submitted lists are frequently wrong.
- **State competing interests on the entry itself**, including shared ownership between listed
  resources.
- **Record deliberate exclusions** in the review that produced them, so an omission reads as a
  decision rather than an oversight.

## 17. Copying changes into the repository

**Copy with `rsync` from Terminal, not by dragging in Finder.** Finder hides files and folders
whose names start with a dot, so drag-and-drop silently skips `.github/` — and with it CI,
Dependabot and the issue forms. Nothing fails; the files are just absent.

From inside the repository, with the new build extracted to `~/Downloads/the-stat-method`:

```bash
rsync -av --exclude .git --exclude node_modules ~/Downloads/the-stat-method/ ./
git status
```

`rsync` copies hidden files and never touches `.git`. Read `git status` before committing —
a `.github/` path appearing there is the sign it worked.

> *Learned:* v2.2.0 and v2.3.0 both changed files under `.github/`, and neither change reached
> the repository. It was caught by checking the live repository against the build, not by any
> test — CI cannot report on a workflow step it was never given.

## 18. Listing articles

**Never call `getCollection('articles')` directly.** Use `publishedArticles()` from
`src/data/articles.js`. The publishing rule — not a draft, and dated today or earlier — lives in
one place, so no page can quietly show an article another page hides.

> *Learned:* six pages each wrote their own filter, and the search index wrote none. It would have
> published scheduled articles into live search before their date.

## 19. Writing articles

**`aiAssisted` is set explicitly on every article.** Omitting it defaults to `false`, which renders
"Written and edited by a person." `qa:articles` enforces this.

> *Learned:* eighteen AI-drafted articles displayed "Written and edited by a person" — not because
> anyone chose that, but because the field was left out and a default filled the gap. A default
> that makes a claim to readers should never be reachable by omission.


Follow `docs/ARTICLE-WORKFLOW.md`. The two rules most likely to be broken under time pressure:
**no claim from memory**, and **a person checks every AI-drafted article before it publishes** —
because `aiAssisted: true` tells readers exactly that.

## 20. Charts

- **Plot only the range the thing is used in.** A formula is defined far beyond the people it
  applies to, and a chart will happily draw it there. Plotting DOTS and Wilks down to 40 kg produced
  a confident, wrong conclusion about the light end — no man competes below 59 kg.
- **Compute every number in a caption**, including qualitative claims that rest on numbers ("the
  margins overlap"). A typed figure goes wrong silently when a formula is corrected.
- **Never put two units on one axis**, even when the numbers look alike. Grams per kilogram of
  bodyweight and grams per kilogram of lean mass are not the same quantity.
- **Where an external figure exists, test against it.** DOTS and Wilks are pinned to published
  competition scores; internal consistency cannot catch a wrong coefficient.
- **Look at the chart before shipping it.** Every problem above was found by looking at a rendered
  chart, not by a test.

## 21. One calculation engine, many interfaces

- **A calculator's result is computed in the engine, never in its component.** Components hold
  input state and render. If a `useMemo` contains more than a call to an engine function, the
  logic belongs in `src/engine/results.js`.
- **Refusal is decided by `eligibility()`.** Do not assemble refusals from individual rules in a
  component, and never call `ageInScope` or `checkWeightTarget` from one — a test enforces it.
  Pass the inputs you have; rules whose inputs are absent do not apply.
- **When several refusals apply, the most protective message wins**: pregnancy, then a weight
  target below a healthy BMI, then age. The underweight message carries a clinician-staffed
  helpline; the under-18 message does not.
- **Safety wording comes from `RAIL_COPY` or the engine.** Never reuse a message because it is
  nearby — check that every word is true in the new context.
- **The Baseline composes; it never computes.** `baseline.test.js` asserts each section equals its
  standalone result and scans `baseline.js` for arithmetic.

> *Learned:* the Macro Calculator and Deficit Planner applied different calorie floors to the same
> breastfeeding user, because each composed the rules in its own component. Nothing failed.

## 22. Exercise the refusal, not just the page

**A refusal that works in the engine can still fail on the page.** Every safety rail needs a
browser check that enters the inputs it should refuse and confirms the message appears —
`npm run qa:refusals`. Loading a page at its defaults proves nothing about refusals, because
defaults are chosen to produce a result.

> *Learned:* the Macro Calculator's underweight refusal was correct in the engine and in every
> unit test, and crashed the page every time it fired — a summary bar read values the refused
> result did not carry. The people it existed to protect saw a broken calculator. Nothing noticed,
> because nothing ever typed in an underweight weight.

## 23. The Library

- **`publishedNutrients()` is the only way to list nutrients** — the same rule as articles. Drafts
  show in `npm run dev` and never in a build.
- **Every value comes from the nutrient's data file**; the page template contains no numbers. Follow
  `docs/LIBRARY-WORKFLOW.md` to add one.
- **Never link to an empty section.** The Library tab, index, sitemap entry and search results appear
  only once a nutrient is published — decided by reading the files, not by a setting someone must
  remember to change.
- **Say what an upper limit covers.** A supplement-only limit below the recommended amount is correct,
  not a typo. `ul.appliesTo` records which, so no one "fixes" a true value. For any limit that is not
  total, the words come from the file (`ul.scope`), never from the template — there is no default.
- **File a nutrient under what its source calls it.** Choline is "an essential nutrient", not a vitamin,
  so it has kind `other` ("Other nutrients"). A section appears only once something in it is published.
- **Print each table in its own unit.** `intake.unitLabel` and `sources.unitLabel` (`src/data/units.js`)
  carry the fact sheet's label — mcg RAE, mcg DFE, mg NE — where the recommended amount, the food table and
  the upper limit are not the same measure. Plain "mcg" on both would invite a comparison the source does not make.
- **A summary never shows a value under a label wider than the range it applies to.** The summary
  boxes are built from runs of age brackets with identical values (`src/data/brackets.js`), and men and
  women are shown separately where they differ. The template, chart and tests all read brackets through
  that one module.

> *Learned:* the first template showed the higher 19–50 value under "Adults 19–70". Correct for vitamin
> D, where every bracket to 70 is the same; for iron it would have told men and everyone over 50 to aim
> for 18 mg instead of 8. The template also printed "supplements and fortified foods" above every
> supplement-only limit — false for magnesium, whose sheet says supplements and medicines. Neither
> showed until a second nutrient used the template.

> *Learned:* `.warnbar` was designed for the calculators' dark results panel. On a Library page, on the
> light background, its pink text measured 1.39:1 — the scope warning, the most important sentence on
> the magnesium page, was nearly illegible. Vitamin D's limit is total, so the warning had never
> rendered on a published page. When a shared component moves onto a new background, measure it
> again (§3).

## 24. Layout at phone width

- **A class that shares an element with `.wrap` sets vertical padding only** — `padding-block`, never
  the `padding` shorthand. A horizontal `0` in a later rule silently cancels the side gutter.
- **Never put `.sr-only` on a `<table>`.** Tables ignore `width` and `overflow`, so a hidden table keeps
  its full width and the page scrolls sideways. Hide a wrapping `<div>` instead.
- **Every page needs a layout wrapper.** A page that brings its own `<main>` gets no gutter and nests
  inside the layout's `<main>`; use `<div class="wrap section">` like the others.
- `npm run audit` checks every page at 360px wide. A desktop screenshot cannot show any of the above.
- **Fit with room to spare, not by a pixel or two.** CI runs a different Chromium, and text renders a
  little wider or narrower there. A layout that fits by 2px on your machine can fail on GitHub.

> *Learned (v2.10.5):* the navigation fitted at 360px by 1.6px — locally and in review. GitHub's newer
> Chromium drew it 2px wider and the phone check failed on all 62 pages. The measurement that showed the
> bar never shrank below 358px had been taken and read as "fits", not as "has no slack".

> *Learned:* below 1,150px, every article, Library page and text page had no side margin, the legal
> pages had none at any width, and every page with a chart scrolled sideways on phones — the worst by
> 357px. All of it shipped past unit tests, a clean build and the Playwright audit, because the audit ran
> at 1,280px only. Found by looking at the Library on a phone.

## 25. Line breaks next to inline tags

**Never wrap a source line directly before or after an inline tag** — `<a>`, `<code>`, `<em>`,
`<strong>`, `<b>`. The build drops that line break, so the words on either side run together. Break
between two plain words instead:

```html
<!-- wrong: renders "See ouradvertising disclosure" -->
See our
<a href="/ad-disclosure/">advertising disclosure</a>.

<!-- right -->
because we never had it.
See our <a href="/ad-disclosure/">advertising disclosure</a>.
```

`npm run audit` fails on letters touching an inline tag with no space, unless CSS supplies the gap.

> *Learned:* seven places on the Privacy and Advertising disclosure pages read as run-together words,
> including all three email links on the Privacy page. The source looked correct; only the built page was
> wrong. Fixing them by hand, a new line break went straight back in next to an `</em>` — the audit
> caught it, which is the case for having the check.

## 26. Share cards

- **A card says only what its page says.** Every word on a share card comes from the page's own data —
  title, dek, category, citation count (`src/og/pages.js`). Nothing is typed onto a card, so a card cannot
  claim "all citations checked" for an article that is not `full`.
- **Text is drawn from the site's font files, not system fonts** (`src/og/card.js`). librsvg resolves
  named fonts against whatever the build machine has installed, and Cloudflare builds the site.
- **Whole or not at all.** A title that does not fit three lines fails the build; a subtitle that does not
  fit is left off. A card never ends a claim with an ellipsis.
- **Built, never committed.** Cards, including `/og-default.png`, are endpoints written into `dist/`, so a
  build leaves the working tree clean. Drafts and scheduled pages get no card in a build, because the
  lists come from the same functions the pages use.

> *Learned:* until v2.20.0 every page shared the same image, so a link to any article looked
> like a link to the homepage. And the old generator rewrote a committed `og-default.png` on every build,
> which then had to be remembered and left out of every commit.

## 27. Components are written as React and run on Preact

- **Write components exactly as React** — `import { useState } from 'react'`, `onChange`, the usual hooks.
  `@astrojs/preact` with `compat: true` resolves `react` to `preact/compat` at build time, and `vitest.config.js`
  does the same for tests, so tests render with what visitors actually run.
- **Do not add React back as a dependency**, and do not import `react-dom` anywhere — there is no React in the
  build. The swap cut a calculator page's JavaScript from about 250 KB to about 55 KB.
- **Preact is pinned to 10.x.** `@astrojs/preact` 6 supports Preact 10 only; Preact 11 waits for the
  integration.
- **A React API that `preact/compat` lacks fails at runtime, not at build.** Before using an unusual one, check
  it exists in `preact/compat`, then click through the calculator in `npm run dev`.

> *Learned (v2.22.0):* the swap was verified by recording all 20 calculators' visible results under React —
> defaults, typed values, cleared fields, toggles and selects, 140 states — then replaying the same script under
> Preact. All 140 matched. A build and the unit tests alone could not have shown that, because neither types
> into a form.
