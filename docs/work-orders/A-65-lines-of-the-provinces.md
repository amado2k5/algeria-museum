# A-65 · The lines of the provinces

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-02; A-05; A-09 |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction; no other order of this group writes `ingest/unit-lines.json`. As late as it can, because each new record can turn a “none” into a line |
| Model | Opus; the reader Sonnet |
| Size | 69 provinces by 14 periods: 966 entries, counted from the list of A-01a and `chapters` of `schema/periods.json`; how many are lines is what the command of step 2 prints |
| Second reader | yes: every line against its source |

## Goal

A visitor who opens the page of a province sees at each of the fourteen periods one sentence on what this museum holds there, with its source, or the plain sentence that it holds nothing yet.

## Read

- The engine's README and runbook on `ingest/unit-lines.json` and `museum unit-lines`; the check `places-complete` in `tools/check/launch.ts`.
- `docs/engineering/03-information-architecture.md`, section 2.13; `docs/engineering/05-editorial-frames.md`, sections 2 to 4.

## Inputs

- `units` of `schema/admin.json` with `record` (A-01a, A-02); `schema/periods.json`; the records and accounts.
- **The file that this order writes,** `ingest/unit-lines.json`: `{"v":1,"lines":{"<unit>":{"<period id>":{"line":"…","src":"source/…","at":"<the place in the source>"}}}}`; a period of which the museum holds nothing has `{"none":true}`. Also `docs/work-orders/proof/A-65-reader.md`, `site/templates/record.ts` for the place page, and the records that the import changes.
- **A finished line,** from the slice, for the unit `tiaret`:

   ```json
   {"v":1,"lines":{"tiaret":{"period/rustamids-of-tahert-and-their-neighbours":{"line":"The Rustamid imams ruled from Tahert, whose ruins lie a few kilometres west of Tiaret.","src":"source/wikipedia-fr","at":"the article Tahert, revision 242451808"}}}}
   ```


## Steps

1. Branch `wo/A-65-lines-of-the-provinces` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. `node .engine/bin/museum.ts unit-lines` prints, for each province and period, the records that the museum holds. Keep the list in `$MUSEUM_WORK/unit-lines.txt`.
3. **One line for each province and period that has a record:** one sentence of at most 200 signs that says what stood, happened, was made or was found in this province in this period. Take the record with the lowest number of importance; of two, the one with more sources in `src`; of two again, the first by the alphabet. The sentence rests on one place in one source, which was opened.
4. A record under a frame gives no line while another record is there. If it is the only one, the line is a dated sentence of the agreed core of its page, once both readers have passed it; until then the entry is missing, and the pull request names it.
5. `node .engine/bin/museum.ts unit-lines --fill` writes `{"none":true}` where the museum holds no record. Write that entry nowhere by hand.
6. The page of a province prints the lines: `agesOfPlace(store, v.lines)` and `textsOfStone(v.texts)` of the engine, in `site/templates/record.ts`. The check `check:built written` asks for it.
7. The second reader opens the source of every line, one row each in `docs/work-orders/proof/A-65-reader.md`. Repair. Run the import, `flags:lock`, check, build. Open five provinces of five lands.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No “best known”, no “important”, no “only”. The line does not say that a province was empty or without history where the museum holds nothing.
- The eleven provinces of the law of April 2026 were part of others in every period before: their lines tell the ground and not the office.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the only record of a province and a period is contested and has no frame;
- the command counts a record to a province that the record's own source does not name: it is a repair of the record.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts unit-lines` | names no province and period that has a record and no line |
| `python3 -I docs/work-orders/proof.py lines` | “69 provinces by 14 periods” or the number of A-01a, 0 faults: each line has at most 200 signs, a source that the museum has, and its place |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-65-reader.md 1` | one row for each line, 0 open |
| `node .engine/bin/museum.ts check:launch --list` piped to `grep -c -e 'has no line for' -e 'has no record'` | 0 |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: how many lines and how many “none” by period.
