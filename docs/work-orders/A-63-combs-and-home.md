# A-63 · The comb of the first page and the shares

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-10, A-11, A-12, A-13, A-14, A-15, A-16, A-17, A-18, A-19, A-19a, A-19b, A-19c, A-19d; A-20, A-21, A-22, A-23, A-24, A-25, A-26; A-30a, A-30b, A-30c, A-31, A-53 |
| May run beside | A-40 to A-40c, A-50a to A-50f, A-51, A-52, A-54a, A-55, A-60, A-61, A-62 |
| Model | Opus for the words; Sonnet for the templates |
| Size | the 9 pages of `docs/engineering/03-information-architecture.md`, sections 2.1 to 2.9, the lists of sections 2.27 to 2.30, and the pages of a land in a period: at most 98 (14 periods by 7 lands), one only where the land has a record of that period |
| Second reader | no; a fresh reader comes in A-71 |

## Goal

The first page and each page of shares show the real museum: true numbers, combs whose channels are as wide as their shares, seven lands as equals, and a way on from everywhere.

## Read

- `docs/engineering/03-information-architecture.md`, sections 1 to 2.12, 2.27 to 2.30, 3, 4 and 6; `docs/engineering/04-design-system.md`; `docs/engineering/01-concept.md`, sections 1, 3 and 8; `docs/engineering/02-journeys.md`, section 1.

## Inputs

- `site/templates/shares.ts`, `site/templates/axes.ts`, `site/templates/ledger.ts`, `site/templates/parts.ts`, `site/museum.ts`, `site/strings/en.json`.
- **Example:** the slice's own pages: `npm run build`, then `dist/index.html`, `dist/share/region/index.html`, `dist/share/period/index.html`.
- The records and texts of groups A and B: none is changed. A fault in a text goes to its order as a line in the pull request.
- Files that this order writes: the templates and strings above; `docs/work-orders/proof/A-63-blocks.md`; `site/check-pages.json`: the first page of the families `group`, `route` and `connections` when no order before has added it.

## Steps

1. Branch `wo/A-63-combs-and-home` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. The first page, section 2.1: the comb with every channel at its share, the least width of 6% where a share is smaller and the words that say so, and the ways on. Without scripts and with reduced motion the same page.
3. The shares by land, period, people, kind, holder and language, sections 2.2 to 2.9, each with its blocks in the order written there. The comb of the peoples has channels of equal width and no counts. Channels “Not stated” and the line “No record yet: <names>.” stand where the section asks for them.
4. Each number is counted from the data and has its `data-claim`, as section 6 asks.
5. The pages `/region/<land>/<period>/`: each that exists leads on to the next period and the next land that have records. Count them, and the pairs without a record: together 98.
6. Walk from every header word to a record and back without the browser's Back key. Look at the two quiet periods: a plain list with counts and no picture card. Repair in the theme.
7. Write `docs/work-orders/proof/A-63-blocks.md`: one row for each of the 9 pages: address, the blocks that its section names, the blocks in the built page in their order, and last “the same” or what was left out by which rule.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No number is typed. No “largest”, “oldest” or “first” without a source.
- The seven lands have the same weight and order everywhere; only the width of a channel follows the count.
- A page that waits for its readers is named without a link. The picture of the first page passed its look and shows no subject of a frame.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a page has a block that no record can fill: leave it out as its section allows, or ask when the section does not say.

## Done when

| Command | Result |
|---|---|
| `npm run check:built` | passes; every `data-claim` equals its count |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-63-blocks.md 9` | 0 open |
| `grep -o 'href="/period/[a-z-]*/"' dist/share/period/index.html` piped to `sort -u` and `wc -l`; the same with `region` for `dist/share/region/index.html` | 14; and 7 |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: pictures of the first page at 390 and 1440 pixels in both themes; the count of the pages of a land in a period.
