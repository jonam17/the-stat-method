# "How to order" carousel log

One row per chain in `src/content/fast-food/`. `npm run carousels` compares this table with the chain files. It
prints a reminder, and never fails a release, when a chain has no row or its data was re-checked after its carousel
was made. It runs at the end of `npm run qa:release`.

- **Status:** `todo` → `made` → `posted`. "Next" is the first row that is not `posted`.
- **Data checked:** the `source.checked` date the slides were built from.
- **Adding a chain:** add a `todo` row with the data date blank, build the carousel, then set it to `made`.

| # | Chain file | Chain | Status | Data checked | Planned post | Posted |
|---|---|---|---|---|---|---|
| 1 | chipotle | Chipotle | made | 2026-11-21 | Wed Jan 6, 2027 | |
| 2 | chick-fil-a | Chick-fil-A | made | 2026-11-21 | Wed Jan 13, 2027 | |
| 3 | in-n-out | In-N-Out Burger | made | 2026-11-21 | Wed Jan 20, 2027 | |
| 4 | cava | Cava | made | 2026-11-21 | Wed Jan 27, 2027 | |
| 5 | panda-express | Panda Express | made | 2026-11-21 | Wed Feb 3, 2027 | |
| 6 | subway | Subway | made | 2026-11-21 | Wed Feb 10, 2027 | |
| 7 | raising-canes | Raising Cane's | made | 2026-11-21 | Wed Feb 17, 2027 | |
| 8 | five-guys | Five Guys | made | 2026-11-21 | Wed Feb 24, 2027 | |
| 9 | el-pollo-loco | El Pollo Loco | made | 2026-11-21 | Wed Mar 3, 2027 | |
| 10 | jersey-mikes | Jersey Mike's | made | 2026-11-21 | Wed Mar 10, 2027 | |
