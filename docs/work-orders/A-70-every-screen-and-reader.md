# A-70 · Every screen and every reader

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | all of group B: A-10 to A-19d, A-20 to A-26, A-30a to A-30c, A-31, A-40 to A-40c, A-50a to A-55, A-60 to A-65 |
| May run beside | nothing: it reads and repairs the whole site |
| Model | Sonnet; Opus for what a screen reader hears |
| Size | six screens by two themes by 38 pages: 456 looks (35 page types counted in section 2 of the information architecture, and three more) |
| Second reader | no |

## Goal

The museum can be read on a small phone in the sun, on a school computer, with a keyboard, by a screen reader, on a slow line, and without scripts, in every script that it shows.

## Read

- `docs/engineering/03-information-architecture.md`, sections 2, 3 and 5; `docs/engineering/04-design-system.md`, sections 1 to 8; `docs/engineering/02-journeys.md`, section 3.
- The engine's `docs/engineering/01-pitfalls.md`.

## Inputs

- The built site: `npm run build`, then `node .engine/bin/museum.ts serve`; `site/check-pages.json`.
- Screens: 390×844, 844×390, 740×360, 768×1024, 1440×900, 1920×1080; themes Plaster and Indigo.
- **Example** of a row: `| /period/roman-africa/ | 740×360 | Indigo | the comb runs beside the screen | repaired in site/styles/ |`.
- No record is changed. Repairs stand in `site/styles/`, `site/templates/` and `site/strings/en.json`; tables in `docs/work-orders/proof/A-70-looks.md` and `docs/work-orders/proof/A-70-journeys.md`.

## Steps

1. Branch `wo/A-70-every-screen-and-reader` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. Choose for each of the 35 page types one real page, and three more: the longest text, the page with the most names, the page with the longest word. Add them to `site/check-pages.json`.
3. Look at each at the six screens in both themes, one row for each look: nothing is cut, nothing lies on something else, no line runs beside the screen; a channel of 6% can still be touched and read; Tifinagh and Arabic are whole; a name of right-to-left script does not turn its neighbour.
4. With the keyboard alone: skip link, header, field, every channel of a comb, the map's list, the theme switch. The focus is always seen.
5. The outline that a screen reader gets: one first heading, headings in order, each foreign string with its language, each channel with its name and its share, each picture with its text.
6. Without scripts: the eight journeys of `docs/engineering/02-journeys.md` can be walked. On a slow line (1.5 megabits, 300 milliseconds): the text stands before the pictures and nothing jumps. With reduced motion, with 200% text, and printed: the page keeps its text and its sources.
7. Repair in the museum's theme. A fault of the engine gets a row for `engine` in `docs/work-orders/QUESTIONS.md` with the page, the screen and what is seen, and a line in the pull request.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A check is never weakened, no page is taken out of `site/check-pages.json`, and no text is shortened to fit.
- An order that waits for an answer of the founder does not hold this one: list it in the pull request.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a repair would change a decision of the design system.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-70-looks.md 456` | 456 rows, 0 open |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-70-journeys.md 8` | the eight journeys without scripts; 0 open |
| `npm run check:browser` | passes on all pages of `site/check-pages.json` |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: the faults by kind; the rows for the engine.
