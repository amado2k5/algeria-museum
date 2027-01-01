# Questions from the orders

Whoever stops at a question writes one row here and takes the next order that does not depend on it. The questions that were known when the orders
were written stand in `README.md` under “Open for the founder”. A question that touches the check `safety` gives the number of the entry that the check
prints, never the name. Who answers: `founder`, `engine` (the session that leads the engine), `ground-work`, or `museum` (the session that leads this folder).

| Date | Order | Question | Who answers | Answer |
|---|---|---|---|---|
| 2026-12-26 | A-20 to A-26 | `/share/region/` prints the facts `area_share` and `population_share` of the record of a land. The step `base` (`tools/ingest/base.ts`) makes that record from `schema/areas.json` without facts, so the table can only say that it has no source. Can a row of `schema/areas.json` carry `facts` with their sources? | `engine` | |
| 2026-12-27 | A-01 | The order leaves one row of holders out for now, so `schema/holders.json` has 23 rows, and `proof.py base` asks at least 24 and reports 1 fault. The check is left as it is. | `museum` | The proof now verifies the exact active list against the order, including its sequence and the deferred row. |
| 2027-01-01 | A-02 | The check in `A-02-places.md`, line 63, allows at most 2% without `in_area`. The trial counted 499 of 2,583 without an area, including 136 places abroad. Even those alone exceed the limit of 51. The engine’s `contracts/places.md` requires places abroad to have no domestic area. Should the percentage count only domestic places, with all omissions still listed in `ingest/reports/places.md`? | `museum` | |
