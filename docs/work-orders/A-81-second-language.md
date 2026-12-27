# A-81 · A second language: a proof on ten pages

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-63; the answer to question 1 of the README |
| May run beside | A-72; A-80 |
| Model | Opus; the reader Opus, and a person who speaks the language if the founder names one |
| Size | 10 pages and the strings of `site/strings/en.json` (counted on the day) |
| Second reader | yes: a reader of that language, with the English page beside it |

## Goal

Ten pages can be read in a second language from end to end: words, direction, typeface, numbers and search. The founder sees what the whole would cost before anybody translates more.

## Read

- `docs/engineering/04-design-system.md`, sections 2 and 5; `docs/engineering/01-concept.md`, section 6. The concept names no first language after English.
- The engine's `docs/engineering/02-architecture.md`, the part on languages.

## Inputs

- `site/strings/en.json`; ten finished texts: `/`; `/place/tahert/`; `/period/rustamids-of-tahert-and-their-neighbours/`; `/monument/mosque-of-tahert/`; `/object/niche-from-sedrata/`; `/person/ibn-al-saghir/`; `/region/kabylia/`; `/topic/kabyle/`; `/map/`; `/about/method/`. **Example:** the English text of each.
- No framed page is among the ten, and no record class is changed. Files that this order writes: `site/strings/<language>.json`, `content/<language>/`, `docs/work-orders/proof/A-81-search.md`, `docs/work-orders/proof/A-81-reader.md`.

## Steps

1. Branch `wo/A-81-second-language` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. Wait for the answer to question 1. Until then this order does not begin.
3. Translate the strings. A string that is the exact wording of a document keeps its meaning word by word; the words beside the map are given with a literal back-translation in the pull request.
4. Translate the ten texts from the English, sentence by sentence, with the same citations. Names come from the records' names in that language; a name that a record lacks stays in Latin letters.
5. Set direction, typeface and line height by the design; numbers and dates in the form of that language; the Hijri year stays.
6. Search: 20 questions in the language find the ten pages. The reader reads every page beside the English. Repair, and read again.
7. Look at the ten pages at the six screens of A-70 in both themes. Write what a full translation would take: words, pages, strings, readers.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No bulk translation: not one page more than ten.
- A translation does not soften or sharpen a sentence. The words that a frame leaves to others have their counterpart in the new language: list them.
- The page says that it was translated by an AI model and read by whom.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a word of the museum's own voice has no neutral word in that language.

## Done when

| Command | Result |
|---|---|
| `find dist/<language> -name index.html` piped to `wc -l`, and `grep -L hreflang` over them | 10; and nothing |
| `python3 -I -c "import json;a,b=[json.load(open(f'site/strings/{x}.json')) for x in ('en','<language>')];print(sorted(set(a)-set(b)))"` | `[]` |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-81-search.md 20` | 0 open |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-81-reader.md 10` | 0 open |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: the estimate for the whole museum.
