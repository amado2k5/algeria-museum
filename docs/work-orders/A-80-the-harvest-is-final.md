# A-80 · The harvest is FINAL: the import again

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-09; A-65; the state FINAL in `HARVEST-STATUS.md`. Its last step, `check:launch`, needs the orders that fill the floors: A-10 to A-19d, A-20 to A-26, A-30a to A-30c, A-31, A-40 to A-40c, A-50a to A-55, A-60 to A-65 |
| May run beside | nothing; A-70 to A-72 wait for it when it starts first |
| Model | Sonnet; Opus for the looks and the reader |
| Size | the difference between the count of that day and the counts in the pull requests of A-01a to A-08 |
| Second reader | yes: the count of removed records, and every new picture that waits or lost a flag |

## Goal

The museum holds what the ground work has gathered in the end, and nothing that a source has withdrawn.

## Read

- “Read the state first”, “Run an import” and “The look at a picture” of this folder's README.
- The orders A-01a to A-09: this order runs them again and changes none of their rules.

## Inputs

- `/Volumes/LaCie/country-museums/HARVEST-STATUS.md`; every manifest; `ingest/ledger/`; the settings files of A-01a to A-08. Record classes: all.
- **Example:** the pull requests of A-02 to A-08: the plan, the numbers and the reports.
- Files that this order writes: the settings files; the records; `docs/work-orders/accounts.md`, `docs/work-orders/missing.md`, `docs/work-orders/pictures-to-delete.md`; `docs/work-orders/proof/A-80-reader.md`; `schema/former.json`.

## Steps

1. Branch `wo/A-80-the-harvest-is-final` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. `node .engine/bin/museum.ts private:check --on <today>`. An import without the lists stops.
3. Count the harvest, and put the table beside those of the pull requests: new sources, new paths, withdrawn paths.
4. For each source that is new, look into the order that names it (A-01a shapes, A-02 gazetteers, A-05 holders, A-06 sets, A-07 roads, A-08 books) and switch it on as that order says.
5. Plan the whole import. A record that would go and has an account, a story stop or a framed page is not removed in silence: find why its source went, then repair or take the text out with it.
6. Import. Picture looks as in A-06, flags and gaps as in A-09, with two readers before `flags:lock`. Renew the three lists.
7. Accounts that are new in `docs/work-orders/accounts.md`: write them here when there are 30 or fewer; else the session that leads this folder writes follow-up orders.
8. The pages that state a gap, name a missing paper of the UN or wait for a source, and the typefaces of A-31: look whether it is there now. If it is, the page's order is opened again, with two fresh readers.
9. The lines of the provinces: `node .engine/bin/museum.ts unit-lines`, new lines as A-65 says, lines without a record out, then `--fill`.
10. Second reader, checks, build, `addresses:lock`. **After the import:** an address that was public and is gone gets its row in `former` or `gone` of `schema/former.json`; `node .engine/tools/ingest/former.ts` writes those whose heir it finds.
11. `check:launch` runs only when every order of “Needs” is merged. Else run `check:launch --list`, copy its points into the pull request, and compare: none may come from this import.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The report gives one number for all private lists. No table, question or pull request names a person who went, or says why. A picture that must go is named for the founder by file, and deleted by the founder.
- **While the harvest is GROWING** an order of group A may be run again in the same way, for its own source alone; the numbers go into its line of `docs/work-orders/STATE.md`.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- more than 2% of the records would be removed;
- a withdrawn source is the only one under a framed page.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts private:check --on <today>` | 0 |
| `node .engine/bin/museum.ts ingest --on <today>` a second time, then `git status --short` | no new change |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-80-reader.md` | 0 open: one row for each new picture that waited and for each removed place, thing, monument, work or event; removed persons as one number in the last row |
| `python3 -I docs/work-orders/proof.py base`, `python3 -I docs/work-orders/proof.py units record`, `python3 -I docs/work-orders/proof.py pictures`, `python3 -I docs/work-orders/proof.py accounts all`, `python3 -I docs/work-orders/proof.py lines` and `python3 -I docs/work-orders/proof.py shared` | each without a fault |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass |
| `node .engine/bin/museum.ts check:launch`, or `check:launch --list` while an order is open | passes; or no point of the list comes from this import |

## Hand back

“Hand back, in every order” of this folder's README. Also: the two tables of counts; records added, changed and removed by class.
