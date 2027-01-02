# The Stat Method

**Free, open-source fitness calculators that show their methodology**, paired with health
and training writing that cites its sources.

> **The operating principle: the math is free forever.**
> Calculations run entirely in your browser and cost nothing per user, so they will never
> be paywalled, gated behind a signup, or used as a lead magnet for coaching.

**20 calculators · 35 sourced articles · 1,799 unit tests · no framework JavaScript on content pages**

[Tools](#the-tools) · [Methodology](#methodology) · [Architecture](#architecture-one-engine-many-uis) · [Contributing](#contributing)

---

## Why this exists

Most macro calculators hand you three numbers and no reasoning. Ask where the protein
figure came from and you get a shrug, or a checkout page.

The Stat Method is the opposite trade: every tool names its equations, every article cites
its sources, and the math is open source with unit tests. You can read exactly what a
calculator does before deciding whether to trust what it says.

Every calculator except the Baseline has a cornerstone article explaining the topic in depth (the
Baseline draws on all of them), and every article cites primary sources. Every tool page carries a plain-language glossary of its jargon, brief usage steps above
the calculator, and a "reading your results" section below it explaining what the numbers
mean and what to do next.

Where the evidence is uncertain, the tools say so. Several of them display error bars,
formula disagreement, and caveats that actively reduce confidence in their own output —
the body-fat tool shows three methods disagreeing by seven points, and the calories-burned
tool tells you its own figures are inflated by resting expenditure. That is the point.

---

## The tools

### The Stat Method Baseline — the flagship

One short form — sex, age, weight, height and activity — and every result those inputs can
produce: energy needs, body composition, daily calorie and protein targets, and a timeline to a
target weight. Body fat, a waist measurement, a goal and a target weight each unlock more.

![The Stat Method Baseline](docs/previews/baseline.webp)

**One calculation engine, many interfaces.** The Baseline does no arithmetic of its own. Each
section calls the same engine function its standalone calculator uses, and a test asserts —
across hundreds of combinations of inputs — that every section equals its standalone result.
It cannot disagree with the individual calculators, because it *is* them.

**Strict refusal.** If any calculator the Baseline draws on would decline someone's situation,
the whole Baseline declines, with the same wording. A person refused a weight-loss plan cannot
read a weight-loss calorie target in a neighbouring section. The individual calculators remain
for narrower questions.

### Energy & body composition

#### Deficit & goal-date planner

Most calculators use the static "3,500 kcal = 1 lb" rule, which assumes
expenditure never changes and therefore predicts indefinite linear weight loss. Real
weight loss **flattens**, because a lighter body costs less to run and adaptive
thermogenesis lowers expenditure further.

This tool models that: expenditure is recomputed daily against current bodyweight, weight
change is partitioned between fat and lean tissue via the Forbes relationship, and the
projection is drawn against the static rule so the error is visible.

![Deficit and goal-date planner](docs/previews/deficit-planner.webp)

*Solving "90 kg → 80 kg in 24 weeks" returns 2,092 kcal/day and lands on 80.00 kg. The
static rule predicts 73.86 kg over the same period — an overestimate of 6.1 kg.*

It also reports **maintenance calories at goal weight**, the number that determines whether
the weight stays off, and which almost no free tool surfaces.

#### TDEE & BMR calculator

Five published BMR equations run simultaneously so the disagreement between them is visible
rather than hidden behind a single confident number.

![TDEE and BMR calculator](docs/previews/tdee-calculator.webp)

#### Body fat estimator

Three methods side by side, each with its **published error range**.

![Body fat estimator](docs/previews/body-fat.webp)

#### Macro calculator

Protein scaled off lean mass when body fat is known, fat floored for hormonal health, and a
split editor accepting percentages *or* grams with live over-budget warnings.

![Macro calculator](docs/previews/macro-calculator.webp)

#### Lean mass & FFMI · Healthy weight range

FFMI is BMI with the fat removed. The healthy-weight tool runs four classical formulas
alongside waist-to-height ratio, which predicts cardiometabolic risk better than BMI.

<img src="docs/previews/ffmi.webp" width="49%"> <img src="docs/previews/healthy-weight.webp" width="49%">

---

### Strength

#### DOTS, IPF GL & Wilks score

Modern powerlifting scoring. **DOTS is the default and Wilks is tagged as legacy** — the
inverse of most incumbent calculators, which still present Wilks as the standard.

![Powerlifting score](docs/previews/powerlifting-score.webp)

Coefficients are taken from the official IPF 2020 publication and the DOTS specification,
not from memory. DOTS and Wilks agree within ~3 points at 82.5 kg and diverge at extreme
bodyweights, which is the documented behaviour.

#### One-rep max estimator · RPE, RIR & %1RM converter

Five formulas with a full percentage table, plus an RPE converter for prescribing working
loads by reps in reserve — genuinely underserved by free tools.

<img src="docs/previews/one-rep-max.webp" width="49%"> <img src="docs/previews/rpe-converter.webp" width="49%">

#### Progressive overload calculator

Enter what you actually did — load, reps per set, reps in reserve, technique, pain — and it
returns one decision: add weight, add reps, hold, or back off. **Pain or a technique breakdown can
never produce a heavier load**, and severe pain refuses to calculate at all. The weight step is the
smallest your equipment allows inside a band for the exercise type, so a 15 → 20 lb dumbbell jump
(+33%) on a lateral raise becomes "keep adding reps". Every rule it applied is shown, and rules
that are practical conventions rather than research findings are labelled as such.

![Progressive overload calculator](docs/previews/progressive-overload.webp)

#### Strength standards · Plate loader

Bodyweight-relative strength levels for the squat, bench press and deadlift, by sex, from one
published model, and a visual plate loader that reports the closest achievable load when a target
cannot be made exactly.

<img src="docs/previews/strength-standards.webp" width="49%"> <img src="docs/previews/plate-loader.webp" width="49%">

---

### Nutrition in practice

#### Hand-portion translator

Converts gram targets into palms, cupped hands and thumbs, so tracking works without a
scale. Includes a meal splitter with optional peri-workout weighting.

![Hand portion translator](docs/previews/hand-portions.webp)

#### Protein target

A daily range from lean body mass, adjusted for deficit depth, training age and older
adults — and it tells you plainly that the "30 g per meal" absorption limit is a myth.

![Protein target](docs/previews/protein-target.webp)

---

### Cardio & recovery

#### Heart rate zones · Calories burned

Karvonen reserve zones built on **Tanaka** rather than "220 − age", and METs-based energy
estimates from the Compendium of Physical Activities.

<img src="docs/previews/heart-rate-zones.webp" width="49%"> <img src="docs/previews/calories-burned.webp" width="49%">

#### Running pace · Sleep cycles

Splits and Riegel race predictions flagged by how far the extrapolation stretches, plus
cycle-aligned bedtimes with an honest note on what cycle timing can and cannot do.

<img src="docs/previews/running-pace.webp" width="49%"> <img src="docs/previews/sleep-calculator.webp" width="49%">

#### Caffeine half-life

How much of the day's caffeine is still on board at bedtime. Half-life varies about threefold
between healthy adults — roughly 3 to 7 hours — so it returns a **range**, not one number, and
smoking, oral contraceptives and pregnancy shift that range. There is no established amount of
residual caffeine at which sleep stops being affected, and the tool says so.

![Caffeine half-life](docs/previews/caffeine-half-life.webp)

---

## Architecture: one engine, many UIs

```
src/
├── engine/                    ← all math. No UI framework, no DOM. Import from anywhere.
│   ├── energy.js              BMR (5 equations), TDEE, calorie targets
│   ├── body.js                lean mass, BMI, FFMI, waist:height, 3 body-fat methods,
│   │                          ideal-weight formulas
│   ├── macros.js              default split, % ↔ g resolution, budget detection
│   ├── strength.js            1RM (5 formulas), RPE/RIR chart, plate loading
│   ├── scoring.js             DOTS, IPF GL Points, Wilks
│   ├── standards.js           bodyweight-relative strength levels
│   ├── cardio.js              max HR, Karvonen zones, METs, VO₂ max
│   ├── planner.js             dynamic weight-change simulation
│   ├── portions.js            hand portions, meal splitting, protein targets
│   ├── pace.js                running pace, splits, Riegel prediction
│   ├── sleep.js               sleep cycle timing
│   ├── units.js               imperial ↔ metric
│   └── __tests__/             unit tests
├── components/                UI islands (React syntax, run on Preact) — state and markup only, zero math
├── content/articles/          Markdown/MDX, schema-validated at build time
├── data/tools.js              tool registry (drives index, homepage, cross-links, previews)
├── data/tool-guides.js        per-tool glossary, usage steps and results interpretation
├── layouts/
├── pages/
├── styles/global.css
└── scripts/capture-previews.mjs   regenerates docs/previews from the registry
```

**Rule: no calculation logic in components.** If you are writing arithmetic in a `.jsx`
file, it belongs in `src/engine/` with a test. This keeps the UI layer disposable — swap
the framework and the engine ports unchanged.

| Layer | Choice | Why |
|---|---|---|
| Framework | **Astro 7** | Zero JS by default; static HTML for articles, hydrates only calculators |
| Interactivity | **Preact islands, written as React** | `preact/compat`; mounted with `client:load` / `client:visible` |
| Content | **Content collections + MDX** | Build-time schema validation; calculators embeddable mid-article |
| Math | **`src/engine/`** | Framework-agnostic, unit-tested |
| Tests | **Vitest** | Engine, components, data and content |
| Hosting | **Cloudflare Workers** | Static assets, custom domain |

Requires **Node 22.23.4 or later** (the floor set by the Astro version in `package-lock.json`; CI tests the latest 22 and 24).

Content pages load **no framework JavaScript** — only a few small inline scripts for the theme,
search and contents list (about 8 KB uncompressed; the Library and Articles filters add about 3 KB each on their pages). Only pages containing a calculator load
more, about 51–56 KB (22–24 KB compressed) since v2.22.0 moved the islands from React to Preact.

---

## Getting started

```bash
npm install
npm run dev          # http://localhost:4321
npm test             # unit tests
npm run build        # static output to ./dist
```

### Regenerating the previews in this README

The screenshots above are generated from the tool registry, so adding a tool with
`live: true` in `src/data/tools.js` picks it up automatically:

```bash
npm install                       # once — pulls in playwright
npx playwright install chromium   # once — downloads the browser (~120 MB)
npm run docs                      # build + capture every tool preview
```

The browser is only needed for screenshots; `npm run build` and `npm test` do not require
it. Previews are written as WebP via `sharp` (bundled with Astro), and the output directory
is cleared each run so stale images cannot accumulate. Each file is named by the tool's slug
(`docs/previews/tdee-calculator.webp`), so adding a tool never renames the others.

Each capture is verified to produce a real result and to throw no console errors, so a
broken tool fails the run rather than silently shipping a blank screenshot.

---

## Methodology

Every formula names its source in a docstring. A condensed list:

**Basal metabolic rate** — Mifflin-St Jeor (1990, default), revised Harris-Benedict
(Roza & Shizgal 1984), Katch-McArdle (lean-mass based, default when body fat is supplied),
Cunningham (1980), Owen (1986–87).

**Body composition** — U.S. Navy circumference (Hodgdon & Beckett 1984, ±3.5%),
Deurenberg (1991, SEE 4.1%), Jackson-Pollock 3-site skinfold (1978) with Siri conversion
(±3.5%), FFMI normalised (Kouri et al. 1995, using the paper's 6.3 coefficient), waist-to-height (Ashwell & Gibson 2016).

**Ideal weight** — Devine (1974), Robinson (1983), Miller (1983), Hamwi (1964). All were
derived in clinical practice rather than for aesthetics — Devine for drug dosing, Hamwi for
dietary planning in diabetes — and none accounts for muscularity.

**Strength** — Epley, Brzycki, Lombardi, Wathan, O'Conner; RPE/RIR chart after Helms et al.
and Zourdos et al. (2016).

**Powerlifting scoring** — DOTS (Konertz 2019), IPF GL Points (IPF official coefficients,
effective 1 May 2020), Wilks (1994, legacy).

**Cardio** — max HR via Tanaka (2001, preferred), Fox and Gulati for comparison; Karvonen
heart-rate reserve (1957); METs from Ainsworth et al. (2011); Riegel (1981) race prediction.

**Weight change** — simplified dynamic model after Hall KD et al. (*Lancet* 2011), Forbes
(1987) partitioning, adaptive thermogenesis after Trexler et al. (2014). Note the 15% cap is a conservative
modelling choice, not a figure taken from that paper — see `docs/citation-verification-log.md`.

### What these numbers are not

Every equation here was fitted to a population, not to an individual. Two people matching
on age, sex, height and weight can differ by several hundred calories a day in real
expenditure, largely through unconscious activity.

Treat any output as a starting estimate, run it for two to three weeks, track a weekly
average bodyweight, and adjust from what actually happened. That feedback loop beats any
formula.

**These tools do not diagnose, treat, or replace clinical advice.**

---

## Testing

```bash
npm test
```

The tests cover every formula, the publishing rule, and the placement of the save-results buttons. Several assert the *honesty properties* of the models rather
than just their arithmetic:

- the dynamic planner predicts **less** weight loss than the static 3,500-kcal rule
- its projection **decelerates** — the final four weeks lose less than the first four
- Forbes partitioning removes proportionally more lean mass from leaner people
- DOTS and Wilks **diverge more at extreme bodyweights** than at mid bodyweights
- unit toggles round-trip without drift

A test caught a real calibration error during development: the Riegel confidence threshold
was flagging a 10K → half-marathon prediction as unreliable when it is a standard,
trustworthy extrapolation. The engine was fixed rather than the test.

### External links (weekly)

```bash
npm run build && npm run links
```

Checks every external link on the built site — article references, Library sources, the Resources
page — and sorts each into **OK**, **broken** (the page is gone, 404/410, or the domain no longer
exists after a second try) or **couldn't check** (the site refused or ignored an automated request,
which publishers often do; never counted as broken). DOIs are checked at doi.org, not at the
publisher. It runs every Monday on GitHub (`.github/workflows/links.yml`, also a **Run workflow**
button), apart from CI and deploys, so it can never block a release. The run fails, and GitHub emails
you, only when a link is broken; the report is on the run's **Summary** page. If the runner cannot
reach the internet at all it says so and checks nothing, rather than calling every link broken.

---

## Writing articles

See [`docs/ARTICLE-WORKFLOW.md`](docs/ARTICLE-WORKFLOW.md) before drafting or editing an article.

## Changelog

Every release is tagged. Newest first.

### v2.92.2 — BMR article: wording on where the equations came from (before it publishes 2027-01-03)

- **Two sentences corrected.** The first takeaway and the introduction said each equation was fitted to a different group
  of people. Cunningham reanalysed 223 of Harris and Benedict's own subjects, as the article itself explains further down,
  so both now say the equations use different data or different inputs. No figures changed.
- **Carousel log.** Planned dates moved: two January Wednesdays go to a test of single-chart posts.

### v2.92.1 — Subway page: note on bowls and salads (built 2026-12-24)

- **Subway note reworded.** Subway's guide says salads leave out dressing, and protein bowls leave out dressing and
  cheese. Its own ingredient table doesn't support that for many of them: double grilled chicken plus vegetables is about
  210 kcal, the Grilled Chicken bowl is listed at 620, and the gap matches double cheese plus double mayonnaise. The page
  now gives Subway's statement and says a plain one is probably lower. This is our inference from the ingredient table.
- **No figures changed.** All 90 items were compared again with the October 2026 PDF: 0 differences.

### v2.92.0 — About: who builds the site; logo files; carousel log (built 2026-12-23)

- **About page:** new "Who builds The Stat Method" section, right after the mission, in the first person and without a
  name, with a three-step "How I check a claim". The mission is shortened so sources, limits and corrections are
  described once. Approved by the maintainer 12/21 and 12/23.
- **Logo files:** the kit's SVGs (horizontal, stacked and mark; color, reversed, black and white) are in
  `public/brand/`; About links the color and reversed versions with the usage rules.
- **Editorial policy:** now says plainly that every article is drafted with AI assistance, then edited and fact-checked
  by a person, and that none has been professionally reviewed yet.
- **Carousel log:** `docs/CAROUSEL-LOG.md` and `npm run carousels`, which runs at the end of `qa:release` and reminds
  (never fails) when a fast-food chain has no carousel or its data is newer than its carousel.
- **`docs/ARTICLE-WORKFLOW.md`:** worked examples use two or three profiles; closing links are the article's own
  calculator, one related calculator and one Library page.

### v2.91.0 — Article: Keeping muscle in a calorie deficit (scheduled 2027-02-07)

- **New article:** `keeping-muscle-in-a-calorie-deficit`, scheduled for Sunday 2027-02-07. How much of lost weight is
  lean tissue, lifting in a deficit (Sardeli 2018; the 2026 T-REx trial, described as one study with no medication
  advice), protein above the RDA (Hudson 2020; Longland 2016), the newest dose estimate (Refalo 2025, break-even about
  2.5 g/kg lean mass, inside the Protein Target's 2.3–3.1 range), and training volume while dieting (Roth 2022).
  Industry ties disclosed for four of six papers. Links the Protein Target. Draft approved 12/18.
- **Citation review:** `docs/citation-reviews/keeping-muscle-in-a-calorie-deficit.md`.

### v2.90.0 — Article: Fiber, how much you need (scheduled 2027-01-31)

- **New article:** `fiber-how-much-you-need`, scheduled for Sunday 2027-01-31. The DRI target (14 g per 1,000 kcal),
  the 2019 Lancet review (Reynolds), oat beta-glucan and LDL (Ho 2016), fiber and constipation (Yang 2012), the
  December 2026 review finding no consistent GLP-1 rise from fermentable fiber (Tong 2026), and a food table built
  from the site's own USDA data. Draft approved 12/17.
- **Citation review:** `docs/citation-reviews/fiber-how-much-you-need.md`.

### v2.89.0 — Article: Rest between sets (scheduled 2027-01-24)

- **New article:** `rest-between-sets`, scheduled for Sunday 2027-01-24. Where the 30-to-90-second rule came from,
  hypertrophy by rest length (Grgic 2017; Singer 2024 Bayesian meta-analysis of nine studies), strength by rest length
  (Grgic 2018), volume as the likely mechanism, and the limits of a small evidence base. Links the Progressive Overload
  calculator and the training volume article. Draft approved 12/17.
- **Citation review:** `docs/citation-reviews/rest-between-sets.md` (3 references read in full; the 2016 trial is
  reported through the reviews because its PDF was unavailable).

### v2.88.0 — Article: How many steps a day? (scheduled 2027-01-17)

- **New article:** `how-many-steps-a-day`, scheduled for Sunday 2027-01-17. Where 10,000 came from, the 15-cohort
  meta-analysis (Paluch 2022), the US NHANES cohort (Saint-Maurice 2020), the 2025 dose-response review across eight
  outcomes (Ding 2025), step norms and cadence (Tudor-Locke 2011), and what observational data can't show. Health
  framing only; links to the NEAT article and the TDEE calculator's activity setting. Draft approved 12/17.
- **Citation review:** `docs/citation-reviews/how-many-steps-a-day.md` (4 references, all read in full).

### v2.87.1 — Protein per meal: advisory-board disclosure

- Adds that the 2018 review's lead author sits on the scientific advisory board of the supplement company that
  funded the 2013 meta-analysis (the review's own Competing interests statement). Maintainer request, 12/17.

### v2.87.0 — Article: Protein per meal (scheduled 2027-01-10)

- **New article:** `protein-per-meal-and-timing`, scheduled for Sunday 2027-01-10. Where the 20-gram rule came
  from (Moore 2009, 4 hours), how splitting 80 g changed synthesis (Areta 2013), the 12-hour 100 g study
  (Trommelen 2023), timing once total protein is accounted for (Schoenfeld 2013 meta-analysis, 2017 trial),
  and a per-meal split (Schoenfeld & Aragon 2018). Funding and employment ties disclosed in the text.
- **Citation review:** `docs/citation-reviews/protein-per-meal-and-timing.md` (6 references, all read in full).

### v2.86.0 — Article: Five BMR equations, five answers (scheduled 2027-01-03)

- **New article:** `bmr-equations-which-one-fits-you`, scheduled for Sunday 2027-01-03. One worked example
  through all five equations, who each was built from, how often each lands within 10% (Frankenfield 2003
  and 2005), and the athlete validation behind the Cunningham default (ten Haaf & Weijs 2014). Every number
  matches the calculator's engine.
- **Citation review:** `docs/citation-reviews/bmr-equations-which-one-fits-you.md` (10 references, 9 read
  in full; the McArdle textbook edition is still to confirm).

### v2.85.0 — Cunningham is the lean-mass BMR default, in every calculator (12/16)

- **Changed:** with body fat entered, the recommended BMR is now Cunningham (1980) instead of Katch-McArdle.
  Cunningham is the lean-mass equation with a published test against measured resting energy: within 10% for
  85% of men and 78% of women among 90 recreational athletes (ten Haaf & Weijs, PLoS One 2014). Katch-McArdle
  comes from a textbook, with no validation study of its own; it is still shown, as the low end. Without body
  fat nothing changes: Mifflin-St Jeor. Maintainer decision, 12/16.
- **One rule, one place:** `preferredBmrKey` / `preferredBmr` in `src/engine/energy.js`. The TDEE calculator,
  Macro calculator (Auto), Baseline, Hand Portions (via the macro engine) and the Deficit Planner's model all
  call it; the planner had its own copy of the old rule.
- **Effect:** for the same person with body fat entered, maintenance rises by 130 + 0.4 × lean kg times the
  activity factor (about 240 kcal/day at 68 kg lean, sedentary). Checked in the browser: TDEE, Macro, Baseline
  and Deficit Planner all show 1,996 kcal BMR / 3,054 kcal maintenance for 30 y, 80 kg, 180 cm, 15% fat.
- **Text updated:** TDEE note and references, Macro hint and references, the TDEE guide ("Which formula to
  trust", which wrongly said Cunningham was derived in athletes; it was derived from Harris and Benedict's
  non-athletes and validated in athletes later), and the Methodology table.
- Tests: `bmr-default.test.js` pins the rule and checks every calculator starts from the same number.

### v2.84.0 — Search titles and descriptions from the Search Console export (12/16)

- **Food pages:** every word of the food's name is now capitalised ("Sweet potato Nutrition Facts" read in
  lower case). Sweet potatoes lead with calories, because "calories in sweet potato" was its main search.
  Each food's search description now gives the answer: the first form's USDA serving with its calories,
  protein, carbs and fat, then what else the page has (`foodMetaDescription` in `src/data/foods-meta.js`).
- **Exercise pages:** the title no longer spends a third of its length on "— Library — The Stat Method".
  It leads with the exercise, adds the other name people search for where the export showed one (seated and
  lying hamstring curl), and says what the page holds (`src/data/exercises-meta.js`).
- **Tools:** FFMI ("for men and women", percentile chart), Strength Standards (now "Strength Level
  Calculator", the term people search) and DOTS (names DOTS, IPF GL Points and "good score" in the snippet).
  Heart Rate Zones was left alone: the page has no "Zone 2" band by design (see the Zone 2 article), so a
  title promising one would mislead.
- **Brand suffix (PENDING 90):** kept as it is. BaseLayout adds " — The Stat Method" only when the whole
  title stays within 60 characters, so search titles lead with what people type and the brand never pushes
  them past what Google shows.
- Tests: food titles and descriptions (every food), exercise titles (every exercise).

### v2.83.0 — Security scan (12/12)

- **Scan covered:** dependencies, secrets in the source and the built site, scheduled content leaking into the
  build, security headers and CSP, every third-party host the pages reference, risky client-side patterns
  (innerHTML, `set:html`, URL parameters, messages between frames) and the GitHub workflows.
  Report: `docs/security-scan-2026-12-12.md`.
- **Fixed:** three moderate advisories in css-what (build-time only, via svgo and the Preact prerender plugin).
  Pinned with an npm override instead of `npm audit fix --force`, which would have downgraded astro to 5.
  The built site is byte-identical, and `npm audit` reports 0. See CONVENTIONS §9 for when to remove it.
- **Added:** `Cross-Origin-Opener-Policy: same-origin` site-wide.
- Nothing else found. The live site's headers can't be checked from the build machine: run Mozilla
  Observatory (PENDING 87d).

### v2.82.0 — UI consistency pass (audit of 12/11)

Full audit and results: `docs/ui-audit-2026-12-11.md`. Approved by the maintainer: everything visible.
- **Library indexes:** Exercises, Vitamins, Minerals and Other nutrients now use the same article wrapper,
  heading, intro and reading column as Foods and Fast food (they were in browser-default type).
- **Headings that had no style:** References (now a real heading styled like the articles' label on all 56
  Library pages), the FFMI and Powerlifting chart sections, "Build your order", category intros, the Report
  page and the Tools page's "Start here" heading.
- **Filters and shapes:** category pages use the same square segmented filter as /articles/, with counts; the
  last two rounded pills are square.
- **Orange and arrows:** homepage card links are ink at rest and orange on hover; → means internal, ↗ means it
  leaves the site or opens a new tab.
- **Naming:** "Tools" replaces "Toolkit" in tool breadcrumbs and the Tools page eyebrow; that page's title no
  longer breaks after "built".
- **Typography:** no text below 10px (mono labels on a 10/11px scale); every heading weight 600, the wordmark
  stays 700.
- **Homepage:** the decorative kicker strip, repeated tagline and card eyebrows are removed.
- axe 0 across 156 combinations; 320px reflow passes; tests pin each change.

### v2.81.1 — Accessibility page: comma decimals stay a known limitation

- The maintainer decided (12/11) not to change number fields to accept commas: the audience is US-based and the
  range check catches most mistyped commas. `/accessibility/` still lists the limitation but no longer says we
  plan to fix it.

### v2.81.0 — Accessibility: statement page, focus ring, dark sticky bar, 320px reflow check

- **New `/accessibility/` page**, linked in the footer's Site column: aims at WCAG 2.2 AA, says how the site is
  built and tested, lists known limitations (comma decimals; the page around an embed), and how to report a
  barrier (support address with "Accessibility" in the subject, or Report a problem; reply within 7 days).
- **Macro calculator custom % fields:** the focus state was a 15% orange glow, barely visible; it is now the same
  solid signal ring as every other input.
- **Bug found by axe while testing:** in dark mode on phones the Macro calculator's sticky result bar was light
  with light text (1.37:1). It used `background:var(--ink)`, the trap already pinned for `.results`, `.cta-card`
  and others, and was missed because it only shows at 760px and below. Pinned to #171717. A sweep of 32 pages
  (all 20 calculators) in both themes at 360 and 1440px now shows 0 axe violations.
- **`qa:smoke` checks reflow at 320px** (WCAG 1.4.10) on eight page types.
- Laws of UX reviewed against the site (12/11): nothing else to change before the freeze.

### v2.80.0 — SECURITY.md

- New `SECURITY.md`: how to report a vulnerability privately (email, or GitHub's private reporting if turned on),
  what to expect from a one-person project (acknowledgement within 7 days, fix noted in the changelog, credit if
  wanted), and what is in and out of scope. The README's Contributing section points to it.
- Added after an outside security review (12/10), checked against the repo: headers and CSP, Dependabot and the
  gitleaks scan were already in place; the remaining gaps (uptime monitoring, GitHub settings check) are
  maintainer tasks in PENDING.

### v2.79.0 — Publish chickpeas, cottage cheese and blueberries

- `src/content/foods/{chickpeas,cottage-cheese,blueberries}.yaml`: `draft: false` after the maintainer checked them
  (12/10). The Library now has 25 foods.

### v2.78.0 — Publish almonds, sweet potato, broccoli; draft chickpeas, cottage cheese, blueberries

- `src/content/foods/{almonds,sweet-potatoes,broccoli}.yaml`: `draft: false` after the maintainer checked them
  (12/9). The Library now has 22 foods.
- **Three foods, `draft: true`:** chickpeas (boiled from dry, 1 cup; canned, drained and rinsed, 1 cup), cottage
  cheese (regular 4% and 2%, 4 oz), blueberries (raw, 1 cup; frozen unsweetened, 1 cup). Copied by script from USDA SR
  Legacy (April 2018), re-checked against the CSV (0 mismatches); all six forms pass the 4/4/9 check.

### v2.77.0 — Three foods as drafts: almonds, sweet potato, broccoli

- **Three foods, `draft: true`:** almonds (raw; dry roasted, no salt; 1 oz servings), sweet potatoes (baked in
  skin; boiled without skin; 1 medium), broccoli (raw, 1 cup chopped; boiled, ½ cup chopped). Values copied by
  script from USDA SR Legacy (April 2018) and checked a second time against the CSV. Almonds carry USDA's own
  energy factors (`factors`: 579 and 598 kcal vs 620 and 641 from 4/4/9), like peanut butter; sweet potato and
  broccoli pass the 4/4/9 check. Visible only in `npm run dev` until the maintainer approves them.

### v2.76.0 — Follow links switched on

- `SOCIAL_LINKS_SHOWN` is now `true` (maintainer, 12/9, to test the icons before launch): the footer Follow row
  appears on every page, the About page shows its Follow box, and the Privacy page carries the social-accounts
  paragraph and the extra clause about counted clicks. Set it back to `false` to hide all three.

### v2.75.0 — Count clicks on the article's top calculator link

- Found in the Umami check on 12/9: `article-to-calculator` fired for the end-of-article button but not the top
  link. Since the summary box replaced the compact bar, the top link ("Try the <Tool> →" in `ArticleBrief.astro`) had
  no tracking attributes. It now carries `article-to-calculator`, the tool slug and `spot="top"`; the unused
  compact `ToolCta` variant still has the same attributes. Links inside the article text are not counted.

### v2.74.0 — Publish tuna, peanut butter and avocado

- `src/content/foods/{tuna,peanut-butter,avocados}.yaml`: `draft: false` after the maintainer checked them (12/9).
  The Library now has 19 foods; Nuts, seeds and nut butters is a new group.

### v2.73.0 — Social accounts: config, structured data, Follow links (hidden until launch)

- `SOCIAL` in `src/site.config.js` now holds the six brand accounts (Instagram, YouTube, TikTok,
  Pinterest, Threads, X); `socialLinks()` builds the addresses in display order. Reddit is left out on
  purpose (personal-style username, not the brand).
- Live now, invisible: the homepage Organization `sameAs` lists all six accounts, and `twitter:creator`
  is `@thestatmethod`.
- Built but off: a "Follow" row in the footer (under the mission line) of six square platform-mark tiles
  (40px, 44px on touch; dark grey, signal orange on hover; marks copied from Simple Icons, CC0, into
  `src/data/social-icons.js`; each link labelled "The Stat Method on <platform>"), and a Follow box of text
  links on About. All carry `rel="me noopener"` and a `social-click` event with only the platform name,
  plus a Privacy paragraph and a clause in the button-clicks sentence. One switch, `SOCIAL_LINKS_SHOWN`,
  controls all three; set it to `true` in the 12/31 launch release.
- Tests pin the addresses, the one-switch gating, the event attributes and `sameAs`.

### v2.72.0 — Homepage: five tools, orange hover, "References you can check."

- The homepage tools list shows a chosen five instead of the first ten in data order: Baseline, Macro,
  TDEE, One-Rep Max, Heart Rate Zones (one per main use; revisit after the 12/17 Search Console read).
  "View all 20 tools" still links to the full list.
- Tool rows now take the same orange hover cue as the homepage article rows: name underlined in
  `--signal`, arrow turns orange (the grey tint and nudge stay).
- Library section heading: "Reference you can check." → "References you can check."
- No orange words added to section headings: `--signal` stays on the hero's "measuring." only.

### v2.71.0 — Resources: Nourish; new "On this page" index

- **Nourish** added under Testing & clinical services: registered dietitians by video, billed to
  insurance. Caveat states that its outcome figures are its own with no method, that it now also offers
  labs and GLP-1 prescriptions, and that "$0" depends on your plan. Group blurb now reads "a measurement
  or a professional".
- **"On this page" index** (Resources and Tools) redesigned as a two-column grid: number, section name,
  count, a one-line description and an arrow, with a link to the other hub page underneath. Keeps the
  "On this page" heading and sentence-case names; no decorative labels (in line with v2.65.3). One column
  on phones, where the count shows as a number only. New `summary` field on each Resources group.
  Article sidebar contents unchanged. axe: 0 violations on both pages, light and dark, 360 and 1440 px.

### v2.70.0 — Three foods as drafts: tuna, peanut butter, avocado

- **Three foods, `draft: true`:** tuna (light, canned in water or oil, drained), peanut butter (smooth and
  chunky, salted) and avocado (raw, all kinds and California). Every value copied by script from USDA
  FoodData Central, SR Legacy (April 2018), shown to three significant figures as on the FDC site; all
  values re-checked against the CSV by a second script. Servings are USDA portions for each entry.
- **New food group** "Nuts, seeds and nut butters" (`nuts`), for peanut butter now and almonds later.
  Peanuts are botanically legumes (USDA files them there), but readers look for peanut butter with nuts.
- **USDA's own energy factors** (new optional `factors` on a food form): peanut butter is 598 kcal per
  100 g from peanut factors, where 4/4/9 gives 641, beyond the test's 25 kcal allowance. Avocado
  (160 vs 174) uses its factors too. The foods test checks such forms against the factors, within 3 kcal.

### v2.69.0 — Publish: HIIT versus steady cardio

- *HIIT versus steady cardio: what each does better* reviewed and approved by the maintainer
  (2026-12-09). `draft: true` removed; it goes live with the Sunday 2026-12-20 10:00 UTC rebuild.
  Review record signed. README headline: 29 articles.

### v2.68.1 — HIIT draft: Milanović comparison corrected

- Checked against the Milanović, Steele and Jung PDFs. The VO2 max sentence mixed two comparisons
  (gains against non-exercising controls versus the head-to-head 1.2 mL/kg/min); rewritten. Jung's
  participants are "low-active" with behaviour-change coaching. Review record updated. Still `draft: true`.

### v2.68.0 — Publish: Alcohol and training

- *Alcohol and training: muscle, recovery and calories* reviewed and approved by the maintainer
  (2026-12-08). `draft: true` removed; it goes live with the Sunday 2026-12-27 10:00 UTC rebuild.
  Review record signed. README headline: 28 articles.

### v2.67.1 — Alcohol article: second check against the PDFs

- All six sources reread from PDFs the maintainer supplied. Four sentences corrected where the draft
  said more than the papers: the review's hormone and protein-synthesis findings (only one study
  measured synthesis; testosterone results varied), the Finnish study's "time in recovery" measure
  (now named and in percentage points), the appetite review's "no study" claim (one study did find
  less eating; the authors call no-compensation consistent) and its dose ceiling. Review record updated.
  Still `draft: true`.

### v2.67.0 — Alcohol and training article (draft)

- **New article, `draft: true`:** *Alcohol and training: muscle, recovery and calories*, dated Sunday
  2026-12-27 (Nutrition, related tool Macro Calculator). Six references, all open access or a government
  page and all read: Parr 2014, Lakićević 2019, Pietilä 2018 (two authors work for the company that
  made the recorder, stated in the article), Kwok 2019, the NIAAA standard-drink page, and the
  2025–2030 Dietary Guidelines (one neutral sentence: "consume less alcohol", no daily number). The
  paper's "12 standard drinks" is converted to US drinks in the text and labelled as our arithmetic.
  Review record in `docs/citation-reviews/alcohol-and-training-muscle-recovery-and-calories.md`.

### v2.66.1 — New logo: the three-bar S

From brand guide v4 and its logo kit (2026-12-08), before the 12/13 design freeze.
- **Header and footer:** the old three-colour bar glyph in a box is replaced by the three-bar S, inline
  SVG at 24px (the mark's own grid, so every bar is a whole pixel). The S follows the theme
  (`currentColor`); the middle bar is `--signal`, so in dark mode it is the brighter `#FF6B33`.
- **Icons:** `favicon.svg` (was an orange "E"), `favicon.ico`, `apple-touch-icon.png`, plus
  `icon-192.png`, `icon-512.png` and `icon-maskable-512.png` from the kit. The kit's 16px favicon put
  the hooks on half pixels (3.5 units); here they are 4, so the smallest size stays sharp.
- **Web manifest:** the name is "The Stat Method" (was "STATMETHOD"), short name "Stat Method", the
  kit's PNG icons, graphite background.
- **Share cards:** every per-page card draws the S in place of the old bars; the site-wide card is now
  the kit's designed `og-image.png` (kept at `src/og/site-card.png`).
- **Home title:** "The Stat Method — Health, Fitness & Nutrition Tools", matching the descriptor.
- `scripts/make-favicons.mjs` and `npm run favicons` are removed: the icons now come from the brand kit,
  and the script would have overwritten the kit's touch icon.
- 5 new tests; 1,626 in total.

### v2.66.0 — HIIT versus steady cardio article (draft)

- **New article, `draft: true`:** *HIIT versus steady cardio: what each does better*, dated Sunday
  2026-12-20 (Exercise, related tool Heart Rate Zones). Seven references: six read in full (three
  from PDFs the maintainer supplied, two open access, Milanović 2015 as already checked for the VO2 max
  article), Rognmo 2012 from its abstract only. The retracted 2019 BJSM review is named as retracted,
  not used. Review record in `docs/citation-reviews/hiit-versus-steady-cardio-what-each-does-better.md`.
- 1,621 tests.

### v2.65.3 — Fewer labels

From the same ChatGPT audit, approved 2026-12-07; colours, type and layout are unchanged.
- **Tools:** no "LIVE" pill on the 20 calculators (every one had it, so it said nothing), no row numbers,
  no "01 / ENERGY" numbers over the category headings; "07 / IN DEVELOPMENT" is now "In development".
  The "On this page" jump list keeps its numbers.
- **Every calculator:** "01 / RUN THE INSTRUMENT · MEASURE · UNDERSTAND · IMPROVE" is now one plain
  "Calculator" label. The tagline stays on the home page. "All field notes" under Read next is "All articles".
- **Home:** section labels "Calculators", "Reference library" and "Latest articles" (were "The instruments",
  "The library" and "Field notes"); no numbers on the four trust points or the calculator rows.
- **Resources:** entries and groups are no longer numbered; group labels keep the resource count.
- Unused `.pill-live` and numbering styles removed. Checked at 360px and 1440px, light and dark: no
  sideways scrolling, axe 0 problems.
- 4 new tests; 1,621 in total.

### v2.65.2 — Fixes from the December outside audits

From a ChatGPT codebase audit and a Gemini site audit (2026-12-07), checked against the code; only the
findings that held up are here.
- **The example-values note no longer disappears.** It used to hide after the first change, so a result
  built from one of the visitor's figures and four examples looked like theirs. After the first change it
  now says that any field not yet changed still holds an example value (and is announced politely).
- **Site search tells screen readers which result is highlighted.** The box is a combobox; the arrow
  keys move `aria-activedescendant`, a live region reads the number of results, and focus stays in the
  box. A new browser check, `npm run qa:search` (part of `qa:release`), presses the keys and reads the
  attributes, and also checks the example note.
- **Site search covers foods and fast-food chains** (each food page, each chain page and both listing
  pages; not single menu items, which would swamp the results).
- **Node floor is now 22.23.4** in `package.json` and the README, the version the locked Astro needs.
  A test compares the two.
- **Segmented controls** (Units, Sex, Goal…) are named by their visible label (`aria-labelledby`).
- **Structured data escapes `<`**, so no content string can close its `<script>` element early.
- **Removed a UI QA check that could never fail** (`… || true`).
- **Plainer tool cards:** DOTS/IPF GL/Wilks, Calories Burned and the RPE converter now say what they are
  for. The planned Micronutrient & DRI Reference says each nutrient's targets are already on its Library
  page, with a link.
- **Search descriptions trimmed to 160 characters** on the 11 pages that ran over (8 nutrients; Baseline,
  FFMI and Strength Standards get their own search description, the on-page intro is unchanged).
- **README calculator screenshots regenerated** (the TDEE one still showed the old "Moderate × 1.55").
- 7 new tests; 1,617 in total.

### v2.65.1 — Publish the NEAT article

- *NEAT: the calories you burn without exercising* loses `draft: true` after the maintainer's review
  (2026-12-07). It is dated Sunday 2026-12-13, so it appears with that day's 10:00 UTC rebuild.
- README headline: 27 articles. 1,610 tests.

### v2.65.0 — NEAT article (draft)

- **New article, `draft: true`:** *NEAT: the calories you burn without exercising*, dated Sunday 2026-12-13
  (Nutrition, related tool TDEE). Seven references, all read in full (five from PDFs the maintainer
  supplied, two open access) and checked; review record in
  `docs/citation-reviews/neat-the-calories-you-burn-without-exercising.md`. Walking as deliberate
  exercise is left to its own backlog article, as agreed.
- **Removed `src/data/seo-priority.js`**, unused since v2.64.4 (still in git history at v2.64.3).
- 1,610 tests.

### v2.64.4 — Less clutter on Home and Tools

From a second outside review (12/6), the points that held up against the code:
- **Tools:** the five-tool "Start here" block, which repeated tools listed in their categories just below, is
  replaced by one Baseline starting point. The hero strip reads "20 calculators · Free, no signup · Inputs stay in
  your browser" instead of "20 LIVE TOOLS · NO SIGNUP · DATA LOCAL", and the hero eyebrow loses "01 /" (it clashed
  with the numbered category sections).
- **Home:** section eyebrows lose their numbers ("01 / THE STARTING POINT" → "THE STARTING POINT", and so on),
  matching Library and Articles since v2.42.0. The tool pages' "01 / Run the instrument, 02 / Reading the result"
  stays: it is a real sequence.
- Checked and left alone: the Articles page has no duplicate visible controls (the second heading is for screen
  readers, the second link list shows only without JavaScript, Clear is hidden until a filter is on).
- `src/data/seo-priority.js` was left unused by this release; v2.65.0 deletes it.
- 1,610 tests.

### v2.64.3 — First-visit fixes

From an outside review of the site (12/6), the three findings that held up against the code:
- **Home page Library section** now shows Foods and Fast food beside Nutrients and Exercises (both had shipped
  since the section was written), with counts from the data, and its intro names all four.
- **Tools page "Start here"** now opens with a line pointing to the Baseline, which the home page calls the starting
  point but the five-tool list left out.
- **Example values are labelled:** every tool page says under "Run the instrument" that the fields start with
  example values and the result is for them; the line hides once the visitor changes a field. Fields stay filled, so
  the server-rendered result, the Tools page examples and the embeds are unchanged.
- 3 new tests; 1,610 in total.

### v2.64.2 — Food page titles that match searches

- Food pages were reaching page one of Google for searches such as "banana nutrition facts" (position 9.8,
  143 impressions), "apple calories" and "salmon calories" with no clicks, and the title ("Bananas — Foods —
  Library — The Stat Method") contained none of those words. Titles now read "Banana Nutrition Facts:
  Calories, Protein, Carbs, Fat" (`foodPageTitle()` in `src/data/foods-meta.js`). The brand is left out so
  the longest stays within the 65-character limit; Google shows the site name separately.
- New optional `searchName` in the foods schema for the singular people type: Banana, Apple, Egg, Orange,
  Potato. Descriptions and page content unchanged.
- 19 new tests (`food-titles.test.js`): format, length and uniqueness for every food; 1,607 in total.

### v2.64.1 — Publish potatoes, lentils and tofu

- `src/content/foods/{potatoes,lentils,tofu}.yaml`: `draft: false` after the maintainer checked them (12/6). The
  Library now has 16 foods; Legumes ("Beans, lentils and soy") is a new group.

### v2.64.0 — Visit statistics with Umami Cloud

- **Anonymous visit counts** (Umami Cloud, free Hobby plan): page views, referrer or campaign tag, browser,
  operating system, device type and approximate location, plus clicks on five things — Copy results, Save as PDF,
  the embed-code button, article-to-calculator links and opening the search box. Each click records its name and
  the tool page, never a value a visitor typed or a result computed from it. No cookies; the script writes
  nothing to the device. The tag (`BaseLayout.astro`, `ANALYTICS` in `site.config.js`) honours Do Not Track,
  ignores every host but thestatmethod.com (local runs, CI and audits send nothing) and is not on `/embed/` pages.
- **CSP:** `cloud.umami.is` in `script-src` and `gateway.umami.is` in `connect-src`, site-wide only; the embed
  policy is unchanged and the embed test now says so. The two hosts are the only third-party origins.
- **Privacy page rewritten** (dated December 2026, with a Changes entry): it no longer says "no analytics"; a new
  "Visit statistics" section states what is recorded, what never is, Umami's own statement on IP addresses
  (attributed to Umami), its role as a processor under its data processing agreement, Do Not Track, and the
  retention (six months on this plan). The California and UK/EEA sections, "Your rights", "Children", "Third
  parties", "Our host", the email section, the report page and the ad disclosure were adjusted to match.
- **Tests** (`analytics.test.js`, 20): event calls use fixed names and no data, `data-umami-event` attributes are
  limited to a name, the tool slug and a fixed spot, the tag's options, embeds carry no Umami, the CSP lists exactly
  the two hosts, and the Privacy page's claims. Checked in a browser under the production CSP with a stub of the
  Umami script: events fire, the gateway is reachable, another host's script is blocked, and with the tracker
  blocked the page behaves the same.
- **QA scripts** (`audit`, `smoke-qa`, `refusal-qa`, `capture-previews`) answer requests to Umami's two hosts with an empty
  file (`scripts/lib/stub-third-party.mjs`), so a release never depends on a third party or sends visits to it; a test
  requires every browser-launching script to do this.
- 1,588 tests in total.

### v2.63.0 — HSTS, RSS feed, secret scan (site audit, release B)

- **HSTS on** (`public/_headers`): `Strict-Transport-Security: max-age=31536000; includeSubDomains` on every
  page, embeds included. No `preload`: joining the browsers' preload list is hard to undo, so that stays a
  separate decision. Every subdomain must serve HTTPS from now on. Launch QA now requires the header.
- **RSS feed** (`/rss.xml`, `src/data/rss.js`, `src/pages/rss.xml.js`): published articles, newest first,
  with title, link, date, category and the article's summary (not the full text). It uses the same rule as
  /articles/, so drafts and future-dated articles stay out and the daily build adds each one on its day.
  Built without a new dependency. Every page links it in the head, and the footer's Read column has an
  "RSS feed" link.
- **Secret scan in CI** (`.github/workflows/ci.yml`, job `secrets`): gitleaks 8.30.1 scans the whole git
  history on every push and pull request and fails on a key, token or private key. The binary is checked
  against the SHA-256 gitleaks publishes. If it flags something harmless, add its fingerprint to
  `.gitleaksignore`.
- **Fix: `npm run citations -- mark`** added a second `verified: true` to a reference that already had one,
  which broke the front matter. The logic moved to `scripts/lib/citation-mark.mjs`: it leaves a marked
  reference alone, sets `verified: false` to true in place, and exits with an error for a number that
  does not exist.
- `CLAUDE.local.md` added to `.gitignore`. Sitemap `lastmod`, planned for this release, was already added in
  v2.54.2.
- 21 new tests; 1,566 in total.

### v2.62.0 — Look lock: phone result bar, food cards, Changelog page

- **Phone result bar on every tool** (`ToolLayout.astro`, `src/data/result-peek.js`): below 940px the
  headline result is pinned to the bottom of the screen while the form is in view, and tapping it scrolls to
  the full result. It hides once the result is on screen, on desktop and in print.
- **Food "Compare the forms" as cards below 480px**: each form becomes a block of five labelled values, so
  Carbs, Fat and Fiber no longer sit off-screen. ARIA table roles keep it a table for screen readers.
- **New Changelog page** (`/changelog/`, `src/data/changelog.js`): every new article and every revision,
  newest first, built from the articles' own `changelog` front matter. Linked from the footer and the
  editorial policy.
- **Fixes:** the Body Fat Estimator intro showed `&quot;true&quot;` on the page and in its meta description;
  the editorial policy said to report errors by opening a GitHub issue instead of the Report a problem page.
- Font preload (audit proposal 6) dropped: layout shift measured 0.001–0.007 on articles and the home page
  at 360px and 1440px with a throttled connection, well under 0.1.
- 6 new tests; 1,545 in total.

### v2.61.1 — Wide tables no longer widen the page

- **CI fix.** v2.61.0 failed the release audit in GitHub Actions: the powerlifting article scrolled sideways
  by 8px at 360px. Its percentile tables gained a "Centile" header for accessibility, and with the fonts on
  GitHub's Linux runners the table came out wider than the phone. It passed locally because fonts differ.
- **Root cause, fixed:** below 940px the article grid used a `1fr` column, which grows to fit its widest
  content. It is now `minmax(0, 1fr)`, so the page stays 360px whatever a table does.
- **Article tables scroll in their own box** (`src/plugins/rehype-table-scroll.mjs`): each Markdown table is
  wrapped in a focusable, numbered region, so a wide table scrolls by itself, by touch or keyboard. Charts'
  hidden data tables are left alone. Checked at 360px with table text forced larger: page width stays 360.
- 3 new tests; 1,539 in total.

### v2.61.0 — Accessibility and polish (site audit, release A)

- **Colour contrast: 0 failures.** axe-core (WCAG 2.2 AA) on all 166 pages in both themes found muted
  text under 4.5:1 on 24 pages, mostly in calculator results panels. Fixed by colour values in
  `global.css`: the panels' secondary text now uses `#9A9A94`; unavailable and legacy methods dim their bar
  instead of the whole card; a new `--signal-text` token (`#B83F0C` light, `--signal` dark) for small orange
  text on paper; the plate loader's 25 kg label, the caffeine "Add another" button and Method summary, and
  dark-mode error hints. Three uses of an undefined `--muted` token now use `--ink-mute`.
- **Browser bar colour** (`theme-color`) follows the page: cream in light mode, near-black in dark. It was
  always near-black.
- **Footer Tools column** lists the six tool categories (from the new shared `TOOL_GROUPS`, which also orders
  the tools hub) instead of a lone "Macro calculator" link.
- **Smaller fixes:** the powerlifting article's percentile tables have a header ("Centile") for their first column; the
  home-page preview link's accessible name now matches its visible text.
- Zone 2 review record: the maintainer's approval of the v2.60.0 changes noted.
- 1 new test (every live tool's category is in `TOOL_GROUPS`); 1,536 in total.

### v2.60.0 — Potatoes, lentils and tofu (drafts); Zone 2 sources read in full

- **Three foods, `draft: true`:** potatoes (baked, boiled, raw), lentils (boiled, dry) and tofu (firm and
  regular, made with calcium sulfate). Every value copied by script from USDA FoodData Central, SR Legacy,
  and checked against the source (1,148 values across all 16 foods, 0 mismatches). Firm tofu is marked
  `atwaterGap`: USDA's 144 kcal comes from the soy energy factors on the entry; 4/4/9 gives 159.
- **New food group, "Beans, lentils and soy"** (`legumes`), for lentils and tofu.
- **Zone 2 article, sources read in full:** the maintainer supplied the four paywalled or unreachable PDFs.
  Every sentence citing them still holds. Added: the review's competing-interest declaration (one author
  advises and holds equity in a company whose services partly relate to exercise) and MacInnis et al.
  2017 (single-leg interval vs continuous training) as reference [5]. The talk-test definition now cites
  Bok et al. 2022 directly, and Vieira et al. 2022 is removed. Review record updated.
- **Dependencies:** sharp 0.35.5 → 0.35.6 (Dependabot #13). The lockfile also drops esbuild, an unused
  optional peer of Vite.
- 27 new tests (generated per food); 1,535 in total.

### v2.59.0 — Publish the Zone 2 article

- *Zone 2 training: what the evidence supports* is no longer a draft. Reviewed by the maintainer 2026-12-01;
  scheduled for Sunday 2026-12-06 (the 10:00 UTC rebuild). Review record signed.
- The heart rate zones article's Zone 2 paragraph now links to it (plain text until the date).

### v2.58.1 — Link check fixes and dependency updates

- **Link check:** the 1 December run reported 35 broken links. 34 were USDA FoodData Central food pages,
  which now answer scripts with 404 but open normally in a browser (checked by hand 2026-12-01).
  `scripts/lib/links.mjs` gains `BOT_404_HOSTS`: a 404 from a listed site is reported as "couldn't
  check", with the reason, instead of broken. Only `fdc.nal.usda.gov` is listed; a 410 there still counts
  as broken.
- **Jersey Mike's source link** moved from `subs.jerseymikes.com/nutrition` (now 404) to
  `www.jerseymikes.com/menu/nutrition`. The figures are unchanged; they come from the label report.
- **Dependencies** (Dependabot #10, #11, #12, folded into one release): Astro ^7.4.13 (resolves to 7.4.14),
  @astrojs/markdown-remark ^7.3.10, @astrojs/mdx ^8.1.6, @astrojs/preact ^6.1.6, @astrojs/sitemap ^3.7.6,
  Playwright ^1.65.1 (resolves to 1.65.2). Patch updates only; lockfile regenerated.
- 2 new tests; 1,508 in total.

### v2.58.0 — Zone 2 article (draft)

- **New article, `draft: true`:** *Zone 2 training: what the evidence supports*, dated Sunday 2026-12-06
  (Exercise, related tool Heart Rate Zones). Seven references, all checked; review record in
  `docs/citation-reviews/zone-2-training-what-the-evidence-supports.md`. Three sources were readable only
  as published abstracts, and the record says which sentences rest on them.
- **New chart, `zone2-heart-rate-by-method`** (paper chart, Meixner et al. 2025, Table 2): the group's
  average Zone 2 heart rate by seven common methods, with one standard deviation either side.
- **Interval charts can use one colour for every row** (`rowFill`). Only five row colours exist, so a
  chart with more rows drew uncoloured bars that disappeared in dark mode. A test now requires
  `rowFill` on any interval chart with more than five rows.
- 3 new tests; 1,506 in total.

### v2.57.1 — Publish oats, rice and Greek yogurt

- `src/content/foods/{oats,rice,greek-yogurt}.yaml`: `draft: false` after the maintainer checked them. The
  Library now has 13 foods, with Grains as a new group.

### v2.57.0 — Foods: oats, rice, Greek yogurt (draft)

- **New foods, `draft: true`** (first batch under the weekly schedule): Oats (rolled or quick, dry and cooked
  with water), Rice (white enriched and brown long-grain, raw and cooked) and Greek yogurt (plain nonfat and
  lowfat). USDA FoodData Central, SR Legacy, copied by script; all 224 values (8 forms × 27 nutrients, plus serving weights) re-checked
  against the source file (0 mismatches). Greek yogurt "plain, whole milk" left out: USDA gives no serving.
- **New food group, Grains** (between Vegetables and Meat), in `FOOD_GROUPS` and the schema; a test keeps the
  two lists in step.
- **`atwaterGap`** for food forms, as on the fast-food pages: raw white rice is 365 kcal per 100 g from USDA's
  rice-specific factors (3.82/4.16/8.37), 11 kcal off 4/4/9. Flagged forms are checked within 25 kcal.
- 31 new tests (the per-food checks for the new forms, and the group check); 1,503 in total.

### v2.56.1 — Links to two pages Google hasn't indexed

- Search Console (export 2026-11-25) lists two pages as "Crawled – currently not indexed" that almost nothing
  links to: the essential amino acids Library page and the "Tracking macros without a food scale" article.
  Both now get in-text links from related articles:
  - Essential amino acids: from the amino acids article (after the list of the nine) and the protein article
    (the Institute of Medicine report it cites sets the per-amino-acid intakes the page lists).
  - Tracking without a scale: from the protein article, the macro split guide's bottom line and the TDEE
    article's "Reading the result".
- No wording changes otherwise; no `updated` dates changed.

### v2.56.0 — Article: Building a routine

- **New article, scheduled for Sunday 2026-11-29:** "Building a routine: full-body, splits and how to choose"
  (Exercise, related tool Progressive Overload). What any routine has to achieve, how the four common layouts
  spread a week's sets, what the split vs full-body trials found, and how to choose for your week. Six
  references, all checked; review record in
  `docs/citation-reviews/building-a-routine-full-body-splits-and-how-to-choose.md`, reviewed by the
  maintainer 2026-11-24. Publishes at that day's 10:00 UTC rebuild.
- The training frequency article's bottom line links to it (plain text until the date).
- README article count 24 → 25.
- (Replaces the unpushed v2.55.1 draft release.)

### v2.55.0 — Every calculator embeddable

- **The other 15 calculators get `/embed/<tool>/` pages** (PENDING item 71): Baseline, FFMI, Deficit Planner,
  Heart Rate Zones, Calories Burned, Powerlifting Score, Strength Standards, RPE Converter, Plate Loader,
  Hand Portions, Healthy Weight, Sleep, Running Pace, Caffeine Half-Life and Progressive Overload. All 20 live
  tools are now embeddable, each with the "Want this calculator on your website?" button and its own code.
- Each was checked framed at 360, 720 and 1450 px with site storage blocked (as it often is in another site's
  iframe): no errors, no overflow. Iframe heights are each page's height at 720 px plus room.
- Links inside an embedded calculator (the Baseline's links to other tools) open in a new tab instead of
  inside the frame. The Cardio pages pass their mode (zones, burn) as on the tool pages.
- A test now requires every live tool to have an embed. 2 new tests; 1,472 in total.

### v2.54.3 — Mobile menu, menu buttons and scrolling tables

The two items held back from the modern-web-guidance check, plus a bug found while testing them:
- **Menu buttons fixed:** on phones and tablets, Search and Theme inside the menu did nothing. Both scripts
  looked for their buttons before the menu was on the page; they now listen on the document.
- **Mobile menu** is a button with a popover instead of `<details>`/`<summary>`, which screen readers announce
  inconsistently. It looks the same; it now also closes with Esc or a tap outside, and returns focus to the
  button. Browsers without popover support get a plain show/hide.
- **Scrolling tables** (Library, Foods, Fast food, Powerlifting Score, FFMI) are named regions and become
  focusable only while they are wider than the screen, so keyboard users can scroll them (`TableWrap.astro`).
- QA scripts: `qa-ui.mjs` lets the menu button be named by its visible text; `smoke-qa.mjs` finds the new menu and checks that it opens.
- 3 new tests; 1,470 in total.

### v2.54.2 — SEO audit fixes

From a read-only SEO audit of the built site (claude-seo v2.6.2 checklists, read as reference; report in the
private folder). Titles, canonicals, sitemap coverage, links and structured data already passed.
- **Search descriptions:** 26 pages under 120 characters now have 120-160: the policy pages, Tools, Report, six
  tools (`seoDescriptions` in ToolLayout; the on-page intro is unchanged), the four article categories and three
  Library sections (`meta` fields), and the Exercises index. Short food and exercise leads get a fixed tail in
  the meta description only (`src/data/meta.js`); Milk's lead stays as it is because the tail would not fit.
- **Thin sections:** Health, Recovery and Other nutrients get a short written introduction ("About this
  section", with their calculators linked on the two article categories).
- **Sitemap `<lastmod>`** for the 100 pages with a real content date: articles (updated, else published) and
  Library entries (date last checked). Tools, hubs and policy pages carry none (`src/data/lastmod.mjs`).
- **Organization** structured data on the homepage (no logo until item 61; no sameAs until the site has
  accounts); the WebSite entry names it as publisher.
- **Baseline's title** now says what it does: "Baseline Calculator — Calories, Body Fat & Daily Targets".
- `KINDS` moved to `src/data/nutrients-kinds.js` (re-exported from nutrients.js) so tests can read it.
- 10 new tests; 1,467 in total.

### v2.54.1 — Fixes from the modern-web-guidance check

Checked against the Chrome, Edge, Firefox and MDN teams' modern-web-guidance (read as reference, nothing installed):
- **Embed pop-up** no longer closes on a click inside its own edge. Both dialogs (embed, search) use the browser's
  `closedby="any"`; where a browser lacks it (Safari), a click closes only if it lands outside the dialog's box.
- **Light theme on a dark-mode device:** the page now declares `color-scheme: light`, so select menus, scrollbars
  and time pickers are light too.
- **Skip to content:** a link before the header, visible when tabbed to, jumps past the ten header stops.
- **Theme toggle** keeps working when a browser blocks site storage (it just isn't remembered), and a change in one
  tab applies to the others.
- **Open dialogs** no longer scroll the page behind them.
- `scripts/qa-ui.mjs`: the one-main-landmark check now allows attributes on `<main>`.
- 6 new tests; 1,457 in total.

### v2.54.0 — Embeddable calculators

- **New `/embed/<tool>/` pages** for TDEE & BMR, Macro & Calorie, Body Fat, One-Rep Max and Protein Target: the
  calculator alone, for other sites to put in an iframe, with "Calculator by The Stat Method" linking back to the
  full tool page, and a line that the results are estimates and where the method and sources are. Same components
  and engine as `/tools/`; no header, menu, footer, storage or tracking; links open in a new tab. Theme follows the
  visitor's system setting, or `?theme=light|dark` from the embedding site.
- Embed pages are `noindex` (meta tag and `X-Robots-Tag`), point their canonical at the tool page and stay out of
  the sitemap.
- **Framing:** `public/_headers` keeps `frame-ancestors 'none'` for the whole site and, for `/embed/*` only,
  detaches that policy and sets the same one with `frame-ancestors *`. A test keeps the two policies identical
  apart from that directive.
- On those five tool pages, the results' button row (Copy results, Save as PDF) gains a smaller "Want this
  calculator on your website?" button. It opens a dialog with three steps, the iframe code and a Copy button.
  Embed pages have no dialog, so the button does not appear inside an embed.
- Embed pages drop the tool page's label rail, which squeezed the calculator into a narrow column from 1024 px.
- 14 new tests; 1,451 in total.

### v2.53.1 — Jersey Mike's published

- `draft: false` for Jersey Mike's after the maintainer checked it against the report (2026-11-21). The Fast food
  section now lists ten chains; the new page joins the sitemap and the weekly link check.
- No new tests; 1,437 in total.

### v2.53.0 — Jersey Mike's (draft)

- **New chain, `draft: true`:** Jersey Mike's (44 items, Master Menu Label Report, November 2026 file): the 14
  cold and 8 hot subs in Regular size on white bread, and each again as a Sub in a Tub (no bread), filtered as cold,
  cold in a tub, hot and hot in a tub. Sub names come from jerseymikes.com's menu pages, since the report names cold
  subs by number only. Taken from the text of the report by script and cross-checked against a second extraction.
- Left out: Mini and Giant, other breads and wraps, gluten-free, #31 (not at all locations), the limited-time
  Grilled Italian, kids' meals, breakfast and desserts. The report gives no weights, so none are shown.
- 5 new tests (the existing checks now cover Jersey Mike's); 1,437 in total.

### v2.52.1 — Chipotle and Five Guys published

- `draft: false` for Chipotle and Five Guys after the maintainer checked them against each chain's guide
  (2026-11-21). The Fast food section now lists nine chains; the new pages join the sitemap and the weekly link check.
- No new tests; 1,432 in total.

### v2.52.0 — Chipotle and Five Guys (draft) with a build-your-order builder

- **New chains, `draft: true`:** Chipotle (U.S. Nutrition Facts, March 2025, the newest U.S. guide found; 24
  ingredients) and Five Guys (US Nutrition & Allergen Guide, September 2026; 31 ingredients). Both list ingredients
  rather than meals, so their pages open with **Build your order**: pick a base or bun, then none, 1× or double of
  each ingredient, and a sticky bar adds up calories, protein, carbs and fat. Each starts on a typical order (a
  chicken bowl; a hamburger with two patties). Below it, every ingredient is ranked by protein per 100 calories
  with the same filters as the other chains. Taken from the text of each document by script and cross-checked line by line.
- **Schema:** a chain has `items` with `sections`, or a `builder` of ingredient groups (`pick: one | many`, a
  `start` amount, and a `count` for choices made of several listed portions, such as three taco tortillas).
  Figures printed as "<1" are kept as printed and counted as 0 in totals and rankings, which the page says.
- Five Guys lists two suppliers for some ingredients; both are shown, labelled. Its patty calories (302 and 163
  kcal) sit far from 4/4/9 but match the guide, so `atwaterGap` marks them.
- The Fast food index, the Library card's count and the chain cards read ingredients for builder chains.
- 18 new tests (builder checks for both chains, totals, counts and "<1"); 1,432 in total.

### v2.51.1 — Six fast-food chains published

- `draft: false` for El Pollo Loco, Panda Express, Raising Cane's, In-N-Out Burger, Subway and Cava after the
  maintainer checked them against each chain's document (2026-11-21). The Fast food section now lists seven
  chains; the new pages join the sitemap and the weekly link check.
- No new tests; 1,414 in total.

### v2.51.0 — Subway and Cava (draft), direct source links

- **New chains, `draft: true`:** Subway (90 items, U.S. Nutrition Information, October 2026: 6-inch subs, Fresh Fit,
  wraps, Protein Pockets, salads and protein bowls; items at participating locations only are left out) and Cava (13
  curated bowls and pitas; its guide gives no serving weights, so none are shown). Taken from the text of each
  document by script and cross-checked line by line.
- **Direct links:** Raising Cane's now links to its August 2026 PDF and Cava to its guide, both supplied by the
  maintainer from the chains' own pages.
- **Servings optional:** a chain gives servings for all its items or none; the page drops "the weight under each
  name" when there is none.
- `atwaterGap` marks a figure that sits far from 4/4/9 but matches the chain's document on re-reading (Cava's
  Falafel Crunch Bowl, 860 kcal with 18 g fiber); the typo check skips only those.
- 10 new tests (the existing checks now cover Subway and Cava); 1,414 in total.

### v2.50.0 — Four more fast-food chains (draft) and per-chain menu sections

- **New chains, `draft: true`:** El Pollo Loco (40 items, Nutrition Guide M5 2026), Panda Express (18, its Nutrition
  & Allergen page), Raising Cane's (5, Allergen & Nutritional Information, August 2026) and In-N-Out Burger (10, its
  Nutrition Info page). Every figure was taken from the text of the chain's own document by script, not retyped,
  and cross-checked line by line against it; In-N-Out's page was read twice and the reads agreed.
- **Per-chain sections:** each chain file now lists its own menu sections (`sections`), so the filter buttons
  follow that chain's menu (Fire-grilled chicken, Bowls, Burgers and so on). Chick-fil-A keeps its four.
- **Per-chain scope note:** each file states what is included and left out (`note`), shown under the table —
  for example "Combos are left out" at Raising Cane's, "without dressing" at El Pollo Loco.
- **Servings in ounces:** chains that give only ounces (El Pollo Loco, Panda Express) show "17 oz"; the schema takes
  `servingG` or `servingOz`.
- **Source line** shows the edition printed on the chain's document when there is one ("August 2026", "M5 2026").
- Raising Cane's links to its home page for now; a direct link to the PDF is needed before it is published.
- 21 new tests (every item has a serving, every section is listed by its chain; the existing checks now cover the
  new chains); 1,404 in total.

### v2.49.1 — Foods published

- `src/content/foods/*.yaml`: `draft: false` for all 10 foods after the maintainer checked them against USDA
  FoodData Central (2026-11-21). The Foods section, its card on the Library landing and the foods in the Library
  search are now live, and the pages join the sitemap and the weekly link check.
- No new tests; 1,383 in total.

### v2.49.0 — Foods in the Library (10 foods, draft) and a portion calculator

- **New Library section: Foods** (roadmap item 67). `/library/foods/` lists foods by group (Fruits, Vegetables,
  Meat and poultry, Fish, Eggs and dairy); each food has a page at `/library/foods/<food>/`.
- **Data:** new `foods` content collection (`src/content/foods/*.yaml`). Every value is copied from USDA FoodData
  Central, SR Legacy (April 2018, the final release), per 100 g, with the FDC ID of the entry; each form's serving
  shortcut is a serving weight USDA lists for that entry. SR Legacy is used for every form of a food so the forms
  compare fairly (Foundation Foods lacks most cooked forms, and many of its entries have no calorie or fiber
  value or no vitamins). 728 values checked against the USDA file, 0 differences.
- **First 10 foods, `draft: true`:** apples, oranges, bananas, kale, chicken breast, ground beef, salmon, eggs, milk,
  cheddar cheese — 26 forms.
- **Top 3 nutrients:** the vitamins and minerals with the highest share of their Daily Value, from the 22 with a
  Daily Value and a Library page; sodium left out. Daily Values (`src/data/daily-values.js`) are the adult
  Reference Daily Intakes in 21 CFR 101.9(c)(8)(iv), CFR revised as of 1 April 2025. Each nutrient links to its
  Library page.
- **Portion calculator** on every food page, in one panel: form, "How much I'm eating" or "Amount for a protein
  target", g / oz, and the amount with serving and 100 g shortcuts. Both modes show calories, protein, carbs, fat,
  fiber and the top 3 with % Daily Value. A protein target that would need more than 500 g is answered "Not a
  practical protein source". The maths is `src/engine/portion.js`, imported by the page script and the tests.
  Without JavaScript each form's figures show as a static block.
- **Library landing:** a fourth card, "D / Everyday foods" (cards 2 x 2), Foods in the search with a Group filter
  and `/library/#foods`, and the intro sentence names what the Library holds — all shown only once a food is
  published. On phones the search's four choices sit two by two.
- 111 new tests (`foods.test.js`: Daily Value and Library page for every nutrient, calories within 10 kcal of
  4/4/9 per 100 g, unique FDC IDs and form names, and the portion maths); 1,383 in total.

### v2.48.1 — Chick-fil-A published

- `src/content/fast-food/chick-fil-a.yaml`: `draft: false` after the maintainer checked every row against
  Chick-fil-A's Nutrition & Allergens page (2026-11-21). The Fast food section, its list of chains and the
  "C / Eating out" card on the Library landing are now live, and the pages join the sitemap and the weekly
  link check.
- No new tests; 1,272 in total.

### v2.48.0 — Fast food in the Library (Chick-fil-A, draft)

- **New Library section: Fast food** (roadmap item 59). One page per chain at `/library/fast-food/<chain>/`,
  plus a list of chains at `/library/fast-food/`. Each chain page ranks every menu item by protein per
  100 calories, with calories, protein, carbs and fat; filter buttons by section (Breakfast, Entrées,
  Salads, Sides) and a "Lowest calories" sort, both a small inline script — without JavaScript the full
  ranked table still shows. On phones the ranking column comes first and the item name stays pinned.
- **Data:** new `fast-food` content collection (`src/content/fast-food/*.yaml`); figures are copied from
  the chain's own US nutrition page, named on the page with the date it was read in full. Protein per
  100 kcal is never stored — `src/data/fast-food-rank.js` works it out. `publishedChains()` in
  `src/data/fast-food.js` is the only way to list chains, with the same draft rule as the nutrients.
- **First chain: Chick-fil-A**, 38 items (the default row of each item group on its Nutrition & Allergens
  page, read 2026-11-21), `draft: true` until checked.
- **Library landing:** a third card, "C / Eating out", and a fast-food line in the no-JavaScript list, both
  shown only once a chain is published; the cards become three columns on wide screens and one column
  below 860px. Fast-food items are not added to the Library search.
- 8 new tests (`fast-food.test.js`: source and check date, unique names, known sections, calories within
  60 kcal of 4/4/9 × protein/carbs/fat, the ranking and its tie rule); 1,272 in total.

### v2.47.0 — "On this page" list on Resources and Tools

- **The sticky jump bar is replaced** on Resources and Tools by an "On this page" list (new
  `src/components/PageIndex.astro`): a labelled, numbered list of every group with its count, placed
  directly under the page intro, two columns on wide screens and one on phones. It is not sticky, so it
  can't be mistaken for the site navigation; each group now ends with a "↑ On this page" link back to it.
  Follows Nielsen Norman Group's table-of-contents guidance and the Canada.ca in-page table of contents
  pattern (roadmap item 64).
- On Tools the list now sits above "Start here", so it stays near the top on phones.
- Old `.tool-index-nav` styles and the Resources-only scroll offsets removed; every jump lands just
  below the site header.
- No new tests; 1,264 in total.

### v2.46.2 — Resources review record for six candidates

- **Documentation only.** `docs/resources-review.md` gains a 2026-11-19 section on six candidates for
  *People worth following* (roadmap item 30): what was checked, the competing interests found, and why
  none was added. The Resources page itself is unchanged.
- No new tests; 1,264 in total.

### v2.46.1 — Library: how to add weight to body-weight exercises

- **"Making it harder over time"** on exercises whose only equipment is body weight (optionally a band) now
  ends with one more sentence: with body weight alone, adding weight means holding a dumbbell or wearing a
  weighted vest or belt, and until then the calculator adds reps. It shows on the push-up, pull-up, Nordic
  hamstring curl and body-weight heel raise; exercises that already use a load are unchanged.
- No new tests; 1,264 in total.

### v2.46.0 — Library: a Calves group with three exercises

- **New muscle group, Calves** (roadmap item 6), with three exercises, each resting on full-text training studies
  read for this release (review record: `docs/citation-reviews/exercises-calves.md`):
  - **Standing calf raise** — two ten-week trials in untrained men (Larsen 2025; Goli 2026): ordinary sets to
    failure grew the gastrocnemius by about 7–8%.
  - **Leg-press calf raise** — an eight-week trial in untrained women (Kassiano 2023): full range grew the
    gastrocnemius about 7%, the heels-down half about 15%, the top half least.
  - **Body-weight heel raise** — sedentary young men (Nakamura 2025): only the leg that lowered slowly on its own
    grew (about 9%); women aged 60–79 doing 100 a day (Fujiwara 2010), a study with no comparison group, which the
    page says.
- **Not added, on purpose:** the seated calf raise, whose only trial on its own (trained lifters, six weeks) found
  no growth; core exercises, whose trials each tested a whole program rather than one exercise; and rows and the
  overhead press, for which no trial measured back or shoulder muscle size. Reasons are in the review records.
- 24 new tests (the per-exercise checks run on the three entries); 1,264 in total.

### v2.45.0 — Tools page: what each calculator needs, gives, and an example

- **Every calculator on the Tools page now says what you enter and what you get** (roadmap item 11), with the
  age range where one applies ("adults 18–99", from the shared limit in `src/engine/safety.js`).
- **Each has a worked example**, e.g. the TDEE Calculator: man, 30, 80 kg, 178 cm, sedentary or light →
  2,704 kcal/day. Examples use the calculator's own starting values, so opening the tool shows the same result.
  They are computed at build time by the same engine functions the calculators call
  (`src/data/tool-examples.js`), never typed; each was checked against the calculator's own result, including
  its rounding (2.5 kg steps for the strength tools).
- The LIVE pill now sits beside each name. The home page list and the tool pages' "Continue the calculation"
  lists are unchanged.
- 22 new tests (`tool-examples.test.js`): every live calculator has an entry, nothing else does, every example
  produces real numbers, and four spot checks against what the tools show; 1,240 in total.

### v2.44.1 — First link check: one dead FDA link fixed

- The first weekly link check (2026-11-16) found 227 links: 211 OK, 15 refused by their sites (publishers and
  apps blocking automated requests, as expected), and **1 broken**: the FDA's 2011 safety notice on heartburn
  drugs (PPIs) and low magnesium, cited on the Magnesium page. FDA has removed the page, at both its current and
  its older address; the NIH fact sheet still links the dead one.
- The reference keeps the FDA notice as the original source, without the dead link, and says its findings are
  summarised in the NIH fact sheet (reference 1), which carries every detail the page states: the example drugs,
  "typically more than a year", the quarter of cases where supplements did not correct it, and the advice to
  check magnesium. The sentence on the page is unchanged.

### v2.44.0 — Weekly check of external links

- **New: `npm run links`** and a weekly GitHub workflow (`.github/workflows/links.yml`, Mondays, plus a
  **Run workflow** button) that check every external link on the built site: 227 links on 118 pages today,
  mostly article and Library references (roadmap item 24). See *Testing → External links*.
- Three outcomes: OK; **broken** (404/410, or no such domain on two tries); **couldn't check** (refused,
  rate-limited, server error or timeout — common with publishers, never counted as broken). DOIs are checked
  at doi.org's handle API, which says whether the DOI exists without depending on the publisher.
- Polite by design: one request at a time per site with a pause between them, a light HEAD request first,
  and a named user agent.
- The run goes red only for broken links; it never runs in CI or on deploy. A runner with no network says
  so and checks nothing (found while testing: without that, a network outage reported every link broken).
- 13 new tests (fake responses plus a local test server); 1,218 in total.

### v2.43.0 — Library pages: colour accents for evidence, forms and pairing

- **Evidence verdicts stand apart** (roadmap item 23). On every nutrient page, "Established", "Not supported
  by trials" and "Mixed" are now three blocks, each with a small label and a line down the left: green, grey
  and amber. The wording and order are unchanged.
- **Food form tags are tinted blue** (D3, heme, K1 and so on) in "Where it comes from"; "fortified" stays
  grey. A tag no longer splits across two lines on a phone.
- **The pairing paragraph** (calcium, vitamin B12 and vitamin D) has a blue line down the left.
- **Exercise evidence labels:** "Training study" and "Review" are green, the two kinds that qualify an
  exercise for the Library; "Muscle-length study" and "EMG study" are grey.
- The colours are the existing state palette (CONVENTIONS §5), scoped to Library pages. No orange and no red,
  so the warning bar stays the strongest thing on a page; every label says its meaning in words. Measured
  contrast of the coloured text and lines: 5.0–8.4:1 on the light page, 8.1–9.7:1 on the dark one (AA is
  4.5:1 for text).

### v2.42.0 — New Resources page; Articles category pages in the row style

- **The Resources page is redesigned** in the style of the Tools page (roadmap item 58). A short hero with the
  counts (resources, groups, how many carry a caveat), the three inclusion rules as a row of three, a sticky
  jump bar to the seven groups with their counts, then one numbered section per group with its intro and
  compact rows: name and link, what it is, the cost label, the description and any "Read critically" note.
  The content is the same 39 entries; no search or filters.
- **Fixed a doubled label:** the Huberman note began with "Read critically." and the page adds that label, so
  it read "Read critically: Read critically."
- **The four Articles category pages** (Nutrition, Exercise, Health, Recovery) now use the Articles page's row
  style, with the category buttons kept as links. They stay static, with no script.
- **The footer's middle column is now "Read":** Articles, Library (shown when the Library is live) and
  Resources. Its old Nutrition, Training and Recovery links all went to `/articles/`.
- The Library and Articles hero labels lose their "01 /" and "02 /" numbers; numbers now only count sections
  inside a page.
- The Sleep Cycle Calculator's description is shortened to 158 characters (search results cut at about 165).
- Removed: the `ArticleCard` component (no longer used) and the old Resources card styles.

### v2.41.0 — New home page

- **The home page is redesigned** in the style of the Tools, Library and Articles pages (roadmap item 58).
  The headline is now "Stop guessing. Start measuring.", with the last word in the site's orange. The hero
  image shows The Stat Method Baseline, in light and dark, with sample inputs, and links to the tool. The
  four-item strip under the buttons and the "Not another wellness dashboard" bar are gone.
- **"Why you can trust these numbers" sits directly under the hero**, in a compact row of four (two by two on
  phones), with the link to the About page.
- **The page now runs:** hero, trust, the first ten tools, a new Library section (Nutrients and Exercises
  cards), and the latest three articles in the Articles page's row style.
- **The citation count can no longer go stale.** The old block said "All 80 citations"; the line is now
  counted from the published articles at build time (139 today, all marked checked). If a published reference
  is ever left unmarked, it reads "N of M … checked so far" instead of "All".
- **The Library cards open the Library search with that kind chosen:** `/library/#nutrients` and
  `/library/#exercises` select Nutrients or Exercises and list them. Without JavaScript the links open the
  Library page as usual.
- `npm run previews` now writes the two Baseline hero images (`public/statmethod-baseline-preview*.webp`).
  The old macro calculator hero images, the `TrustBlock` component and the home-only styles they used are
  removed.

### v2.40.0 — New Articles page

- **The Articles page is redesigned** in the style of the Library page (roadmap item 52). All articles are
  listed newest first, each with its category, calculator, date, reading time and number of references. A
  search box looks through titles, summaries, key takeaways and calculator names; category buttons (All,
  Nutrition, Exercise, Health, Recovery) and a calculator filter narrow the list. A short section at the end
  says how the articles are sourced and checked, linking the editorial policy.
- The rows are rendered on the server; a small inline script only shows or hides them. Without JavaScript the
  full list still shows, with links to the four category pages, which are unchanged.

### v2.39.1 — Library: the Exercises card shows exercises in the search

- The Exercises card on the Library page now works like the Nutrients card: it selects Exercises in the search
  and lists all of them, with the muscle group and equipment filters, instead of opening the older exercises
  page. Without JavaScript it still opens that page, which stays live.

### v2.39.0 — New Library page; essential amino acids published

- **The Library page is redesigned** around a search (roadmap item 52). One box searches every nutrient and
  exercise by name, other name, muscle, equipment or type; All / Nutrients / Exercises narrows it, with a
  type filter for nutrients and muscle group and equipment filters for exercises. Results show what each entry
  is and when its page was checked against its source. Two cards lead to nutrients and exercises, a short
  section says where the values come from, and three articles are suggested for further reading.
- The rows are built from the same content files as every Library page, and a small inline script (no
  framework, nothing downloaded) only shows or hides them. Without JavaScript, the search is hidden and a plain
  list of the Library's sections is shown instead.
- No "recently reviewed" list: most nutrient pages share one checked date, so it would be arbitrary. Nutrients
  are not filtered by function or food, which the files do not hold as data.
- **Essential amino acids is published** (checked by the maintainer; draft since v2.38.12). The Library now
  holds 30 nutrients.

### v2.38.12 — Library: essential amino acids (draft)

- **New Library page, Essential amino acids**, as a draft (`draft: true`) for the maintainer to check. Every
  value comes from the National Academies' 2005 report on protein and amino acids; its chapter 10 was read in
  full. It gives the official amount of each of the nine per kilogram of body weight for adults, with the
  amounts per pound and for a 154 lb (70 kg) adult worked out from it, plus pregnancy and breastfeeding. The
  WHO 2007 figures the amino acids article uses appear under "Where official guidance disagrees" (roadmap
  item 47).
- **Nutrient pages can now hold per-kilogram values** (`perKg`) in place of the age-bracket table. A test checks
  each recommended amount against the report's own rule (1.24 × the average requirement), so a mistyped value
  fails. A page can also link to a related article beneath its evidence.
- Sodium and chloride pages: the line under their food-sources paragraph now reads "what it says about food
  sources", which also fits a plural name.

### v2.38.11 — Exercise pages show the joints that move

- Every exercise page has a new fact, **Joints that move**, such as "Hip, knee and ankle · multi-joint" or
  "Elbow · single-joint", from a new `joints` field set from each page's "How to do it" steps. It is not taken
  from the Progressive Overload class, because the hip thrust and stiff-leg deadlift use the heavy
  "large compound" weight steps but move only the hip (roadmap item 6, phase 1).

### v2.38.10 — Funding wording matches today; search data kept out of Google

- **About, editorial policy, advertising disclosure and privacy** described display ads and affiliate links as
  current. Neither exists yet; donations are the only income. The pages now say so, and keep the rules that
  will apply if ads or affiliate links start.
- **`/search-index.json`** (the site-search data) gets an `X-Robots-Tag: noindex` header. Search Console had
  listed it as "Crawled – currently not indexed".
- **Calories Burned** said "thirty-plus activities"; it has 28.

### v2.38.9 — Last unsourced lines from the label audit; methodology page completed

- **Methodology page** now lists the formulas behind every calculator: body measurements, weight change, heart
  rate and cardio, running, sleep and caffeine, and strength, with the sources each calculator already shows. It
  said it listed "every formula" but covered only energy, body composition and macros. Waist-to-height now shows
  its three bands instead of "outperforms BMI".
- **One-rep max article:** the meta-analysis on predicting reps to failure is now cited (Halperin 2022); an
  unsourced claim about novices is replaced with the reps-in-reserve study's finding; the deadlift study's
  details sit with it. The calculator's method text adds LeSuer 1997 (Wathan closest for bench and squat in
  untrained students; every equation underestimated the deadlift by 9–14%). The headline stays the average.
- **RPE Converter guide:** programming advice and accuracy notes now follow Helms 2016, Halperin 2022 and
  Zourdos 2016. **Running Pace guide:** an unsourced line about elite pacing removed.

### v2.38.8 — Hand portions, one-rep max, RPE and calorie figures checked against their sources

- **Hand Portions:** grams per portion are now Precision Nutrition's figures for men (palm 24 g protein,
  cupped hand 25 g carbs, thumb 9 g fat) and women (22, 22, 8 g); they were a flat 25, 25 and 10 g with no
  source. The hand-size setting (×0.8 / ×1.2) is gone: Precision Nutrition's premise is that hands scale with the
  person. Vegetables are one to two fists per meal. Baseline uses the same figures.
- **One-Rep Max:** warns above 10 reps, not 12 (Reynolds 2006; Epley's and Brzycki's own guidance). The
  headline is the average of the five formulas instead of Wathan, which no source showed to be best. The 8%
  spread colour and the "Confidence" stat are gone. Progressive Overload's estimated max also stops at 10 reps.
- **RPE chart** (One-Rep Max, RPE Converter, the RPE article's chart): now Helms et al. 2016's table, 1–8 reps at
  RPE 7–10. The old 12-rep table matched no source read. The training-percentages table is its RPE 10 row, so
  it stops at 8 reps.
- **Calories Burned:** MET values from the 2024 Adult Compendium, each with its activity code; eleven changed
  (rowing machine 7.0 → 5.0 is the largest) and kettlebell training, which has no code of its own, is gone.
  Calories are MET × kg × hours, the Compendium's own conversion, about 5% below the ACSM equation used before.
- **Articles corrected:** one-rep max, RPE guide, calorie burn, tracking without a scale, and the sleep
  article's unsourced "seven hours beats an erratic nine". Review records in `docs/citation-reviews/`.

### v2.38.7 — Heart rate, sleep and race-prediction labels checked against their sources

- **Heart Rate Zones now shows ACSM's five intensity classes** (Garber 2011, Table 5): very light, light,
  moderate, vigorous, near-maximal to maximal, with ACSM's effort ratings. ACSM gives different percentages for
  heart-rate reserve (30, 40, 60, 90) and for maximum heart rate (57, 64, 77, 96); the calculator used the same
  50–100% bands for both, and the zone names (Recovery to VO₂ max) had no source.
- **Sleep Cycle Calculator labels are the National Sleep Foundation's for your age** (recommended, may be
  appropriate, not recommended). "Recommended" was fixed on five cycles whatever the age, and "short" and "very
  short" had no source. The 90-minute cycle is now cited (StatPearls); the unsourced "70 to 120 minutes" range
  and "a regular seven hours beats an erratic nine" are gone. Fifteen minutes to fall asleep is now called a
  starting value.
- **Running Pace:** the "Reliable" and "Rough" tags are gone; their distance-ratio cut-offs had no source.
  Marathon predictions are flagged as probably too fast (Vickers 2016, now on the sources line), and the mile,
  custom distances and predictions from a marathon say the study did not check them.
- **Articles corrected:** "Heart rate zones" (the zone list) and "Sleep and training" (the cycles section).
  Review records in `docs/citation-reviews/`.

### v2.38.6 — Activity levels and protein ranges checked against their sources

- **Activity levels now FAO/WHO/UNU's three** (2004): sedentary or light 1.53, active 1.76, vigorous 2.25. The
  five old factors (1.2 to 1.9) had no source. A sedentary estimate rises by about a quarter; the default level
  moves from "moderate" (1.55) to "sedentary or light" (1.53), so default results barely change. Affects TDEE,
  Macro Calculator, Deficit Planner, Hand Portions and Baseline.
- **TDEE shows the range within the chosen level**, since FAO gives each one as a band.
- **Protein Target:** 1.4 to 2.0 g per kg of bodyweight (ISSN, Jäger 2017); in a deficit with body fat entered,
  2.3 to 3.1 g per kg of lean mass (Helms 2014). Lean mass was used whenever body fat was given, and the deficit
  levels and training-age step had no source. The deficit choice is now yes or no and the training-age choice is
  gone.
- **Macro Calculator:** protein 1.8 g/kg bodyweight, or 2.3 g/kg lean mass when cutting with body fat entered;
  fat 25% of calories with a 20% floor (Institute of Medicine). The 0.8 g/kg fat floor had no traceable source.
- **Energy availability warning:** exercise is now estimated as the level's factor above 1.53 (it was above
  1.2). For "active" that is about 0.23 × BMR instead of 0.35 for the old "moderate", so the warning shows for
  fewer active people; for "vigorous" it is about the same.
- **Articles corrected:** "Protein: how much" gave its range per kg of lean mass when the study set it per kg of
  bodyweight; "How to set your macro split" described the old rules. Review records in `docs/citation-reviews/`.

### v2.38.5 — Caffeine figures checked against their sources

- **Caffeine Half-Life now cites its sources** (EFSA 2015, ACOG Committee Opinion 462, the FDA and Mayo Clinic).
  It cited none before, and several figures did not match them.
- **Half-life 2 to 8 hours, middle 4** (EFSA), instead of 3 to 7 and 5.
- **Smoking ×0.7 and oral contraceptives ×1.4**, from EFSA's figures for how fast each clears caffeine, instead
  of ×0.6 and ×1.7.
- **Pregnancy uses the measured 6 to 16 hours** instead of ×2.5, which was too long early in pregnancy and too
  short at the end. The middle line is labelled as the middle of the range.
- **Liver condition: no estimate.** The ×2.0 had no source and none gives a figure, so the calculator now
  explains why it cannot estimate it instead of guessing. Added to `qa:refusals`.
- **Drink amounts from Mayo Clinic.** Cola was understated by about a third (34 mg for a 355 ml can; Mayo gives
  33 mg per 237 ml). Brewed coffee, black tea, green tea and energy drinks corrected slightly; dark chocolate
  from ACOG's table. Cold brew and pre-workout removed: no source gives a figure. The custom amount stays.
- **Healthy Weight and Baseline, ages 18 and 19:** the CDC's BMI categories are defined from 20, so v2.38.3 showed
  none. They now use the age-20 categories, with a line saying so.

### v2.38.4 — Dependency updates

- **Dependabot's three update PRs (#7, #8, #9), applied together** rather than merged one by one: Astro
  7.3.3 → 7.4.4 with @astrojs/mdx 8.1.2, @astrojs/markdown-remark 7.3.5 and @astrojs/preact 6.1.1;
  unist-util-visit 5.2.0; Vitest 4.1.12; Playwright 1.64.1. Minor and patch versions only. The Astro
  packages move together, as `.github/dependabot.yml` asks, but the bot had split them across two PRs.
- Checked on a clean copy: all tests and release checks pass, and the built pages' text is unchanged.
  Only Astro's minified hydration script differs.

### v2.38.3 — Body labels checked against their sources

- **Body Fat and FFMI no longer label body fat** ("Athletic", "Fitness", "Average" and so on). The bands were
  credited to ACE in the code but cited nowhere, and the only ACE page we could reach has no chart; its one
  example puts a woman at 36% "in the obesity category", where our top label said "Above average".
- **BMI categories now follow the CDC** and cite it: Underweight, Healthy weight, Overweight and Class 1 to 3
  obesity, with the CDC's boundaries. The CDC applies them from age 20, so the Healthy Weight calculator and
  the Baseline show no category for 18- and 19-year-olds, with a short note why.
- **Waist-to-height uses Ashwell and Gibson's three bands**, in their words: no increased risk below 0.5,
  increased risk from 0.5 to under 0.6, very high risk from 0.6. The "Below range" band under 0.40 and the
  three notes were not in the paper and are gone.
- **Fixed: the eating-disorder caveat had stopped showing.** Healthy Weight adds a caveat about restrictive
  eating at normal weight when BMI is in the healthy band. It checked for the label "Normal weight", which had
  been renamed "Healthy weight", so it never appeared. It now checks the band itself, and tests pin it.
- Removed `CATEGORY_DISPLAY` from `site.config.js`; nothing read it. Its evidence note now sits beside the
  BMI categories.

### v2.38.2 — Amino acids and protein quality article

- **New article, scheduled for 8 November:** *Amino acids and protein quality* — which amino acids must come
  from food, how PDCAAS and DIAAS score protein and what they don't measure, the leucine dose per meal, BCAAs,
  and plant, animal and collagen proteins. Ten references, all read and checked; sponsor roles and design
  limits are stated in the text. Links to the protein article for how much to eat. Record:
  `docs/citation-reviews/amino-acids-and-protein-quality.md`.
- README headline now counts 24 articles.

### v2.38.1 — Cleanup: true counts, no empty cells, shorter Library descriptions

- **README claims corrected.** The headline said 20 articles, 444 unit tests and zero JavaScript on content
  pages; it now gives 23 articles and 1,085 tests, and says content pages load no framework JavaScript (they
  carry small inline scripts for the theme, search and contents list). Four other test counts, all stale
  (444, 489, 301 twice), are gone. Also corrected: the Baseline has no cornerstone article of its own, and
  Strength Standards no longer scales for age (since v2.37.0).
- **The headline counts are now checked.** `npm run qa:readme`, part of `qa:release`, fails when the README's
  calculators, articles or tests no longer match the repository (CONVENTIONS §12).
- **No more empty grey cell in result strips on phones.** When a strip holds an odd number of figures, the last
  one now spans the row: two strips on the Baseline, and those on Caffeine Half-Life and Progressive Overload.
- **Library descriptions shortened** to 165 characters or fewer, so search results show them whole: copper,
  selenium, sodium, zinc, choline, biotin, riboflavin, vitamin B6 and the Library index. Words cut or tightened
  only; nothing added.
- **Resources: the Examine entry now says where its evidence grades are** — in its paid database. The free
  supplement pages show none, and the quoted verdict the entry cited was not found on its pages.
- Removed an unused import from the Running Pace calculator.

### v2.38.0 — VO2 max article; Heart Rate Zones stops guessing VO2 max

- **New article, scheduled for 1 November:** *VO2 max: what it measures and how to raise it* — the cardio
  hub. What limits oxygen uptake (Bassett & Howley), what the mortality research shows and cannot show
  (Kodama's meta-analysis, the Cleveland Clinic cohort, the 2016 AHA statement), how far the common estimates
  can be trusted (Cooper's 12-minute run, the heart-rate ratio, a meta-analysis of watch estimates), and what
  raises it (the Helgerud 4×4 trial, Milanović's meta-analysis, HERITAGE, and the trial in which every
  "non-responder" improved with more training). 11 references, all checked against the papers; review record
  `docs/citation-reviews/vo2-max-what-it-measures-and-how-to-raise-it.md`. One chart, recreated from the
  wearables meta-analysis's published limits of agreement.
- **Heart Rate Zones no longer shows a VO2 max by default.** It estimated one for every visitor from the ratio
  of maximum to resting heart rate (Uth et al. 2004). That method was developed in 46 well-trained men aged
  21–51; with the age-predicted maximum the calculator uses, the paper's 95% limits for one person are about
  ±15%, and the source was not named on the page. The estimate is removed. A VO2 max now appears only when a
  12-minute run distance is entered, in mL/kg/min, with a line saying Cooper's equation came from 115 young
  US Air Force men and was not tested in women. A test keeps the heart-rate-ratio estimate from returning.
- *Heart rate zones explained* links to the new article from its Zone 5 line (plain text until 1 November).

### v2.37.0 — Strength Standards: levels from a published source

- **The calculator now uses one published source.** Its levels come from Santos Junior and colleagues'
  proposed training-status model (Strength Cond J, 2021, Table 1): beginner, intermediate, advanced and highly
  advanced, as a percentage of bodyweight, separately for men and women, for the back squat, bench press and
  deadlift. It replaces a five-level Untrained → Elite table with no source, which called a 1.5× bodyweight squat
  "Novice" — the same squat the paper, and our own article, put at the men's top level.
- **Said plainly on the page:** it is a proposed model, not a survey; it is meant for most people who train, not
  athletes; and strength is one of the five things it uses to judge training status, so one lift gives a
  strength level, not a training status.
- **No age scaling.** The −0.8%-a-year factor after 30 had no source and the paper gives none; its authors'
  caveat about older and heavier lifters is in the method note and the guide. Age is still asked, for the
  under-18 refusal.
- **Overhead press and barbell row removed** — the paper does not cover them.
- **The article** is checked against the full paper: unsourced claims removed (most-cited framework, a
  late-twenties peak, how long each level takes) and what the paper says added. Review record:
  `docs/citation-reviews/strength-standards-explained.md`. A test keeps the engine's cut-offs equal to a
  separately typed copy of Table 1.

### v2.36.0 — DOTS: what is a good score, and what USA Powerlifting actually says

- **Where your score sits among competitors.** Each full-power result now says where its DOTS and IPF GL
  fall among lifters of the same sex and equipment who competed in the five years to 18 October 2026 —
  168,218 men and 81,382 women in classic meets, 21,735 and 5,559 equipped — from OpenPowerlifting's
  public-domain meet results, each lifter counted once at their best. The line says plainly that these are
  competitors, not everyone who lifts. Bench-only gets no line, since the data is full power.
- **"What is a good DOTS score?"** A chart after the calculator gives the 5th to 95th percentiles of DOTS
  and IPF GL for each group, with the counts and how little the drug-tested-only figures differ (except for
  equipped women). The *Wilks is obsolete* article gains the same tables.
- **How it's calculated:** the DOTS and GL arithmetic with the reader's own numbers.
- **DOTS above 210 kg (men) or 150 kg (women)** is still scored at the limit — every one of OpenPowerlifting's
  6,444 such published scores is computed that way — and the calculator now says so when it applies.
- **Corrected against USA Powerlifting's rulebook (v2026.2):** it uses DOTS to break ties in team placings
  at national championships, not to "score" lifters; masters divisions end at 109. The article's
  age-coefficient figures, which cited documents never in its references, are cut to one paragraph. The
  unsourced claim that USPA, WRPF and others adopted DOTS is removed everywhere, and a test keeps it out.
- **Reproducible:** `scripts/opl-percentiles.mjs` produced `src/data/opl-percentiles.json` from the
  OpenPowerlifting file; re-run it to refresh. Tests check the calculator, chart, guide and article against
  that file. Review record: `docs/citation-reviews/powerlifting-scoring-explained.md`.
- The page links the article under its introduction; the result is computed in `powerliftingResult()`
  (CONVENTIONS §21).

### v2.35.1 — DOTS calculator: uncited bands and misleading bars removed

- **No more DOTS bands.** Every result was labelled from Beginner (under 200) to World class (525 and
  over), with the same cut-offs for men and women and no published source. The label, the "Band" figure and
  the guide's note on bands are gone; `dotsBand()` and `DOTS_BANDS` are removed from the engine, and a test
  keeps them out.
- **No more cross-scale bars.** The bars drew DOTS, IPF GL and Wilks against one maximum, so a GL of 72
  looked a fifth the size of a DOTS of 352 — exactly the comparison the page says never to make. Each score
  keeps its number and note.
- **Pound bodyweights over 320 accepted.** The DOTS and Strength Standards calculators set their bodyweight
  limits by testing for an `'imperial'` unit they never offer (they use kg/lb), so pounds got the kilogram
  limits and a 330 lb lifter was told he was out of range. Limits are now 55–705 lb (25–320 kg).
  `qa:calculators` now fails any calculator that compares its units to one it does not offer.
- **Title and description** lead with what people search for: "DOTS Calculator — IPF GL Points & Wilks
  Score". The result's note now names who uses DOTS instead of "most federations". The figures under the
  result show the category (classic or equipped, full power or bench) in the place the band used to be,
  since IPF GL depends on it.
- **Not changed yet:** DOTS outside its 40–210 kg (men) / 40–150 kg (women) range is still scored at the
  nearest limit. Whether the formula's definition clamps or excludes those bodyweights needs a source first.

### v2.35.0 — FFMI: where you fall among adults of your sex and age

- **Every FFMI result now says where it sits** among adults of the same sex and age group, from Schutz et
  al. 2002 (5,635 apparently healthy adults in Switzerland, Table 2): "between the 50th and 75th percentiles",
  "above the 95th", and so on — the reported percentiles either side, never an interpolated one. Women are
  read against women's values. A neutral scale marks the 5th, 25th, 50th, 75th and 95th percentiles. The line
  says the sample is the general population, measured by bioelectrical impedance, not people who train.
- **Plain FFMI, not height-adjusted**, is what the table describes, so that is the figure compared; a test
  enforces it.
- **An FFMI chart** for men and women by age group follows the calculator, and the *FFMI explained* article
  shows the same two tables in place of the informal bands it used to describe. A test keeps the article's
  numbers equal to the engine's.
- **"How it's calculated"** under each result shows the arithmetic with the reader's own numbers, including
  Kouri's 6.3 × (1.80 − height) adjustment.
- **The page** now links *FFMI explained* under its introduction, and its description mentions men, women and
  the percentiles.
- **Engine:** the FFMI result is computed in `ffmiResult()` (CONVENTIONS §21), not the component; the table
  lives in `src/engine/body.js` with its source, the paper's age-range inconsistency and the plain-FFMI note.
  A second, separately typed copy in the tests must match it. Review record:
  `docs/citation-reviews/ffmi-explained.md`.
- **Corrected in the article:** "Three caveats" introduced two.
- **Article tables** had no spacing of their own, so at 360px the numbers ran together. They now get padding
  and rules like the Library tables, with the first column kept on one line. This also tidies the table in
  *Training volume: how many sets do you actually need*.

### v2.34.2 — FFMI results no longer labelled from informal men's bands

- **Fixed: the FFMI calculator labelled every result** "Below average", "Average", "Above average",
  "Excellent" or "Superior", from cut-offs at 18, 20, 22, 23 and 25 — informal figures for men that the site's
  own *FFMI explained* article could not source, and which took no account of sex, so women were read against
  men's figures. The label and the coloured scale built on the same bands are gone; the result shows FFMI, the
  figure normalised to 1.8 m, lean and fat mass, as before. The Body Fat calculator's FFMI line loses the label
  too (it also applied it to unnormalised FFMI). A sourced, sex-specific reference is planned next.
- **Corrected:** the engine credited the bands to Kouri et al. 1995, which supports only its observation that
  non-users among 157 male athletes reached "a well-defined limit of 25.0". A test now fails if a band function
  returns.
- **Said plainly:** the FFMI page's "What the number means" and the article's *Interpreting your value* and
  summary now say the bands are informal and for men; the page adds the Schutz 2002 medians for adults aged
  18–34 (18.9 men, 15.4 women).
- **Homepage title** now leads with the name — "The Stat Method — Evidence-Based Fitness & Nutrition Tools" —
  and the homepage's WebSite structured data names the site "The Stat Method", the name Google shows for it.

### v2.34.1 — Site search no longer leaks a fake link to crawlers

- **Fixed:** the site search built its result list from an HTML template string inside the page's inline
  script. Visitors never saw it, but crawlers read the script as text, took the template's link attribute for
  a real address, and requested it under every page — about 20 of the 552 not-found errors in the Cloudflare
  log of October, under 14 different pages. The results are now built with DOM methods; titles and
  descriptions are set as text, so no hand-written escaping is needed. Search looks and works as before:
  same results, arrow keys, Enter and the empty state, checked in a browser at 360px and 1280px in both themes.
- **Prevented:** `npm run check:placeholders` (part of `qa:release`) now fails if any built page contains a
  JavaScript template left in an attribute.
- The rest of those errors were bots probing for software the site doesn't run (WordPress, `.env` files);
  nothing to fix.

### v2.34.0 — Library references say how far they were checked

- **Every reference on a Library page now carries a label**, as articles' references do:
  - **✓ Checked against the original** — the source was opened and the page checked against it. That is
    each nutrient's fact sheet or National Academies report (the source of every value on the page),
    chloride's second report, and every study on the exercise pages (61 references).
  - **Cited by the fact sheet** — a study the NIH fact sheet cites, reported as the fact sheet summarises
    it; we did not open it (20 references, on the calcium, iron, magnesium and vitamin B12 pages).
  - **Not yet checked** — vitamin D's references 2 to 9: there is no record of where they came from or that
    they were read. They stay marked until they are.
- **Required, never defaulted.** The label comes from a `status` field every Library reference must set;
  tests require reference 1 to be checked, every exercise source to be checked, and forbid "cited by the
  fact sheet" on a page whose source is a report. `docs/LIBRARY-WORKFLOW.md` and
  `docs/EXERCISE-WORKFLOW.md` say when to use each.
- **Fixed: the articles' green "Checked against the original" was hard to read in dark mode** — 3.87:1
  against the 4.5:1 minimum. Its dark colours had been removed when the site had no dark theme; they are
  back, from the site's palette, for all three labels.

### v2.33.1 — Licensing statements made consistent

- **`LICENSE-CONTENT` now names the Library.** Everything under `src/content/nutrients/` and
  `src/content/exercises/` — prose, notes, food-source selections, evidence summaries, reference lists,
  and their selection and arrangement — is covered alongside the articles. Until now only articles were
  listed.
- **Facts stay free.** A new section says the official intake values and the findings of cited studies are
  facts anyone may use; the licence covers only our wording, selection and arrangement.
- **Corrected:** `LICENSE-CONTENT` described the AGPL-3.0 as a "permissive" licence. It is copyleft; the
  sentence now names the licence and says it covers the code, not the writing.
- **AI training, stated plainly:** the restriction now reads "train an AI model, or include it in a dataset
  built to train one". Its scope is unchanged; search and AI tools that quote and link to the site are not
  restricted.
- **Corrected:** the README's Licence section pointed to "the Licence section above", which does not
  exist. It now states the split itself.
- **Terms of use** now say the code (calculators, templates, build scripts) is AGPL-3.0, and the writing,
  including the Library, is copyrighted and not covered by it. `CONTRIBUTING.md` lists Library pages among
  the all-rights-reserved material. `LICENSE`, the About page and the trust block are unchanged.

### v2.33.0 — Red warning bars where a risk is easy to miss

From an audit of every nutrient, article, exercise and calculator for risks a reader could miss. The bar
stays rare: eight of twenty-nine nutrient pages now carry one, and two calculators.

- **Four nutrient pages gain a red bar**, each repeating what the page already says from its NIH fact
  sheet, at the top of the upper-limit section:
  - **Iodine:** people with autoimmune thyroid disease may be harmed by amounts safe for others, and
    high-dose iodine with antithyroid medicine can cause hypothyroidism.
  - **Vitamin A:** above the limit, preformed vitamin A can cause birth defects; experts advise against
    supplements over 3,000 mcg RAE a day in pregnancy or while breastfeeding, and one serving of beef liver
    provides more than twice the limit.
  - **Iron:** accidental overdose of iron supplements is a leading cause of fatal poisoning in children
    under 6.
  - **Vitamin E:** with warfarin or another blood thinner, large doses can raise the risk of bleeding, well
    below the upper limit.
- **Heart Rate Zones** now says that beta-blockers slow the heart, so zones from age may not fit, and a
  doctor can help set a target heart rate (American Heart Association). The *heart rate zones* article
  says the same, with the source added and checked.
- **Protein Target** now says its range was not set for people with kidney disease: some need a moderate
  amount, people on dialysis may need more, and the amount is one to set with a dietitian or doctor (NIDDK).
  The *protein* article adds the same paragraph and source, and now says overshooting protein is fairly
  harmless *in healthy adults*.
- Both calculator bars sit inside the results, so a refused result shows neither the numbers nor the bar.
  No new options were added to either form.
- Considered and left without a bar, with the reasons in the audit: zinc, chromium, selenium and the other
  nutrients; the creatine and caffeine articles, which already state their cautions in the text and Key
  takeaways; and the exercise pages.

### v2.32.1 — No waist, no waist-to-height ratio

- **Fixed: a waist-to-height ratio of 0.00 for a waist nobody entered.** With the waist field empty, the
  Baseline showed "Waist-to-height 0.00", and Healthy Weight, once its waist was cleared, showed
  "0.00 — Below range — Lower than the typical healthy band". The engine divided a missing measurement by
  height, which JavaScript treats as 0. It now returns no ratio and no band unless both waist and height are
  entered. Healthy Weight shows "—" and asks for a waist; the Baseline leaves the ratio out, as it was meant
  to. Copy results and Save as PDF no longer carry the false figure.
- **Tests:** engine tests across 324 combinations of people and missing values, for Healthy Weight and the
  Baseline. The browser refusal check (`npm run qa:refusals`) now also clears the waist field on both tools
  and confirms no ratio or band appears, and that one still does when a waist is entered. Both checks fail on
  v2.32.0.
- **README:** the Baseline section now shows its screenshot, retaken without the 0.00, and Caffeine Half-Life
  has a section of its own. It was the one calculator the tour left out.

### v2.32.0 — Library: sodium and chloride; every vitamin and mineral is in

- **Sodium and chloride are live** at `/library/minerals/`, checked by the maintainer on 2026-10-18. The
  Library now covers twenty-nine nutrients: every vitamin and mineral with official U.S. intake values.
- **Where NIH has no fact sheet, the page says where its values come from instead.** Sodium's come from
  the National Academies' 2019 report *Dietary Reference Intakes for Sodium and Potassium*, chloride's from
  the 2005 report that set them; each page names the report, its year and the chapters read, and the
  Library index says so too. A test allows a report as the source only for these two.
- **Sodium's 2,300 mg is shown as what it is.** It is a Chronic Disease Risk Reduction Intake — the
  level above which eating less is expected to lower the risk of heart disease — not an upper limit, so
  it has its own table, and a red bar explains that "no upper limit" does not mean more is harmless.
- **Pages without a per-serving food table** quote what their source says about where the nutrient comes
  from, and say why there is no chart.

### v2.31.0 — Library: the last six minerals

- **Six minerals are live** at `/library/minerals/`: potassium, phosphorus, chromium, fluoride, manganese and
  molybdenum, each from its NIH Office of Dietary Supplements Health Professional fact sheet alone and checked
  against it by the maintainer on 2026-10-18. The Library now covers twenty-seven nutrients: every vitamin and
  every mineral with an NIH fact sheet.
- **Potassium has no upper limit, and its page says that does not mean safe for everyone.** A red bar warns that
  with kidney disease, an ACE inhibitor or a potassium-sparing diuretic, even amounts below the recommended
  intake can raise blood potassium dangerously.
- **Chromium's page states the dispute over whether it is essential.** Its U.S. intake dates from 2001; the
  European Food Safety Authority concluded in 2014 that there is no convincing evidence it is essential.
- **Where a sheet does not say what its limit covers, the page says so.** The manganese and molybdenum sheets
  never say whether food counts toward the upper limit.
- **Amounts print with up to two decimals**, as the fact sheets do — the low end of tea's fluoride, 0.07 mg a
  cup, had rounded to 0.1. Every previously published page renders exactly as before.

### v2.30.0 — Library: zinc, copper, iodine and selenium

- **Four minerals are live** at `/library/minerals/`: zinc, copper, iodine and selenium, each from its NIH Office
  of Dietary Supplements Health Professional fact sheet alone and checked against it by the maintainer on
  2026-10-18. The Library now covers twenty-one nutrients.
- **Where one serving passes the limit, the page says so.** A 3-ounce serving of beef liver has more copper
  than the adult upper limit, and an ounce of Brazil nuts more selenium — the selenium sheet itself warns
  that Brazil nuts eaten regularly could cause toxicity.
- **Where official limits disagree, both are shown.** Selenium's U.S. upper limit is 400 mcg a day and the
  European Food Safety Authority's 255 mcg; for iodine in pregnancy, the World Health Organization recommends
  250 mcg against the U.S. 220 mcg.

### v2.29.0 — Library: vitamin C and the last four B vitamins; every vitamin is in

- **Five vitamins are live** at `/library/vitamins/`: vitamin C, thiamin, riboflavin, pantothenic acid and
  biotin, each from its NIH Office of Dietary Supplements Health Professional fact sheet alone and checked
  against it by the maintainer on 2026-10-18. Every vitamin now has a page; the Library covers seventeen
  nutrients.
- **Biotin carries the second warning bar.** It has no upper limit, but high doses can make blood tests —
  thyroid tests and troponin, a test for heart attack — read falsely high or low, and the FDA reports a death
  after a falsely low troponin result. The bar says so at the top of the upper-limit section.
- **Vitamin C states its adjustment for smokers.** Its fact sheet gives people who smoke a separate,
  higher requirement (35 mg a day more); the page shows it directly beneath the intake table.
- **`qa:release` no longer leaves a server running.** Astro 7 runs `astro preview` in the background, out of
  reach of the smoke test's kill, so the preview kept port 4321 after a release and a following `npm run dev`
  moved to 4322. `scripts/smoke-qa.mjs` now also runs `astro preview stop`.

### v2.28.0 — Library: vitamin E, vitamin B6 and choline; a warning where no limit is set

- **Three nutrients are live**, each from its NIH Office of Dietary Supplements Health Professional fact
  sheet alone and checked against it by the maintainer on 2026-10-18: vitamin E and vitamin B6 at
  `/library/vitamins/`, and choline at `/library/other-nutrients/`. The Library now covers twelve nutrients.
- **A third section, Other nutrients.** Choline's fact sheet calls it an essential nutrient, not a vitamin,
  so it is filed under a kind of its own (`kind: other`) rather than a label its source does not give it. Like
  the others, the section appears only once something in it is published.
- **Vitamin K's page now warns where a reader looks first.** Its summary says the upper limit is "None set";
  a new optional `ul.warning` puts a red bar at the top of the upper-limit section saying that this does not
  make changing vitamin K intake safe for anyone taking warfarin or a similar blood thinner.
- **Where official limits disagree, the page says so.** Vitamin B6's U.S. upper limit is 100 mg a day; its
  fact sheet reports that the European Food Safety Authority set 12 mg in 2023, and the page shows both.

### v2.27.0 — Library: vitamin A, folate, niacin and vitamin K

- **Four vitamins are live** at `/library/vitamins/`: vitamin A, folate, niacin and vitamin K, each drawn
  from its NIH Office of Dietary Supplements Health Professional fact sheet alone, and checked against it
  by the maintainer on 2026-10-18. The Library now covers nine nutrients.
- **Each table is printed in its own unit.** Vitamin A's recommended amount is in mcg RAE, folate's in
  mcg DFE and niacin's in mg NE, while their upper limits are in plain mcg or mg — not the same measure.
  New optional fields `intake.unitLabel` and `sources.unitLabel` (`src/data/units.js`) carry the fact
  sheet's label to the tables, summary boxes and chart; niacin's food table is plain mg, because it
  leaves out tryptophan. A label must begin with the file's unit and cannot be combined with a second
  unit such as IU. The five earlier nutrients render exactly as before.
- **Three cases the template had not yet shown.** Vitamin A's limit covers preformed vitamin A only, not
  beta-carotene — the first use of `appliesTo: preformed` — and the page notes that one serving of beef
  liver is more than twice it. Folate's limit covers folic acid from supplements and fortified foods;
  niacin's covers supplemental niacin, and the page says no more than its fact sheet does. Vitamin K has
  no upper limit, and its page says that this does not make changing intake safe for anyone taking
  warfarin.

### v2.26.0 — Exercise library: arms published, with four exercises

- **Four arm exercises are live** at `/library/exercises/`: preacher curl, incline curl, overhead triceps
  extension and triceps pushdown. The maintainer reviewed them on 2026-10-16; the review is signed in
  `docs/citation-reviews/exercises-arms.md`.
- **The first group drafted from sources supplied through PubMed.** The AI session cannot get past PubMed's
  bot check or journal paywalls; the maintainer fetched the papers through UCSD and attached them.
  `docs/EXERCISE-WORKFLOW.md` records that a supplied PDF counts as read, and each record says whether it was
  the full paper or only its abstract page.
- **Each page is comparative, because each trial was.** The overhead extension grew the triceps about 1.4
  times as much as the pushdown in the same people; the preacher and incline curls grew opposite ends of
  the biceps. The incline curl rests on its trial's abstract only — the full text could not be obtained —
  and the page says what that leaves out.

### v2.25.1 — Exercise pages checked against sources supplied through PubMed

- **The stiff-leg deadlift and Nordic curl pages now cite the published trial** (J Strength Cond Res
  2025;39(9):924–932) instead of its preprint. Its abstract confirms the hypertrophy figures the pages use,
  describes the participants as resistance-untrained (the preprint said familiar with training), and does not
  report the one-rep-maximum gains or the control group's figure, so those are removed rather than left
  resting on the preprint.
- **The pull-up page gives the trial's starting point**: the strength-trained men could already do about
  sixteen pull-ups — a figure that had been too garbled to use where it was first read.
- Both review records say what changed and why. One supplied paper was read and not used for rows: its
  seated-row gain came from blood-flow-restriction training.

### v2.25.0 — Exercise library: shoulders published, with one exercise

- **The lateral raise is live** at `/library/exercises/`, as the shoulders group's only entry, with dumbbell
  and cable as one exercise: the trial behind it compared the two and found them equal. The maintainer
  reviewed it on 2026-10-16; the review is signed in `docs/citation-reviews/exercises-shoulders.md`.
- **One, not five.** No training study or review was found for the overhead press, machine shoulder press or
  any rear-delt exercise — only single-session EMG comparisons, which the inclusion rule does not accept. The
  page states its group's count and why. Shoulders and back are queued for a re-search with full PubMed
  access.

### v2.24.0 — Exercise library: hamstrings and glutes published

- **Five hamstring and glute exercises are live** at `/library/exercises/`: hip thrust, seated leg curl, lying
  leg curl, Nordic hamstring curl and stiff-leg deadlift. The maintainer reviewed them on 2026-10-16; the review
  is signed in `docs/citation-reviews/exercises-hamstrings-glutes.md`. They appear in the Library index, the
  sitemap and site search automatically.
- **The best-supported group so far.** Every entry rests on trials that measured muscle size (MRI, or 3D
  ultrasound), and four of the five trials had a group that did not train. The pages say where the evidence is
  narrower than it sounds: the hip thrust matched the back squat for glute growth rather than beating it, and
  two of that trial's authors sell exercise products; the seated curl's second trial used a close relative of
  the machine.
- **One source is cited as a preprint.** The Nordic-versus-stiff-leg-deadlift trial was read in full on
  medRxiv; its peer-reviewed version (J Strength Cond Res) could not be opened, so the pages say their figures
  come from the preprint. To be swapped when the published version can be checked.

### v2.23.0 — Exercise library: the back published, with three exercises

- **Three back exercises are live** at `/library/exercises/`: lat pulldown, pull-up and seated cable row. The
  maintainer reviewed them on 2026-10-15; the review is signed in `docs/citation-reviews/exercises-back.md`.
  They appear in the Library index, the sitemap and site search automatically.
- **Three, not five, on purpose.** No training study or review was found for the barbell row, dumbbell row or
  inverted row, so they are not listed; the inclusion rule is never relaxed to fill a group. The seated cable
  row's one trial trained it alongside the pulldown, and its page says so. The record lists every source
  considered and why it was not used; PubMed was unreachable, so the rows should be re-searched later.
- **Pages state each group's real count.** The Exercises page said "five well-supported choices for each
  muscle group" and every exercise page "these are five"; both now say up to five, and a short group's
  pages say why it is short. `docs/EXERCISE-WORKFLOW.md` records the rule.

### v2.22.2 — Homepage headline no longer runs into the calculator preview

- **"Show the work." now fits its column on desktop.** The line is set not to wrap, so its orange
  underline stays whole; at 98px it ran 115px into the calculator preview at every width from 1280px up
  (56px at 1024px), covering the activity-level field. On two-column layouts the headline is now sized to
  its own column, about 70px, ending where the rule above it ends. It clears the preview at every width
  tested from 982 to 1920px. Phones and tablets, where the columns stack, are unchanged.
- **Nothing else moved.** Every built page was screenshotted before and after at 1440 light, 1100 dark,
  820 light and 390 dark. Only the homepage differs, and only at the two desktop widths.

### v2.22.1 — Unused CSS removed; the stylesheet stays one file

- **About 6 KB of CSS that styled nothing on the site is gone**, about 65 rules, mostly from
  designs that were replaced: the original homepage hero and its quick calculator, an old newsletter form, the
  earlier featured-tools list, and affiliate labels on resources that have none. The shipped stylesheet goes
  from 103.1 KB to 97.0 KB (18.3 to 17.4 KB compressed).
- **Every page looks exactly as it did.** All 76 built pages produce the same HTML apart from the stylesheet's
  file name, and each was screenshotted before and after at four widths in light and dark (1280 light, 390 dark,
  1440 dark, 820 light). The two sets match pixel for pixel.
- **The stylesheet was not split per page type.** Measured, a page uses 7–23% of the rules. But the file is
  18 KB compressed and cached after the first visit, so splitting would save a first-time visitor a few
  kilobytes. It would also make each later page type fetch its own file, and the file's override order would
  become something the build decides rather than something you can read top to bottom. Not worth it at this size.

### v2.22.0 — Calculators run on Preact: about 80% less JavaScript

- **Every calculator page now loads about 51–56 KB of JavaScript instead of about 246–252 KB** (22–24 KB compressed,
  from about 81 KB). The interactive islands moved from React 19 to Preact 10 through its React-compatibility
  layer; the components are unchanged and still written as React (CONVENTIONS §27). Article pages still load
  none until a calculator scrolls into view.
- **Verified by behaviour, not just by build.** All 20 calculators were driven through the same script under
  React and under Preact — defaults, typed values, cleared fields, toggles and selects, 140 states — and every
  visible result matched exactly, with no console errors. Refusals, the Copy and Save buttons, the article-embedded
  calculator, and the dev preview were checked separately.
- `@astrojs/react`, `react` and `react-dom` are removed; `@astrojs/preact` 6.0.6 and `preact` 10.29.8 added.
  Tests resolve `react` to Preact too, so the component test renders with what visitors run. `npm audit` clean.

### v2.21.3 — Warmer key takeaways: the last nine articles; summaries can no longer split a sentence

- **The takeaway box on the remaining nine articles is rewritten** — protein, creatine, tracking without a scale,
  body fat, FFMI, what should I weigh, sleep, caffeine and training frequency — completing the pass across all 22.
  Wording changed, claims did not; mapped in `docs/takeaways-review.md`.
- **Boxes brought back in line with their articles.** Tracking without a scale repeated the "fifty percent"
  under-reporting figure its own article debunks; what-should-I-weigh said the formulas were all for drug dosing,
  where the article says drug dosing and diabetic diet planning; creatine's box overstated one trial as several.
- **Fixed: the protein article split the word "competitors" around a summary box.** Whole again.
- **`npm run qa:articles` now fails if a summary box interrupts a sentence**, the bug behind both this and the
  TDEE fix in v2.21.2. It catches both when run against the earlier files.

### v2.21.2 — Warmer key takeaways: the cardio and energy articles

- **The takeaway box on six more articles is rewritten in the warmer, plainer voice**: calorie burn, race-time
  prediction, heart-rate zones, TDEE, the 3,500-calorie rule and macro split. Wording changed, claims did not;
  each point is mapped to its article section in `docs/takeaways-review.md`.
- **Three statements in the boxes said more than their articles, and now match them**: the 3,500-calorie box
  put a six-month figure over a year; the heart-rate box said easy volume supplies most of the benefit, where the
  article says most training volume is easy; and its closing line credited perceived effort, which the article
  never discusses.
- **Fixed: a sentence on the TDEE article was split in two by a summary box** ("give you a [summary] starting
  point"). The sentence is whole again and each summary closes its own section. Structure only; no wording
  changed beyond "the calculator below" becoming "the calculator here" now that the box follows it.

### v2.21.1 — Warmer key takeaways: the strength-training articles

- **The takeaway box on seven articles is rewritten to read warmer and plainer**: warming up, one-rep max,
  RPE, strength standards, powerlifting scoring, training volume and progressive overload. Speaking to the
  reader, leading with what to do, plain words; the numbers stay. Wording changed, claims did not: every
  point restates its article's body, mapped section by section in `docs/takeaways-review.md`.
- **Three takeaways said more than their articles do, and now match them.** The one-rep-max box called the
  formulas "curve fits to population data" where the article shows most began as coaches' charts; the RPE box
  said novices underestimate their reps in reserve where the article reports no established effect of
  experience; the strength-standards box claimed a table says nothing about "how long you have trained",
  which the article never says.
- **Two body sentences that contradicted their own articles are corrected** — the one-rep-max formulas'
  origin, and the RPE section summary about novices — listed separately in the review record.

### v2.21.0 — Resources: workout and run logging, DEXA providers, meal-prep equipment

- **Seven additions to Resources.** Hevy and Strava under Tracking & data; BodySpec and DexaFit, for DEXA
  scans and (at DexaFit) measured VO2 max and resting metabolic rate, under Testing & clinical services;
  glass meal-prep containers, portion-control containers and a pressure cooker under Equipment. Each
  entry's facts come from the provider's own pages, checked 2026-10-14; the review, with what was left out
  and why, is in `docs/resources-review.md`. None is an affiliate link.
- **Fixed: Equipment was labelled "Contains affiliate links", and its items "Affiliate", with no links and
  no affiliate relationship.** Both labels are gone. Affiliate links, if any are added, will go through a
  component that adds the disclosure itself.

### v2.20.0 — Share cards for every page; dependency security updates

- **Every article, calculator and Library entry now has its own share card**, so a link posted on X,
  Reddit, iMessage or Slack shows that page's title instead of the same site-wide image. Articles carry their
  category and, when every reference has been checked, "All N citations checked"; calculators say "No
  account · inputs stay local"; nutrients "Values from the NIH fact sheet"; exercises "Chosen on training
  studies". Every word comes from the page's own data (`src/og/pages.js`). Pages without a card of their own
  keep the site-wide one, which looks as before.
- **Cards are drawn from the site's own fonts**, converted to outlines with `opentype.js` (`src/og/card.js`),
  so they look the same whichever machine builds them, and titles wrap on real glyph widths. A title too long
  for three lines fails the build; a subtitle that does not fit is left off rather than cut short.
- **`npm run build` no longer modifies a committed file.** The cards, `/og-default.png` included, are
  generated into `dist/`; `public/og-default.png` and `scripts/make-og-image.mjs` are gone.
- **Security: `npm audit` is clean.** Advisories against sharp (its librsvg, which renders these cards),
  http-cache-semantics (now patched; CONVENTIONS §9 had been waiting for this), source-map-js and smol-toml,
  fixed by a plain `npm audit fix`: patch versions only, astro unchanged at 7.3.3.

### v2.19.1 — Hand Portions on the engine; icons; previews named by slug

- **Hand Portions now calls the engine for its macros** (`handPortionsResult()` in `src/engine/results.js`),
  the Macro Calculator's own calculation in grams mode, instead of repeating it in the component. A new test
  sweeps 5,040 input combinations against the old calculation, copied verbatim: identical grams, calorie
  targets and refusals for every valid input. One deliberate change: a blank age now shows "Enter your
  details", where the tool used to assume an age of 30 and show a result nobody's details produced.
- **The site no longer credits @jonam17 on X.** Every page's `twitter:creator` tag reused the GitHub handle,
  so share cards credited an X account the site does not own. Social handles now live in `SOCIAL` in
  `src/site.config.js`, empty until an account exists; an empty handle emits nothing.
- **`/favicon.ico` and `/apple-touch-icon.png`**, generated from `favicon.svg` by `npm run favicons`. Older
  browsers, feed readers and crawlers request `/favicon.ico` regardless and were getting a 404; iPhones ignore
  SVG icons, so "Add to Home Screen" showed a screenshot of the page instead of the mark.
- **README previews are named by slug** (`docs/previews/tdee-calculator.webp`), so adding a tool never renames
  the others; `npm run previews` used to number them in registry order, which had drifted since the Baseline
  joined. All twenty regenerated, the Baseline's included, showing the current results panel.

### v2.19.0 — Training frequency and rest days article scheduled

- **"Training frequency and rest days" is reviewed and scheduled** for Sunday 2026-10-18, in the Progressive
  Overload cluster. It treats how often to train a muscle and how much rest training needs as one question:
  frequency makes little difference to muscle growth once weekly sets are matched, practising a lift more
  often helps strength with diminishing returns, and recovery depends mostly on how close sets go to failure.
  It links to the training volume article rather than repeating it. Eight references, all checked against
  the originals; the maintainer's review is signed in `docs/citation-reviews/training-frequency-and-rest-days.md`,
  which also records the four papers that could be read only as abstracts and the claims limited to match.
- **Two paper charts** recreate Grgic et al. (2018): strength gains by weekly frequency across all studies, and
  in the seven studies that matched volume, on one scale so the difference shows. Captions are computed from
  the rows.
- **Fixed: two time-zone slips, both invisible on the live site.** `npm run citations -- complete` stamped the
  UTC date, so a verification finished after 5 pm Pacific (4 pm in winter) was dated the next day; it now uses
  the local calendar date. And article dates — the byline, the cards, the changelog list and the preview
  banner — were formatted in the build machine's time zone. Cloudflare builds in UTC, so the live site was
  right, but `npm run dev` on a Pacific machine showed every article a day early ("Scheduled for October 17"
  for an article dated the 18th). They now format in UTC, as the Library pages already did.

### v2.18.0 — Exercise library: the chest published

- **Five chest exercises are live** at `/library/exercises/`: barbell bench press, dumbbell bench press, push-up,
  Smith machine incline press and pec deck. The maintainer reviewed them on 2026-10-08; the review is signed in
  `docs/citation-reviews/exercises-chest.md`. They appear in the Library index, the sitemap and site search
  automatically, as the quadriceps did.
- **Exercise page titles now follow the nutrient pages'** — "Pec deck — Library — The Stat Method". The
  extra "Exercises" segment pushed the Smith machine incline press title to 67 characters, past the 65 at
  which search results cut titles off; the audit caught it.

### v2.17.0 — Exercise library (drafts): the chest

- **Second group, as drafts: chest** — barbell bench press, dumbbell bench press, push-up, Smith machine incline
  press and pec deck, across barbell, dumbbells, body weight or band, and machines. Each rests on a training
  study, with its population stated and, where a trial measured only strength, that said too. The one trial of
  muscle size in experienced lifters (Gavanda 2026) backs the barbell bench press; the incline entry is named
  for the Smith machine because every press in its trial was done on one.
- Review record: `docs/citation-reviews/exercises-chest.md`, including the studies considered and left out — one
  not yet published, one whose abstract and methods describe different participants. Visible only in
  `npm run dev` until reviewed.

### v2.16.0 — Exercise library: the quadriceps published

- **Five quadriceps exercises are live** at `/library/exercises/`: barbell back squat, leg press, leg
  extension, Bulgarian split squat and Smith machine squat. The maintainer reviewed them on 2026-10-06; the
  review is signed in `docs/citation-reviews/exercises-quadriceps.md`.
- **The Exercises section appears in the Library index, the sitemap and site search** now that it has
  entries — search previously listed only nutrients, and would have missed the new pages. The Library tab
  and the index's sitemap entry are now decided by nutrients *or* exercises, read from the files as before.
- **The Library index no longer implies that every page comes from the NIH.** It now says the exercise
  pages have no official source to copy, so each claim on them is cited to a study and labelled by kind.

### v2.15.0 — Exercise library (drafts): the method, and the quadriceps

- **A third Library section, Exercises**, at `/library/exercises/`: five well-supported choices per muscle
  group — framed as that, not a ranked top five. Each page gives the muscles and equipment, why the exercise
  is here, the evidence with each item labelled by kind (training study, review, muscle-length study, EMG),
  how to do it, alternatives, and its weight-step band in the Progressive Overload Calculator, with a link.
- **The inclusion rule is tested:** an exercise is listed only on a training study or review — never on EMG
  alone, which shows activation during a set rather than growth or strength over weeks.
  `src/engine/__tests__/exercises.test.js` (38 tests) also checks every citation, alternative, equipment
  type and calculator class, and caps each group at five.
- **First group, as drafts: quadriceps** — barbell back squat, leg press, leg extension, Bulgarian split squat
  and Smith machine squat, each resting on a training study, with what each study did not measure stated.
  Review record: `docs/citation-reviews/exercises-quadriceps.md`. Visible only in `npm run dev` until
  reviewed; the section and its pages are built only once an exercise is published.
- `docs/EXERCISE-WORKFLOW.md`: how a muscle group is added, written to be followed cold.

### v2.14.0 — Progressive overload article scheduled; local preview; links that wait for their article

- **"Progressive overload: how to keep making progress" is reviewed and scheduled** for Sunday
  2026-10-11. The maintainer's review is recorded in its citation review, and `draft: true` is gone; it
  appears at that day's 10:00 UTC rebuild. The training volume article now links to it.
- **Links to articles that are not live yet render as plain text**, and become links by themselves on
  the target's date (`src/plugins/rehype-scheduled-links.mjs`). So the training volume article's new
  link reads as ordinary text until the 11th, and no published page links to a 404. It relies on every
  build clearing Astro's render cache first, which `npm run build` already does.
- **Local preview of drafts and scheduled articles.** `npm run dev` now shows them, with a banner saying
  "Draft — not published" or "Scheduled for…", so reviewing no longer means editing dates. Every
  `npm run build`, including the deploy, still shows only published articles — the same rule, one
  function (`isVisible()` in `src/data/publishing.js`), with preview on only in development. The Library
  already worked this way for draft nutrients.
- `docs/ARTICLE-WORKFLOW.md` step 5: the maintainer reviews in local preview and says so; the drafting
  session then signs the record, removes the draft line, adds any held-back links, updates the backlog
  and prepares the release. Step 6 notes that GitHub's scheduled runs can start late.

### v2.13.0 — Progressive Overload Calculator

- **New calculator: Progressive Overload** (`/tools/progressive-overload/`). From one session — load,
  reps per set, reps in reserve, technique, pain, the smallest weight jump available, and optionally
  last session's reps — it returns one decision: increase the load, add reps, hold, or reduce, with a
  confidence grade, the reasons, and every step of the calculation ("Show the work").
  - Decided in a fixed order — pain, technique, reps, reps in reserve, last session, exercise type,
    equipment — so nothing later overrides something earlier. Severe pain computes nothing; mild or
    moderate pain and degraded technique hold the load.
  - The weight step is the smallest available that lands in a band for the exercise type (2.5–5%
    compound, 2–5% isolation, 1–2.5% small isolation), within ACSM's 2–10% guidance and its advice to
    go lower on small-muscle exercises. When even one step is too big, it keeps adding reps until every
    set goes two past the top of the range, then allows the jump.
  - Nothing is stored: last session is typed in each time, consistent with the privacy policy.
  - Engine in `src/engine/overload.js`, reusing the Epley formula from the One-Rep Max calculator; 53
    tests including property sweeps (pain never raises the load; unit conversion never changes the
    decision; more reps never make the decision worse). Severe and moderate pain are checked in the
    browser by `qa:refusals`.
- **New article, as a draft:** "Progressive overload: how to keep making progress", dated 2026-10-11,
  with its citations verified and a review record in `docs/citation-reviews/`. It stays `draft: true`
  until the maintainer has reviewed them.
- The calculator's specification cited six sources; verification replaced ACSM 2002 with the 2009
  stand that superseded it (restoring two conditions the spec had dropped from the 2–10% rule), added
  the authors of a review cited without them, and added Plotkin 2022 and Halperin 2022.
- The training volume article now links to the calculator. Its link to the new article follows when
  that article publishes, so no live page links to a draft.
- `qa:calculators` expects 20 live tools.

### v2.12.1 — Mobile and performance audit

Measured in a real browser — every page at eight widths, the header at every width from 300 to 1500px with
mouse and touch, and Lighthouse's mobile simulation before and after.

- **No page scrolls sideways at any width.** Every page did at 300–336px, 762–864px (every iPad in portrait)
  and 1102–1236px (iPad landscape, small laptops): the header ran out of room. The menu now replaces the link
  row up to 920px, the Search/Auto labels appear from 1281px, and on the narrowest phones the theme toggle
  (below 401px) and search icon (below 360px) move into the menu. The header icons sit beside Menu.
- **Touch targets are 44px on touch screens** — header and menu controls, footer links, calculator toggles
  and buttons, "Method & sources" panels, link lists and breadcrumbs. Applied only for `pointer: coarse`, so
  desktop is unchanged; text-style links keep their look and get an invisible hit area, checked not to
  overlap anything.
- **Text no longer jumps when fonts load.** Metric-matched fallback fonts (Arial and Courier New resized to
  each web font's measurements) mean the swap changes letterforms, not layout. Caffeine-and-sleep's layout
  shift (CLS) went from 0.155 to 0.003; the homepage from 0.067 to 0.003. Preloading the fonts was tested and
  made load times worse, so it is not used — the stylesheet says why.
- **Accessibility 100 in Lighthouse on every page tested** (was 84–93): the search button has an accessible
  name when only its icon shows; footer headings no longer jump to `<h5>`; category colours have text
  variants that pass contrast in light and dark mode (red and teal also failed in dark mode); the macro
  bar's labels and the TDEE cards' captions pass.
- Audit warnings cleared: shorter homepage and articles-index titles; Baseline's description under 165
  characters; its form sections are `h2`, so headings no longer skip from `h1` to `h3`.
- **`npm run audit` now checks every width and every touch target.** It sweeps the header from 320 to
  1440px with mouse and touch, and checks every control on every page at phone size. Run against v2.12.0 it
  reports 223 errors; against this release, none. Its alt-text check no longer flags `alt=""`, which is the
  correct markup for a decorative image.

### v2.12.0 — Mission wording; Cornucopia scorecards in Resources

- **The mission now ends "…instead of trusting it blindly"**, in the footer of every page and on About.
- **New Resources group, "Choosing what you buy"**, starting with the Cornucopia Institute's organic brand
  scorecards. Its caveat says what the scores measure — farming practices, from an advocacy group for
  small organic farms — and what they don't: nutrition.
- README: "AI / Maintainer handoff" is now "Maintainer handoff". Nothing in the repository linked to the
  old heading.
- **Correction to v2.11.0:** its entry says the training volume article stayed a draft. It was reviewed
  and published in that release — the tagged commit removed `draft: true`. Its review record now carries
  the maintainer's sign-off.

### v2.11.0 — Training volume article (draft); the drafting session verifies its citations

- **New article, as a draft:** "Training volume: how many sets do you actually need?" — the dose-response
  evidence for muscle size and strength, built on Schoenfeld 2017 and 2019 and the 2025 Pelland
  meta-regression. Two new paper charts from Schoenfeld 2019 (`volume-thigh-growth`,
  `volume-squat-strength`). Its five citations are verified and it stays `draft: true` until the maintainer
  has reviewed them; it is not visible on the site.
- **`npm run citations -- complete` did nothing on new articles.** It wrote `citationsVerified: full` only
  when the line was absent, but every scaffold from `new:article` starts with `citationsVerified: none` —
  so it reported success and left the article unverified, with no green "Checked against the original"
  badges. It now replaces the existing value and sets the date, and leaves an article already at `full`
  (and its date) untouched.
- **Citation verification is now part of drafting.** `docs/ARTICLE-WORKFLOW.md` step 4: the drafting
  session reads each paper, closes access gaps, checks every cited sentence, marks the references, runs
  `complete`, and writes a review record in `docs/citation-reviews/`. Step 5 is the maintainer's review of
  that record, and only the maintainer removes `draft: true`. The first record is for this article.
- `docs/citation-checklist.md` no longer repeats its closing sentence.

### v2.10.5 — The navigation fits on 360px phones

- **The navigation no longer overflows on narrow phones.** At its 20px minimum gaps the bar needs 372px,
  so below that it ran past the screen edge; at 360px it fitted by 1.6px, and GitHub's newer Chromium
  rendered it 2px wider, failing the phone check on every page. Below 420px the minimum gap is now 8px.
  The bar spreads spare width into those gaps, so phones 372px and wider look exactly as before
  (pixel-identical at 375, 390 and 414px). At 320px it still overflows, by 14px instead of 38px.
- **The homepage headline is slightly smaller on phones** (13.5vw instead of 14vw), so "Show the work."
  keeps clear of the right edge; it sat 7–9px from it.

### v2.10.4 — The release check works again; missing spaces on the legal pages

- **`npm run qa:smoke` passes again**, so `qa:release` can finish. Since v2.6.0 it had looked for a homepage
  button labelled "Run a calculation", renamed "Get your baseline" in that release, and failed every run.
  It now checks that the homepage's primary button leads to the tool marked `flagship` in
  `src/data/tools.js`, and that the page loads — by the button's role, not its wording.
- Fixing it uncovered two faults the failure had been hiding. The stale check crashed rather than failed,
  skipping the overflow and console-error checks after it; and on a pass, the script never exited, because
  stopping the preview server left the server itself running. Both fixed. The console check also no longer
  counts the test's own deliberate 404, or a favicon request that only happens when a plain file such as
  robots.txt is opened in a browser tab.
- **Seven places on Privacy and Advertising disclosure ran two words together**, such as "a cf_clearancecookie"
  and "See ouradvertising disclosure". The build drops a line break next to a link, code or emphasis
  tag, so wherever the source wrapped there, the space disappeared. Fixed in the source.
- **New check:** `npm run audit` fails when letters run into a link, code, bold or italic text with no
  space between them.

### v2.10.3 — Side margins on phones, on every page

- **Text no longer touches the screen edge on phones and tablets.** Below about 1,150px wide, articles,
  Library pages, the homepage hero and the text pages lost their side margin: `.section` (and
  `.hero-modern` on the homepage) set horizontal padding to 0, cancelling the gutter `.wrap` provides.
  Both now set vertical padding only. On desktop, those pages' content column now lines up with the
  navigation and the tool pages, 32px in from where it was.
- **Pages with a chart no longer scroll sideways on phones.** Each chart carries a hidden data table for
  screen readers; tables ignore the hiding styles' width, so it kept its full width and widened the page —
  by up to 357px. The table is now hidden inside a wrapper that clips it. Screen readers still read it.
- **Privacy, Terms and Advertising disclosure have a page layout.** They had none — flush to the left edge
  at every width — and each nested a second `<main>`. They now use the same layout as the other text pages.
- **New check:** `npm run audit` loads every page at 360px and fails if text comes within 8px of the screen
  edge or the page scrolls sideways.

### v2.10.2 — Recorded: an npm audit warning that does not apply

- `npm audit` reports a high-severity flaw in http-cache-semantics, a dependency of astro
  (GHSA-ch52-4w7c-c8xp). No fixed version exists, and the suggested fix would downgrade astro to 2.10.9.
  The flaw needs a shared server-side cache; this site is fully prerendered and has none. The decision
  and when to revisit it are recorded in `docs/CONVENTIONS.md` §9.

### v2.10.1 — Review dates on the new Library pages

- Calcium, magnesium, iron and vitamin B12 now show the date they were reviewed against their fact
  sheets. v2.10.0 published them still showing the date the drafts were prepared.
- v2.10.0 shipped without a changelog entry; it is recorded below.

### v2.10.0 — Library: calcium, magnesium, iron and vitamin B12 published

**Four more Library pages are live**, each checked against its NIH Office of Dietary Supplements fact
sheet: calcium, magnesium, iron and vitamin B12. The Library now has a Minerals section, which appears in
navigation, the sitemap and search automatically now that it has entries.

### v2.9.0 — Library: calcium, magnesium, iron and vitamin B12 (drafts)

**Four new Library pages, written and awaiting review.** Calcium, magnesium, iron and vitamin B12 are
drafted from their NIH Office of Dietary Supplements fact sheets and stay as drafts — visible in
`npm run dev`, absent from the live site, sitemap and search — until each is checked against its source.
They were chosen because each tests a case vitamin D did not: magnesium's supplement-only upper limit,
iron's large differences by sex and in pregnancy, and B12's lack of any upper limit.

The template was built around vitamin D, and these exposed three things it got wrong for other nutrients.
None affected the live vitamin D page, which renders identically.

- **Summary boxes that could state the wrong amount.** The boxes at the top showed the higher 19–50 value
  under "Adults 19–70" — right for vitamin D, but for iron it would have shown 18 mg to men and to everyone
  over 50, who need 8. They are now built from runs of ages with identical values, with men and women
  shown separately where they differ. An upper limit that changes with age is shown as a range.
- **Age brackets the source splits.** Magnesium's fact sheet gives different values for 19–30 and 31–50.
  Files can now copy both rows rather than having to merge them.
- **What a supplement-only limit covers, in the source's words.** The template printed "supplements and
  fortified foods" above every such limit; magnesium's sheet says supplements and medicines. Each file
  now states it, and the build fails if a non-total limit does not.
- **A readable warning.** That scope warning measured 1.39:1 against the Library's light background — it
  was styled for the calculators' dark panels. It is now 8.9:1 in light mode and 9.7:1 in dark.
- Also: an "Upper limit" section that says so when none is set; a note beneath the intake table for
  anything the table alone would mislead about, such as iron's higher requirement for vegetarians; and
  four new checks run on every file, including that every non-total limit says what it covers.
- `docs/LIBRARY-WORKFLOW.md` covers each new case, so the next batch does not rediscover them.

### v2.8.1 — Vitamin D: forms, absorption, and vitamin K

- **Forms.** The page now distinguishes vitamin D2 (ergocalciferol) from D3 (cholecalciferol): the
  skin makes D3, animal foods provide mainly D3, mushrooms provide D2, supplements contain either,
  and D3 may raise blood levels higher and for longer. Food sources are labelled by form where the
  NIH says which. Where a source does not say — such as which form a trial used — the page does not
  guess.
- **Absorption.** Fat in the same meal improves absorption; age and obesity do not change it;
  fat-malabsorption conditions reduce it.
- **Vitamin K.** Vitamin D3 is often sold with K2. The page explains that the claim is about
  directing calcium into bone, not absorbing vitamin D, that the evidence is limited and
  inconclusive, and — from the NIH's vitamin K fact sheet — that vitamin K can interact seriously
  with blood thinners such as warfarin.
- Three optional sections any nutrient can use: forms, absorption, and a commonly paired nutrient.

### v2.8.0 — The Library

**A reference library of vitamins and minerals**, at `/library/`. Each page gives the official adult
intake — including pregnancy and breastfeeding — the upper limit, the five best food sources, U.S.
intake data, who runs low, what deficiency looks like, medicine interactions, and **what the
evidence does and does not support**, including where official bodies disagree.

- **One source for every value**: the NIH Office of Dietary Supplements fact sheets, which present
  the official U.S. intake recommendations. A test fails if a page cites any other source for them.
- **Values as data, not prose.** Each nutrient is a data file in `src/content/nutrients/`; the page,
  its tables and its chart are all rendered from it, so they cannot disagree. Tests check the data
  itself: brackets complete, upper limits consistent, sources in order, every reference cited.
- **Upper limits say what they cover.** For some nutrients the limit applies only to supplements —
  magnesium's is lower than its recommended amount, correctly. Each file states which, and the page
  says so.
- **A chart on every page**: how far one serving of each food goes toward a day's amount, computed
  from the page's own figures.
- **Drafts stay invisible.** Every page is created as a draft until a person has checked it against
  the source. The Library tab, its pages, sitemap entries and search results appear only once the
  first page is published — never a link to an empty section.
- Vitamin D is complete and awaiting review. `docs/LIBRARY-WORKFLOW.md` covers adding the rest.

### v2.7.1 — Every refusal decided in one place, and shown

**Fixed: the Macro Calculator crashed instead of refusing.** A summary bar read macro values
that a refused result does not carry, so every refusal threw an error and blanked the
calculator. That included the underweight refusal, which predates this release — so an
underweight user asking to cut saw a broken page, never the eating-disorder helpline the refusal
exists to show. The engine refused correctly; the page never displayed it.

**Fixed: Hand Portions ignored imperial height.** Every imperial user was assumed to be 5′10″,
so the underweight check ran at the wrong height. A 6′4″, 130 lb user — BMI about 15.8 — was
computed at about 18.6 and given a weight-loss plan, while a healthy 5′0″ user was refused.
Imperial users now enter feet and inches.

**Changed: one refusal order, the most protective first.** The tools disagreed. Macro, Hand
Portions and the Deficit Planner checked weight before age; the Baseline checked age first. An
underweight 16-year-old asking to lose weight saw the helpline in three tools and not in the
Baseline. Every tool now refuses in one order — pregnancy, then weight target, then age — so the
message with the clinician-staffed helpline wins wherever it applies.

**Every refusal now comes from the engine.** The Deficit Planner's calculation moved into
`deficitPlanResult()`, and all eleven tools with an age field refuse through `eligibility()`. No
component calls a safety rule directly; a test enforces it.

**New checks**
- `refusal-consistency.test.js` — the same person sees the same message in every tool. The
  Baseline test had only checked that messages came from the approved list, not that they
  matched.
- `npm run qa:refusals` — enters inputs that should be refused, in a real browser, across every
  tool that refuses. The existing audit loaded pages at their defaults, where no refusal ever
  fires, which is how the crash went unnoticed. Added to CI; confirmed to fail on the original
  crash.

### v2.7.0 — Age gates on every calculator; fixes to the Baseline

**Age**
- Every calculator now accepts ages **18 to 99**. The upper limit was 120; it is one shared
  constant, so the change applies to all tools at once rather than drifting between them.
- Healthy Weight, FFMI and Protein Target **had no age gate**, so a 15-year-old received adult BMI
  categories — which do not apply to children. Each now asks for age and refuses through the same
  engine decision as every other tool. A test now fails if any calculator asks for an age without
  acting on it.
- Protein Target's "Over 60" switch is replaced by the age field. The older-adult adjustment is
  now decided from age inside the engine, so no interface can omit it.

**Fixed in the Baseline**
- *"What these numbers actually tell you"* showed single letters — "E", "v" — instead of three
  explanations. The guide entries were plain text where the layout expects a heading and a body,
  so it displayed each sentence's first two characters. A new test checks every tool's guide.
- **The Baseline gave over-60s the younger protein range.** It never passed the older-adult flag.
  The equality test missed it because both sides of the comparison omitted the flag and agreed on
  the wrong answer — agreement only proves anything about the inputs actually passed. A direct test
  now checks that older adults get the higher floor.

### v2.6.0 — Phase 5 Revision: The Stat Method Baseline

**The Stat Method Baseline** — the new flagship, at `/tools/baseline/` and behind the homepage's
main button. One form produces energy, body composition, daily targets and a plan.

**One calculation engine, many interfaces**
- The Baseline contains no arithmetic and no safety rules of its own (`src/engine/baseline.js`).
- Getting there meant moving logic that still lived in React components into the engine: the
  TDEE, Healthy Weight and Macro calculators each computed their results inside the component.
  Those bodies moved verbatim into `src/engine/results.js`; the standalone tools and the Baseline
  now call the same functions.
- Tests assert, across 324 people and 11,664 refusal cases, that every Baseline section equals
  its standalone calculator's result and that the Baseline refuses whenever any included tool
  would. Minimum-assertion guards stop these tests from passing by skipping every case, and both
  invariants were confirmed to fail when deliberately broken.

**Safety decided once, in the engine**
- New `eligibility()` owns the refusal decision. Five tools had each assembled refusals from the
  same rules in their own order; reordering one would have made two tools refuse different
  people. Now there is one order and one set of words.
- **Closed a safety gap.** The Deficit Planner raised the calorie floor to 1,800 for someone
  breastfeeding; the Macro Calculator could not, having no life-stage field. The engine had two
  floor rules. There is now one: a breastfeeding user on a cut previously got 1,286 kcal from the
  Macro Calculator and now gets 1,800. With no life stage the floor is exactly as before.
- The atypical-anorexia caveat on "Normal weight" is now decided in the engine, so the Healthy
  Weight Calculator and the Baseline cannot word or trigger it differently.
- Plan states the standalone tools lack have their own wording. The Deficit Planner's
  "infeasible" message was deliberately not reused — it refers to a target date and an alternative
  pace, neither of which the Baseline has, so it would have been untrue there.

### v2.5.0 — Charts across the articles

**Eight more charts**, for eleven in all — each drawing the argument its article makes
- Line charts: maximum heart rate formulas by age, four ideal-weight formulas by height, five BMR
  equations by bodyweight, BMI against FFMI as body fat rises, load by rep count at each RPE, and
  the gap between Wilks and DOTS by bodyweight
- **A second chart type, for ranges**: protein's reported breakpoint with its confidence interval,
  and three body-fat methods each with its published error margin
- **Not charted**, deliberately: creatine, macro split, race prediction, sleep, tracking without a
  scale, warming up, strength standards and calorie burn. A chart there would be decoration
- The protein chart shows only per-kilogram-of-bodyweight figures. The article also uses
  per-kilogram-of-lean-mass figures, and putting both on one axis would invite comparing numbers
  that are not comparable
- MDX articles use a `Chart` component; Markdown articles keep the placeholder

**Correction — powerlifting scoring**
- The article said DOTS and Wilks "part company" at 145 kg. They differ by about 2.4% there; the gap
  widens among super-heavyweights, to about 5% by 185 kg. It also said lifters around 80 to 90 kg
  barely notice the change, which holds for men but not women, whose widest gap falls near 87 kg.
  Logged on the article with the date.
- **A first draft of this correction was itself wrong.** It said the larger divergence was at the
  light end, reading a 5% gap at 40 kg off a chart — but no man competes at 40 kg; the lightest
  class is 59. The chart now plots each sex only across its competition weights, and a comment in
  its definition says why those ranges must not be widened.
- New test: DOTS and Wilks reproduce **published 2026 IPF World Championship scores** to within 0.1
  points. External ground truth that internal consistency could not provide.

**Fixed: charts could go stale**
- Astro caches each article's rendered output keyed on the article file, and did not know the
  charts inside depend on chart definitions. Correcting a chart or a formula left the old chart in
  place until the article happened to change — breaking the promise that a chart cannot contradict
  its calculator. The build now clears that cache first; verified by changing a definition without
  touching its article.

### v2.4.1 — Accurate AI disclosure on every article

- All 19 articles now carry the same disclosure in their review box: *"Drafted with AI
  assistance, then edited and fact-checked by a human."* Eighteen had said *"Written and edited
  by a person,"* which was not accurate.
- The cause was omission rather than a choice: those articles never set `aiAssisted`, and the
  schema defaults it to `false`. `qa:articles` now requires the field to be stated explicitly on
  every article, so leaving it out fails the build instead of quietly claiming human authorship.
- Placement and prominence are unchanged — one sentence in the existing review box at the foot
  of each article.

### v2.4.0 — Phase 4 Revision

**Scheduled publishing**
- Articles with a future `published` date stay off the site until that date, then appear at
  10:00 UTC. A daily scheduled rebuild triggers it, so a failed or delayed run is caught the
  next morning rather than a week later. Needs a Cloudflare deploy hook stored as the
  `CLOUDFLARE_DEPLOY_HOOK` repository secret; the workflow fails loudly without one rather than
  silently publishing nothing.
- **Fixed before it could cause harm:** six places listed articles, each with its own filter,
  and the search index used none — it included every article whatever its status. Harmless while
  no drafts existed; on the first Sunday of scheduling it would have made future articles
  searchable before their date. All six now use one function, tested against the real rule.
  Verified that a future article is absent from all seven surfaces — pages, index, category
  pages, search index, sitemap, and tool pages — and appears on all of them once its date passes.

**Charts**
- Three articles gained charts: one-rep-max formulas diverging with reps, the static
  3,500-calorie rule against the dynamic model, and caffeine remaining at three half-lives.
- Computed at build time from the same engine functions the calculators use, so a chart cannot
  contradict its tool. Every number in every caption is computed, never typed.
- Static SVG — no JavaScript. A hidden data table for screen readers, and dash patterns as well
  as colours so charts read in greyscale print. A mistyped chart name fails the build.
- The static 3,500-calorie line was calculated inside the Deficit Planner component, against the
  rule that arithmetic belongs in the engine. Moved to `staticSeries()` in the engine, with
  tests, so the calculator and the chart share one function.

**Drafting workflow**
- `npm run new:article` creates a fully templated article for the next free Sunday — **as a
  draft**, so a skeleton cannot publish itself. It warns about overlapping titles.
- `npm run topics` lists every article by category and status, read from the files.
- `qa:articles` now refuses to pass a non-draft article that still contains a `TODO` or has
  unverified citations.
- `docs/ARTICLE-WORKFLOW.md` — the full process, written to be followed cold.

### v2.3.1 — Hidden files that never shipped

Two earlier entries described changes that did not reach this repository. `.github` is a
hidden folder, and copying files across by drag-and-drop in macOS Finder silently skips it.

- **`qa:articles` now actually runs in CI.** v2.2.0 said it had been added to CI; it ran only
  in the local predeploy chain until this release, so template drift would not have failed a
  build.
- **GitHub issue forms now exist.** v2.3.0 added them and the report page described them; until
  this release GitHub showed a blank issue form instead.
- `CONVENTIONS.md` §17 records the cause, and how to copy changes so it does not recur.

### v2.3.0 — Phase 3 Revision

**Save your results**
- Every calculator now has **Copy results** and **Save as PDF**. Copied text includes the
  inputs that produced the result, not just the result, and closes with a pointer to the
  method's limits.
- PDF uses the browser's own print dialog and a print stylesheet — no library on tool pages,
  and nothing leaves the device.
- Six tools whose main result lives outside the shared components now pass it explicitly:
  heart-rate zones, plate breakdown and warm-up ramp, running splits and predictions, the
  one-rep-max percentage table, hand portions, and macros. Without this, copying Heart Rate
  Zones would have saved the maximum heart rate and dropped the zones.
- **The buttons never appear on a refused or incomplete result.** They render inside the
  results panel's normal branch, which a safety rail replaces entirely. A render test pins
  this, and was confirmed to fail when the buttons are moved outside that branch.

**Report a problem**
- New `/report/` page, linked from the footer and from every calculator. Email is the primary
  route, since most readers do not have GitHub accounts; GitHub issues are offered to those
  who do.
- Structured GitHub issue forms for wrong results, citation problems, broken pages and safety
  concerns. Blank issues disabled.

**Privacy**
- The policy now says what happens when someone emails us. It previously invited email while
  stating that no personal information was collected — untrue for anyone who wrote in. The
  California section and the opening heading are qualified to match.

**Resources** — 20 entries to 31, all verified against current sources
- Primary sources: Cochrane Library, ClinicalTrials.gov, Google Scholar, JISSN position stands
- New group, *Researchers worth reading*: Stuart Phillips, Brad Schoenfeld, Eric Helms, Mike
  Zourdos, Abbie Smith-Ryan, Louise Burke
- Testing: Function Health and InsideTracker, each with its competing interest stated
- Stronger by Science now notes it shares a team with MacroFactor, so the two are not read as
  independent endorsements
- A submitted list credited one researcher as "Dr." — he holds a master's degree. Checked
  before publishing rather than after.

### v2.2.0 — Phase 2 Revision

**Article header**
- Key takeaways and the calculator link are now one box, closing with a conclusion written for
  that article and a button to the tool. The separate compact call-to-action bar above the
  title is gone; the full card before the references stays.
- All 19 articles gained a `conclusion` — written individually, not templated

**Template conformance**
- `caffeine-and-sleep` was missing section summaries; added five, content unchanged
- `protein-how-much` and `tdee-explained` used Markdown `##` headings, so their contents lists
  had nothing to anchor to, and neither had key takeaways, a table of contents, or section
  summaries. All added; headings converted to `<h2 id>`; no wording changed.
- New `npm run qa:articles` fails the build on template drift — Markdown headings, missing
  summaries, or a heading absent from the contents list. Added to CI and the predeploy chain.

**Categories**
- `Training` renamed `Exercise`, and a fourth category `Health` added
- Recategorised: `body-fat-methods`, `what-should-i-weigh` and `ffmi-explained` to Health;
  `calorie-burn-estimates` to Exercise. Now Nutrition 6, Exercise 8, Health 3, Recovery 2.
- Four static category pages at `/articles/nutrition/`, `/exercise/`, `/health/`, `/recovery/`,
  with navigation on the index. Static rather than a JavaScript filter: content pages carry no
  executable JavaScript beyond the theme toggle, and a filter would be invisible to search
  engines. 52 pages now build, up from 48.
- Article breadcrumbs pointed at `/articles/#category`, an anchor that never existed; they now
  point at the category pages

### v2.1.0 — Phase 1 Revision

**Content and wording**
- "Arithmetic" and the British "maths" replaced with "math" across all visitor-facing text,
  including the safety refusal messages
- Homepage and tool-page triad is now `MEASURE · UNDERSTAND · IMPROVE`, above
  "Stop guessing. Show the work."

**Resources**
- "Government" pill renamed "Research"
- Added Marek Health under a new *Testing & clinical services* group, with a caveat that the
  provider also sells treatment
- Corrected the *Tracking & data* blurb, which claimed every entry had a free tier

**Repository**
- `CONTRIBUTING.md` rewritten: issues welcome, content pull requests not merged. States
  plainly that AGPL-3.0 still permits forks. Build notes moved to `docs/DEVELOPMENT.md`
- `LICENSE` copyright line: removed inherited indentation

**Also since v2.0.0** — shipped without a tag at the time
- **Security:** Astro upgraded to 7.3.3 and `@astrojs/mdx` to 8.0.1 for a critical advisory
  (remote code execution via AVIF image optimization; authorization bypass in base-path
  handling). `npm audit` clean.
- **CI:** now tests Node 22 and 24 — production builds on 24, and CI previously tested only
  22. Playwright browser cached between runs. Actions bumped to checkout v7, setup-node v7,
  cache v6.
- **Dependabot:** security advisories immediately; routine updates monthly and grouped, with
  major versions excluded
- **Branch protection:** deletion and force-push blocked on `main`
- GitHub links now point to this repository rather than the maintainer's profile
- README corrected: licence statement, counts, hosting, and three citation claims

### v2.0.0 — First public release

Rebranded to The Stat Method at thestatmethod.com. Code AGPL-3.0, written content all rights
reserved. 18 calculators, 19 articles, 235 tests, 80 of 80 citations verified.

## Contributing

Calculators and articles are added and changed by the maintainer only, so pull requests that
change content are not merged — open an issue instead. Bug reports on the math are especially
welcome: if a formula is misapplied or a citation is wrong, include the input values and the
result you expected. See [`CONTRIBUTING.md`](CONTRIBUTING.md). Security problems go privately to the
address in [`SECURITY.md`](SECURITY.md), not to a public issue.

Corrections are logged publicly, and articles carry a visible last-updated date.

---

## Licence

The code — calculators, templates, build and test scripts — is licensed under AGPL-3.0
(`LICENSE`). The written content, including the articles and the Library, is all rights reserved
and covered separately by `LICENSE-CONTENT`; the code licence does not license it. Quoting with
attribution is welcome; `LICENSE-CONTENT` says what needs permission.

## Production launch tooling

Phase 8 adds:

- `npm run qa:launch` — builds and checks required static launch artifacts, rendered placeholder leakage, robots/sitemap/manifest presence, and Cloudflare security headers.
- `npm run qa:growth` — builds and checks the five priority acquisition calculators, route canonicals, metadata, WebApplication schema, and sitemap/robots structure.
- `.env.example` — documents `PUBLIC_SITE_URL`, the production origin used for canonical URLs, sitemap generation, and Open Graph URLs.
- `public/_headers` — baseline Cloudflare security/privacy headers. HSTS is on (one year, subdomains, no preload) since v2.63.0.

## Production / launch commands

Once owner-specific production values are configured:

```bash
npm run qa:production
npm run qa:predeploy
```

See [`DEPLOYMENT.md`](DEPLOYMENT.md).

## Maintainer handoff

Read [`docs/CONVENTIONS.md`](docs/CONVENTIONS.md) before making changes — it records the rules this codebase follows and the bug behind each one.

## Conventions

`docs/CONVENTIONS.md` — safety rails, dark-mode pinning, input bounds, colour taxonomy,
citation checks, and the pre-ship chain. Read it before adding anything.
