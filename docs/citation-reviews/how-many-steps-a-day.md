# Citation review: How many steps a day? What the big studies found

Article: `src/content/articles/how-many-steps-a-day.md`
Verified by: the AI drafting session, 2026-12-17 · Human review: Jonathan Morales, draft approved 2026-12-17
Method: `docs/citation-checklist.md`, six checks per reference, then every cited sentence checked
against a specific passage. Scheduled for 2027-01-17 in v2.88.0.

**How to review.** Spot-check the ★ claims against the passages named. If anything doesn't match,
note it here and send it back to a drafting session; don't un-draft.

---

## Summary

| # | Reference | Read | Tier | Result |
|---|---|---|---|---|
| 1 | Paluch et al. 2022 (Lancet Public Health, 15 cohorts) | Full text (PDF supplied by the maintainer 2026-12-17) | Full | Pass |
| 2 | Saint-Maurice et al. 2020 (JAMA) | Full text (PDF supplied by the maintainer) | Full | Pass |
| 3 | Ding et al. 2025 (Lancet Public Health, dose-response meta-analysis) | Full text (PDF supplied by the maintainer) | Full | Pass |
| 4 | Tudor-Locke et al. 2011 (IJBNPA) | Full text (PDF supplied by the maintainer) | Full | Pass |

## Claims checked

- ★ [1] "Originates from a marketing campaign in Japan"; WHO 2020 and US 2018 guideline committees
  "identified a gap in research on the dose–response association": Introduction.
- ★ [1] 15 studies, 47,471 adults, 3,013 deaths, median follow-up 7.1 years; quartile medians 3,553
  / 5,801 / 7,842 / 10,901; adjusted HRs 0.60, 0.55, 0.47 (→ 40%, 45%, 53% lower); plateau 6,000–8,000
  (≥60 y) and 8,000–10,000 (<60 y): Summary.
- ★ [1] Cadence after adjusting for steps: peak 30 min HR 0.67, peak 60 min 0.67 significant; time at
  ≥40 and ≥100 steps/min not significant: Summary.
- ★ [1] Reverse-causation sensitivity analysis (deaths in first 2 years excluded); limitations name
  residual confounding, reverse causality and steps measured at a single timepoint; research and
  consumer devices "can vary by 20% or more": Methods and Discussion. Funding: US CDC.
- ★ [2] NHANES 2003–2006, 4,840 adults ≥40 y, mean follow-up 10.1 years; 8,000 vs 4,000 steps HR 0.49
  (→ 51%), 12,000 HR 0.35 (→ 65%); adjustment set; peak-30 cadence HR 0.90 not significant after
  adjusting for steps: abstract. Dr Bassett paid member of the ActiGraph scientific advisory board
  2013–2019; ActiGraph had no role: Conflict of Interest Disclosures.
- ★ [3] 57 studies / 35 cohorts (31 / 24 in meta-analyses); inflection ~5,000–7,000 for all-cause
  mortality, CVD incidence, dementia and falls; 7,000 vs 2,000 HRs 0.53, 0.75, 0.62, 0.78, 0.86, 0.72;
  GRADE moderate except falls (very low); "10 000 steps per day can still be a viable target for those
  who are more active, 7000 steps … might be a more realistic and achievable target for some";
  limitations include the small number of studies for most outcomes: Summary and Discussion. Funding:
  NHMRC, NSW Health, Ian Potter Foundation; no competing interests.
- ★ [4] 4,000–18,000 steps/day normative range; interventions +2,000–2,500; 100 steps/min moderate
  floor; 30 min ≈ 3,000 steps over habitual; guideline-meeting free-living activity 7,000–8,000
  steps/day: Abstract.

## Choices made while verifying

- Percent reductions computed as (1 − HR) × 100 by script.
- The table leaves out CVD mortality (3 studies, low certainty) and cancer (incidence not significant;
  mortality 37% lower, 3 studies) to keep it to outcomes with moderate certainty, plus falls.
- Draft said "the largest meta-analysis"; changed to "a 2022 meta-analysis of 15 cohorts" ([3] is
  broader).
- Draft dek "more than 100,000 people" removed: the cohorts overlap between [1], [2] and [3].
- Author lists copied from each PDF's title page (the first typed Ding list was wrong and was replaced).
- "20 to 30 minutes" for 2,000–3,000 steps uses [4]'s ~100 steps/min.
