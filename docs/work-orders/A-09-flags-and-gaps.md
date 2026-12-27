# A-09 · Flags, gaps, and who writes what

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-02, A-03, A-04, A-05, A-06, A-07, A-08 |
| May run beside | nothing: nobody writes an account before it is merged |
| Model | Opus |
| Size | every flagged record and 200 others; one table of accounts for the orders of texts |
| Second reader | yes: every flagged record, and 200 records without a flag |

## Goal

Every record carries the flags that protect it before anybody writes about it. The museum knows what it lacks, and each later order knows exactly which records are its own to tell.

## Read

- The engine's `docs/engineering/03-data-and-ingest.md`, sections 6 and 7; `docs/engineering/08-editorial-method.md`, sections 6, 7 and 11.
- `docs/engineering/05-editorial-frames.md`, sections 2, 3 and 6.
- “The look at a picture” and “How the accounts are shared out” of this folder's README.

## Inputs

- `data/`, `ingest/reports/` (without the folder in a search for old ids), `schema/flags.lock.json`, `contested` and `leave_out` of `ingest/places.json` and `ingest/wikidata.json`, `schema/living.json`, the lists of `index/must-not-miss/`.
- Example of a record that carries a frame: `state/rustamids` in `data/state/selected-first-00.jsonl`, with `x.frame` and `x.tensions`, and its entry in `schema/perspectives.json`.
- Files that this order writes: `docs/work-orders/accounts.md`, `docs/work-orders/missing.md`, `ingest/reports/missing.json`, `docs/work-orders/proof/A-09-reader.md`, `schema/flags.lock.json`.

## Steps

1. Branch `wo/A-09-flags-and-gaps` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. Run the whole import once more with every step. List every flag with its number, and every flagged record by class.
3. For each row of the frames, section 2, find the records that it covers. Each stands in `leave_out` (written by hand by the order of its page) or carries `contested`. What is missing goes into `contested` of `ingest/places.json` or `ingest/wikidata.json`; then the import runs again. `schema/caution.json` is not touched.
4. **Two readers before the lock.** Reader A reads each flagged record against its sources and marks a flag that is wrong (a household of the Prophet given to a namesake, a “modern dead” of the 12th century; `contested` is never taken away) and a flag that is missing; reader B reads the 200 others, every n-th over all classes, for a prophet, a Companion, remains, the modern dead, and whatever else the engine's rules protect. A record that must go is named to nobody: its number goes to the session that leads this folder by the count alone, and the rule that catches it is a setting. Only then `flags:lock`; commit `schema/flags.lock.json`.
5. Every picture that waits gets its look, and the import and the packing run again.
6. Write `docs/work-orders/accounts.md` as “How the accounts are shared out” says: seven columns, the order last, one order for each record.
7. Write `docs/work-orders/missing.md` from `ingest/reports/missing.json`: for each class, how many records have no date, place, picture, licence or second source; for each period and each land, how many records there are; which states, places, monuments and works of `index/must-not-miss/` have no record, and why; the persons without one as a single number. Send it to `ground-work` as one request.
8. Repair in the settings, import again, check, build.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A protective flag is never removed by whoever gains from its removal: a second, independent reader decides, with a line in `docs/work-orders/proof/A-09-reader.md`.
- The reports name no private person and no id of a private list.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a record carries a flag that no rule explains;
- a period has fewer than 20 record pages (`floors.chapter_pages`): name the class that is missing and the source that could fill it. The floor is not lowered.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-09-reader.md 200` | one row for each flagged record and for 200 others, by id; 0 open |
| `python3 -I docs/work-orders/proof.py accounts all` | no record twice, no order that this folder lacks, the number for each order |
| `node .engine/bin/museum.ts ingest --on <today>` a second time, then `git status --short` | no new change |
| `node .engine/bin/museum.ts private:check --on <today>` | 0 |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: the table of flags; the table of records by period and land; the table of accounts by order: it is the size of each order of group B.
