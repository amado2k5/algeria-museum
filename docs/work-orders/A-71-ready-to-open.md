# A-71 · Ready to open

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-70, which needs all of group B: A-10 to A-19d, A-20 to A-26, A-30a to A-30c, A-31, A-40 to A-40c, A-50a to A-55, A-60 to A-65 |
| May run beside | nothing |
| Model | Sonnet; the reader Opus |
| Size | 8 journeys, one list of launch checks, 21 shared subjects of the registry |
| Second reader | yes: a fresh reader who has seen nothing of this folder walks the eight journeys and reports where it got lost |

## Goal

The founder gets one message with everything that is needed to open the museum: what is ready, what to start in which order, with which fields, and what to look at afterwards.

## Read

- The engine's `docs/runbook.md`, from “Before anything” to “Roll back”; its `docs/engineering/06-registry.md`.
- `docs/engineering/02-journeys.md`, section 2: eight journeys.
- “The shared subjects” of this folder's README.

## Inputs

- `museum.json` with its floors; `docs/work-orders/pictures-to-delete.md`; `docs/work-orders/QUESTIONS.md`; `.github/workflows/` of the museum.
- The clean-up script of islam.museum, read on GitHub, never edited.
- **Example** of the table of the fields: the engine's `docs/runbook.md`, “The fields of each workflow”.
- Files that this order writes: `museum.json`, `docs/work-orders/launch.md`, `docs/work-orders/proof/A-71-journeys.md`.

## Steps

1. Branch `wo/A-71-ready-to-open` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. **The floors of `museum.json`.** A number that the museum has passed is raised to 80% to 90% of what is there: `min_pages`, `chapter_pages` (of the thinnest period), `stories`, `guides`, `start_people`, `typed_queries`. **None is lowered.** A floor that the museum does not reach is a question, with the count beside it. `min_nodes` 26 is the number of the slice: the proposal of A-62 takes its place. The others stay.
3. **`max_writes` is a ceiling and no floor:** take the number of files of the build, `find dist -type f -not -path 'dist/_meta/*'` piped to `wc -l`, rounded up to the next thousand. The pictures and the tiles have their own runs.
4. `node .engine/bin/museum.ts unit-lines` once more: where a province has a record of a period now and its entry still says `{"none":true}`, write the line as A-65 says.
5. `node .engine/bin/museum.ts check:launch`. Repair each finding, or name the order that owes it and stop:

   | Check | Asks for | Written by |
   |---|---|---|
   | `coverage` | words, citations and record pages of each period; accounts of the records of importance 1 and 2 | A-10 to A-19d; every order that `docs/work-orders/accounts.md` names |
   | `places-complete` | each province: page, name in a script of the country, position, a line for each period | A-01a, A-02, A-65 |
   | `ready` | stories; guides, people, typed queries; the packs of pictures; the graph; the card of the first page | A-40 to A-40c; A-61; A-06; A-62; A-63 |
   | `second-reader` | the line of each framed page and card | A-30a to A-30c, A-50a to A-55 |
   | `verified`, `own-voice` | no open note of a writer, no word of judgment; a settled name stands in `schema/own-voice.json` | the order of the text; A-04 for labels and names |
   | `registry` | the 21 shared subjects | A-04, A-07, A-31 |
   | `flags-lock`, `protected-folder` | the lock of the flags; the folder on the protected list | A-09; the founder |
6. The fresh reader walks the eight journeys on the built site as the person that each describes. Repair, and let the reader walk the failed ones again.
7. Look that the folder `algeria` is on the protected list (`SEPARATE`): `gh api repos/amado2k5/islam-museum/contents/scripts/r2-cleanup.mjs -H 'Accept: application/vnd.github.raw'` piped to `grep -n algeria`. If it is not there, write the line for the founder; do not edit.
8. Write `docs/work-orders/launch.md`: first the message “To the founder”, at most 300 words; then the steps of the runbook in their order for this museum; the table of the fields with every field that is known, and “the founder reads it from the plan-only run” where the runbook asks for one; the pictures to delete; the two tile archives of A-60 in `/Volumes/country-build/work/maps/algeria/tiles/`, with their hashes and the commands that `release-tiles.mjs` printed for the founder; the estimate of writes against the budget that the museums share; the secrets **by name only**; the open rows of `docs/work-orders/QUESTIONS.md` with what the site does until each is answered.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No workflow, no deploy, no upload and no dry run is started. No secret is asked for, read, printed or written down.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- `check:launch` fails for a reason that no order owns;
- the sum of all writes does not fit into what is left of the month's free million, less the fifth that the runbook keeps for repairs.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check:launch` | passes |
| `python3 -I docs/work-orders/proof.py shared` | 21 subjects under their exact ids, each with the right `own` or none |
| `git diff main -- museum.json` | no floor lower than on `main` |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-71-journeys.md 8` | 0 open |
| `grep -c 'the founder reads it from the plan-only run' docs/work-orders/launch.md` | 3 or more |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: the message for the founder.
