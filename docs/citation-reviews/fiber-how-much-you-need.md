# Citation review: Fiber, how much you need and where to get it

Article: `src/content/articles/fiber-how-much-you-need.md`
Verified by: the AI drafting session, 2026-12-17 · Human review: Jonathan Morales, draft approved 2026-12-17
Method: `docs/citation-checklist.md`, six checks per reference, then every cited sentence checked
against a specific passage. Scheduled for 2027-01-31 in v2.90.0.

**How to review.** Spot-check the ★ claims against the passages named. If anything doesn't match,
note it here and send it back to a drafting session; don't un-draft.

---

## Summary

| # | Reference | Read | Tier | Result |
|---|---|---|---|---|
| 1 | Reynolds et al. 2019 (Lancet) | Full text (PDF supplied by the maintainer 2026-12-17) | Full | Pass |
| 2 | Tong, Lu, Wang 2026 (Metabolites) | Full text (PDF supplied by the maintainer) | Full | Pass |
| 3 | Ho et al. 2016 (Br J Nutr) | Full text (PDF supplied by the maintainer) | Full | Pass |
| 4 | Yang et al. 2012 (World J Gastroenterol) | Full text (PDF supplied by the maintainer) | Light | Pass |
| 5 | Institute of Medicine 2005 (DRI) | Summary, Table S-3 and fiber definitions (1,359-page PDF supplied by the maintainer) | Full for the claims used | Pass |
| 6 | USDA FoodData Central SR Legacy | Values as stored in `src/content/foods/*.yaml` (copied by script from the USDA CSV and re-checked when each food was added) | — | Pass |

## Claims checked

- ★ [5] Table S-3: AI 38/25 g (19–50 y), 30/21 g (51–70 and >70 y); "Based on 14 g/1,000 kcal of
  required energy"; criterion "intake level shown to provide the greatest protection against
  coronary heart disease". Summary: definitions of Dietary, Functional and Total Fiber; viscous fibers
  delay gastric emptying and can increase fullness. Arithmetic: 2,400 × 14 / 1,000 = 33.6;
  1,800 → 25.2.
- ★ [1] 185 prospective studies, 58 trials (4,635 participants), just under 135 million person-years;
  15–30% lower all-cause and cardiovascular mortality, CHD, stroke, type 2 diabetes and colorectal
  cancer (highest vs lowest); greatest benefit at 25–29 g/day; higher intakes could confer greater
  benefit; per 8 g/day RR 0.93 (all-cause mortality), 0.81 (CHD), 0.85 (type 2 diabetes) in the
  figure legends; trials: lower bodyweight, SBP and total cholesterol; GRADE moderate for fibre;
  weight-loss trials and supplement trials excluded. Funding includes WHO; no competing interests.
- ★ [2] 90 reports / 75 randomized study units; pooled acute and chronic effects all crossed zero;
  "did not show a consistent increase in integrated endogenous GLP-1"; chronic evidence sparse;
  certainty low to very low. Published 9 December 2026. No external funding; no conflicts.
- ★ [3] 58 trials, n = 3,974; median 3.5 g/day for a median 6 weeks; LDL −0.19 mmol/L (×38.67 ≈
  7.3 mg/dL); I² = 79%; supports the Health Canada and US FDA ≥3 g/day claims. Disclosures: trial
  funding agency 26%, agency–industry 16%, industry 34%, not reported 24%; one author reports funding
  including The Coca-Cola Company (investigator-initiated) among others; another holds patents on a
  medical use of viscous fibre.
- ★ [4] Five RCTs; fiber increased stool frequency; no significant difference in consistency,
  treatment success, laxative use or painful defecation. The frequency estimate is reported as
  "OR = 1.19 (0.58–1.80), P < 0.05", an inconsistent statistic, so the article gives direction only.
- ★ [6] Fiber per serving computed from the Library YAML (first form, USDA serving) by script on
  2026-12-17. "Under 10 g" day: chicken breast 0 g, 1 cup white rice 0.6 g, whey 0 g (USDA).

## Choices made while verifying

- "Add fiber gradually and drink enough water" is labelled in the text as general advice, not a
  finding of these sources (maintainer's decision).
- The [3] disclosure sentence was added at the maintainer's direction to match the site's practice.
- US median intake figures were not used: the DRI's survey data are from the 1990s.
