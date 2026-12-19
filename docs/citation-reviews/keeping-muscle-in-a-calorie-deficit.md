# Citation review: Keeping muscle in a calorie deficit

Article: `src/content/articles/keeping-muscle-in-a-calorie-deficit.md`
Verified by: the AI drafting session, 2026-12-18 · Human review: Jonathan Morales, draft approved 2026-12-18
Method: `docs/citation-checklist.md`, six checks per reference, then every cited sentence checked
against a specific passage. Scheduled for 2027-02-07 in v2.91.0.

**How to review.** Spot-check the ★ claims against the passages named. If anything doesn't match,
note it here and send it back to a drafting session; don't un-draft.

---

## Summary

| # | Reference | Read | Tier | Result |
|---|---|---|---|---|
| 1 | Sardeli et al. 2018 (Nutrients) | Full text (PDF supplied by the maintainer 2026-12-18) | Full | Pass |
| 2 | Green et al. 2026 (Nat Med, T-REx) | Full text including Extended Data (PDF supplied by the maintainer); DOI and publication date confirmed on Crossref | Full | Pass |
| 3 | Hudson et al. 2020 (Adv Nutr) | Full text (PDF supplied by the maintainer) | Full | Pass |
| 4 | Longland et al. 2016 (Am J Clin Nutr) | Full text (PDF supplied by the maintainer) | Full | Pass |
| 5 | Refalo, Trexler, Helms 2025 (Strength Cond J) | Full text (open-access repository PDF supplied by the maintainer); DOI from the AUT repository record | Full | Pass |
| 6 | Roth, Schoenfeld, Behringer 2022 (Eur J Appl Physiol) | Full text (PDF supplied by the maintainer) | Light | Pass |

## Claims checked

- ★ [1] Results 3.2 / Fig. 3a: lean mass change +0.05 ± 0.3 kg (lifting groups) vs −0.76 ± 0.1 kg (diet only); fat
  mass −3.86 vs −3.73 kg; body mass −4.16 vs −4.73 kg. Six RCTs, mean age >57, three times a week for 12–24 weeks
  (Methods 2.2, Table 1). Caveats: Conclusions ("a wide range of responsivity"), fixed-effect model, PEDro 5–7.
  Arithmetic: 0.76 / 4.73 = 16.1%, about one in six. Their headline "93.5% less" was not used; raw means were used instead.
- ★ [2] Table 1: weight −22.61 / −22.28 kg; fat −17.19 / −17.98 kg; lean soft tissue −4.67 / −3.57 kg; bench
  −4.09 / +4.68 kg; knee extension −4.42 / +5.88 kg. Percentages (−8.4%, −9.0%, +10.7%, +17.5%) are from the Results
  text. Extended Data Table 4: difference 1.09 kg (97.5% CI 0.43–1.75). Arithmetic: 1.09 / 4.67 = 23.3%, about a quarter;
  4.67 / 22.61 = 20.7%, about one in five. Plateau after week 24: Extended Data Table 3 (−4.97 kg at wk 24, −4.67 kg
  at wk 40). Design: 120 adults aged 50–70, 60 postmenopausal women, no diabetes or CVD, 91% adherence (Results;
  Methods). 15% / ~50% / ~70%: Discussion (DXA paragraphs). Program: Extended Data Table 8. Limits: Discussion
  (blinding, supervised gym, generalisability). Disclosures: Funding and Competing interests. Lilly supplied the drug
  and reviewed the protocol and draft, with no changes made; D.J.G., P.G.F. and B.B.Y. received Lilly speaker honoraria;
  B.B.Y. also had an advisory role.
- ★ [3] Table 3: with energy restriction 0.36 kg (0.06–0.67), n = 14; ER + no RT 0.25 kg (−0.09 to 0.60), not
  significant; ER + RT 0.65 kg (0.16–1.14), n = 2. Average intakes of ~1.3 vs ~0.8 g/kg are from the Results. The
  participant count was omitted because the abstract (934) and Discussion (981) disagree. No funding, no conflicts.
- ★ [4] Abstract and Table 4: lean mass +1.2 ± 1.0 kg (2.4 g/kg) vs +0.1 ± 1.0 kg (1.2 g/kg); fat −4.8 vs −3.5 kg.
  40 overweight young men, all food provided, ~40% deficit, 6 days a week of training (Methods). The fat-intake
  confound is from the Discussion. Phillips' dairy funding is from the author statement. Body-weight change was not
  used, because Table 4 means conflict with the text's "no differences".
- ★ [5] 29 studies; non-obese, ≥3 months of lifting experience (Abstract, Inclusion criteria). Linear dose-response
  β = 0.07 per g/kg BM and 0.06 per g/kg FFM. The 1.9 g/kg BM and 2.5 g/kg FFM zero-crossings are from Practical
  Application. "Small" ES difference and "exploratory": Discussion and Conclusion. Self-reported intake: Limitations.
  "Robust RT stimulus likely more important": Discussion. The 2.3–3.1 g/kg FFM range and its six-study basis are from
  the Introduction. Disclosures (author bios): MASS Research Review co-authors (Trexler, Helms); Helms is CSO of 3D
  Muscle Journey.
- [6] Abstract and Results: 15 studies, 129 participants, mostly case studies (Table 1); volume reductions went with
  lean loss and increases with small or no loss; "correlational data" (Conclusion). Declarations: Schoenfeld, Tonal
  advisory board.
- Worked example: `proteinTarget({ kg: 80, lbm: 60, deficit: 'deficit' })` → 138–186 g. The other rows were computed:
  64, 104, 152 and 150 g.

## Choices made while verifying

- Helms 2014 was not cited separately; Refalo 2025 describes its range and basis.
- The tool was left unchanged (maintainer decision 2026-12-18). The 2.5 g/kg break-even sits inside 2.3–3.1. Adding
  Refalo 2025 to the Protein Target method note is logged as a post-launch item.
- The tirzepatide trial is described as one study, with no medication advice (maintainer decision 2026-12-18).
