# A-06 · Pictures

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-05; E-14 |
| May run beside | A-07 and A-08; all three write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet for the import; Opus for every look |
| Size | not measured: the number of pictures is what the manifest holds for the holders of A-05 and for Wikimedia Commons on the day |
| Second reader | yes: an independent reader for every protective flag that was removed and for 300 pictures that passed; two readers where the rule asks for two |

## Goal

Pages have pictures with their maker, licence and a description for people who cannot see them. Every picture that could show a prophet, a Companion, the dead or a living private person has been looked at first.

## Read

- The engine's `contracts/commons.md`, whole; `contracts/objects.md`, section 7; `docs/runbook.md`, step 3; the head of `tools/media/look.ts`, which E-14 brings.
- `docs/engineering/01-concept.md`, sections 9 and 10; `docs/engineering/03-information-architecture.md`, section 2.0.
- “The look at a picture” and “Run an import” of this folder's README.

## Inputs

- Manifest sources, by rule: the `image` lines of the holders of A-05; `wikimedia-commons` when it has lines. **If Commons has no line, do the holders' pictures and send the request; the sets come with A-80.**
- Record class: `media`. The slice has none: see the engine's `fixture/data/media/test-00.jsonl`.
- Files that this order writes: `ingest/commons.json`; `ingest/alt.json`; steps in `ingest/order.json`; `content/reviews/media.json`; `schema/picture-links.json`; `site/promises.json`; `docs/work-orders/pictures-to-delete.md`; `docs/work-orders/proof/A-06-reader.md`. No picture goes into git.

## Steps

1. Branch `wo/A-06-pictures` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. `ingest/commons.json`: `{"v":1,"sources":["wikimedia-commons"],"leave_out_sets":[],"group_a_sets":[],"not_the_country":["constantine the great","oran, missouri"],"depicts":[],"labels":[]}`. A set of sounds, stamps or videos goes into `leave_out_sets` with its name in the harvest.
3. Add the steps of the stage `media` after the objects. Plan, import.
4. Look at every picture that waits, as “The look at a picture” says: `node docs/work-orders/waiting.mjs <source>` prints those with a record, `ingest/reports/commons-queue.jsonl` those without one; `node .engine/tools/media/look.ts` makes the copies.
5. **Refused in this museum beside the rule:** a photograph of the war of independence or of the years 1992 to 2002 that shows the dead, the wounded, prisoners or the grieving; every studio picture of the colonial years that shows a woman or a child as a “type”, whatever its title; a photograph of soldiers posing at a killing; the skulls; a private person who may be living and can be known. A postcard is an object of its maker: it is shown only when no person is its subject.
6. A map that draws a border gets a row in `labels`, `{"path","label","credit"}`: the year in the label, the maker in the credit, and the words “Its borders are those of its maker and its year.” A map without a maker or a year is refused.
7. The alt text of each picture that is the first of a record of importance 1 or 2: rows `["media/<id>","<title of the file>","<20 to 160 signs: what is seen>"]` in `ingest/alt.json`, never in `data/`.
8. Import again. `node .engine/tools/media/derive.ts`, `node .engine/tools/media/pack.ts`, `node .engine/tools/media/share.ts`, `node .engine/tools/media/pack.ts --family cards`. Then `flags:lock`.
9. Take away each row of `none` in `schema/picture-links.json` whose record has a picture now. Write `docs/work-orders/pictures-to-delete.md`: files that must not be in the bucket, by file name and reason, or “none” with the day. It names no person.
10. `site/promises.json`: `"media": false` becomes `"media": ["picture"]`, and `about` says no longer that there is no media yet. If no picture passed, the line stays.
11. Second reader, repair, and step 8 again.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A picture that waits is not shown. No upload: the founder starts the media workflow.
- No lead picture of dunes at sunset (section 2.10 of the information architecture). The pages of French rule and of the war of independence have no lead picture.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the rule and your eyes disagree: write the picture's id and what is seen;
- a licence template that no list of the engine knows.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check depiction` and `check licences` | both pass |
| `node .engine/tools/deploy/smoke.mjs --files-only`, after the build | names no file that is missing |
| `python3 -I docs/work-orders/proof.py pictures` | 0 waiting pictures without a row in `docs/work-orders/QUESTIONS.md`; 0 rows of `ingest/alt.json` without their three parts or outside 20 to 160 signs; 0 first pictures of importance 1 and 2 without a row |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-06-reader.md 300` | 300 rows or more (all pictures that passed when there are fewer), and every removed flag; 0 open |
| `grep -c '20[0-9][0-9]-[01][0-9]-[0-3][0-9]' docs/work-orders/pictures-to-delete.md` | 1 or more: the day |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: pictures by source: lines, passed, refused, waiting, by reason as a number; the size of the packs.
