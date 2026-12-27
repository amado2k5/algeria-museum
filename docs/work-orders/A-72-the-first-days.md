# A-72 · The first days

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-71; the founder's first deploy to production |
| May run beside | A-81 |
| Model | Sonnet |
| Size | one deploy; a second one of at most 50 changed files |
| Second reader | no |

## Goal

The open museum is looked at with the eyes of a visitor, and a small second deploy proves that a change costs few writes.

## Read

- The engine's `docs/runbook.md`, steps 9 and 10, “When a run fails” and “R2 writes are shared”.

## Inputs

- The run of the founder's deploy on GitHub, read only; `https://algeria.islam.museum/`; `docs/work-orders/launch.md`.
- Files that this order writes: one small, true repair, `docs/work-orders/launch.md`, `docs/work-orders/proof/A-72-looks.md`. No record class is changed. Example of the small change: ten repaired accounts.

## Steps

1. Branch `wo/A-72-the-first-days` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. Read the log of the deploy and the result of the smoke test. Copy the numbers of files and writes into `docs/work-orders/launch.md`.
3. Look at the site as step 9 of the runbook lists it: one page of each of the 35 types, the field with a name in Arabic, a wrong address, the preview card: 38 looks at 390 and at 1440 pixels, one row each.
4. Compare ten pages with the build: the same text and the same stamp.
5. Prepare the small second change. Predict the number of writes from the build's list of changed files, and write it down before the founder runs it. After the run: compare. A difference of more than 10% gets a cause, or a row for `engine` in `docs/work-orders/QUESTIONS.md`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The founder starts both deploys. This order starts none.
- If the smoke test failed: stop, and write to the founder with the log's own words and the runbook's step.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a page shows something that must not be public: tell the founder at once, by the page's address, without repeating what it shows.

## Done when

| Command | Result |
|---|---|
| `gh run view <the run> -R amado2k5/algeria-museum --log` piped to `grep -i smoke` | passed |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-72-looks.md 76` | 38 looks on two screens; 0 open |
| `grep -c 'second deploy' docs/work-orders/launch.md` | 1 or more: the predicted writes, the real ones, and the difference |

## Hand back

“Hand back, in every order” of this folder's README. Also: both numbers of writes.
