# A-53 · Peoples that the frames do not name

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-30a, A-30b, A-30c, A-54b, A-31, A-08a |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction, but not A-30a, A-30b, A-30c and A-54b, whose list it writes too |
| Model | Opus; both readers Opus or one Sonnet |
| Size | not measured: at most 6 pages; 5 peoples are looked for first (step 3) |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

A people whom section 1 of the frames does not name, but who has published sources of its own, has its page too. A people without such a source is named honestly in the list of peoples and has no page yet.

## Read

- “A framed page”, “Records by hand” and “A text and its citations” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, sections 1 and 2, the row “Each people and faith of the land”.
- `docs/engineering/03-information-architecture.md`, sections 2.5 and 2.19.

## Inputs

- The records of the kind `people` in `data/group/`, made by A-04, that no order has written. Whose voice a source is: “An account that has no source” of the README.
- **Example:** the page of the Mozabites of A-30a, `group/mozabites`, once it is read.
- **Files that this order writes:** the pages in `content/en/group/`; `ingest/selected/communities.json`; `schema/perspectives.json`; `docs/engineering/05-editorial-frames.md` (a line of section 1 for each new label); `content/reviews/pages.json`; `docs/work-orders/proof/A-53-peoples.md` and `docs/work-orders/proof/A-53-five.md`.

## Steps

1. Branch `wo/A-53-peoples-without-a-label` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. Write `docs/work-orders/proof/A-53-peoples.md`: each people of `data/group/` without a page: name that it uses, where it lives, the source of its own (author, title, date, address), the academic source (the same), where was looked, and last “a page” or “no source of its own yet”.
3. Look first for these five: the Chenoua Q1775933, the people of the Gourara, of Ouargla, of the Oued Righ around Touggourt, and the Beni Snous near Tlemcen. Search as A-30a does. Basset 1892 is a study by an outsider and no account of theirs.
4. For each with a source of its own: the record in `ingest/selected/communities.json` with `id` `group/<name in small letters>`, `kind` people, `label` the name that it uses, `desc` “People of <region>.”, `tie` and an edge to its place; the frame: kind D, labels `The <name>'s own account` (or `The <name>' own account` after an s) and `Academic consensus`, `left_to_others` ["tribe","dialect"], `way_out` its place. The new label is added to `schema/perspectives.json` and to section 1 of the frames in this pull request.
5. The text as in A-30a, 400 to 700 words. Two fresh readers, the lines, the import, the build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A family, a brotherhood or a school is no people: a brotherhood is a plain `group` of its period.
- No people is listed from a book of the colonial years alone.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- more than six peoples have a source of their own: do the six with the most records, and ask for a second order.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-53-peoples.md 5` | 0 open: one row for each people without a page |
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200` with the texts of this order | each inside its limits; no text when no people has a source of its own, and then the table says so: such a people has no frame and no page |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check second-reader` | all pass |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the table of the peoples.
