# Citation review: Five BMR equations, five answers

Article: `src/content/articles/bmr-equations-which-one-fits-you.md`
Verified by: the AI drafting session, 2026-12-16 · Human review: Jonathan Morales, draft approved 2026-12-16
Method: `docs/citation-checklist.md`, six checks per reference, then every cited sentence checked
against a specific passage. Scheduled for 2027-01-03 in v2.86.0.

**How to review.** Spot-check the ★ claims against the passages named. If anything doesn't match,
note it here and send it back to a drafting session; don't un-draft.

---

## Summary

| # | Reference | Read | Tier | Result |
|---|---|---|---|---|
| 1 | Mifflin et al. 1990 | Full text (PDF supplied by the maintainer 2026-12-16) | Full | Pass |
| 2 | Roza & Shizgal 1984 | Full text (PDF supplied by the maintainer) | Full | Pass |
| 3 | Owen et al. 1986 (women) | Full text (PDF supplied by the maintainer) | Full | Pass |
| 4 | Owen et al. 1987 (men) | Full text (PDF supplied by the maintainer) | Full | Pass |
| 5 | Cunningham 1980 | Full text (PDF supplied by the maintainer) | Full | Pass |
| 6 | Frankenfield, Roth-Yousey, Compher 2005 (systematic review) | Full text (PDF supplied by the maintainer) | Full | Pass |
| 7 | Frankenfield et al. 2003 | Full text (PDF supplied by the maintainer) | Full | Pass |
| 8 | ten Haaf & Weijs 2014 | Full text, open access (PLOS ONE) | Full | Pass |
| 9 | McArdle, Katch & Katch (textbook) | Not read; cited only as the origin of the Katch-McArdle formula | — | `verified: false`; edition not confirmed |
| 10 | Harris & Benedict 1918 | Full text (PDF supplied by the maintainer) | Light | Pass |

## Claims checked

- ★ Worked example (1,695 / 1,780 / 1,839 / 1,854 / 1,996; woman 1,240 to 1,523): computed with
  `src/engine/energy.js`, the code the calculator runs; pinned in `bmr-default.test.js`.
- ★ [10] 136 men and 103 women: "For men (N = 136)", "For women (N = 103)"; letterhead "Nutrition
  Laboratory … Carnegie Institution of Washington". No city is given, so none is stated.
- ★ [2] 98 added subjects, equations similar to the originals, "precision of 14%": abstract.
  Revised coefficients (88.362 + 13.397 wt + 4.799 ht − 5.677 age; 447.593 + 9.247 wt + 3.098 ht −
  4.330 age) match the engine.
- ★ [1] 498 subjects (247 F, 251 M), aged 19–78, 234 obese; simplified equation 10 wt + 6.25 ht −
  5 age + 5 / −161: abstract.
- ★ [3] 44 women, 8 trained athletes; non-athlete equation 795 + 7.18 wt; separate athlete
  equation (50.4 + 21.1 wt); older tables overestimate by 7–14%: abstract.
- ★ [4] 60 men aged 18–82; 879 + 10.2 wt; classic equations overestimate: abstract.
- ★ [5] 223 subjects from Harris and Benedict's data, 16 trained athletes omitted (120 M, 103 F);
  lean body mass the single predictor; 500 + 22 LBM; sex and age add little: abstract and methods.
- ★ [6] Mifflin most reliable, within 10% in more nonobese and obese people, narrowest error range;
  older adults and US ethnic minorities under-represented: abstract. 82% nonobese / 70% obese:
  results text and summary table, attributed to [7].
- ★ [7] More than 10% off in 22% (Mifflin), 33% (Harris-Benedict), 35% (Owen): abstract results.
- ★ [8] 90 athletes, 18–35; Cunningham 84.9% M / 78.4% F within 10% (rounded to 85% / 78%);
  Harris-Benedict, WHO, Schofield, Mifflin and Owen under 50%: abstract and results.

## Choices made while verifying

- The draft said the Carnegie laboratory was "in Boston". [10] does not say so; removed.
- Cunningham's paper also gives 501.6 + 21.6 LBM as an alternative fit; the article and engine use
  the proposed 500 + 22 LBM.
- The Owen women's equation used by the calculator is the non-athlete one; the article says so.
- The "about 160 calories" gap between Cunningham and Katch-McArdle is for the example's 68 kg lean
  mass (130 + 0.4 × 68 = 157); the calculator note says "roughly 140 to 170 kcal for most adults".
- Open: the textbook edition for [9]. If the maintainer confirms an edition, add it and set
  `verified: true`.
