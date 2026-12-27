# A-61 · Search in every script

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-09; A-31 for the names of languages |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction; no other order touches `schema/search.json` and `schema/search-guides.json` |
| Model | Sonnet |
| Size | 50 guides, 12 typed queries and 40 known people (`floors` of `museum.json`), and a list of 200 questions |
| Second reader | no |

## Goal

Whoever types a name finds it: “Béjaïa”, “Bejaia”, “Bougie”, “Bgayet”, “بجاية”, and a name in Tifinagh. A question that the museum cannot answer gets an honest sentence.

## Read

- `docs/engineering/03-information-architecture.md`, section 2.31: the spellings that count as one, and the exact words of each state; `docs/engineering/02-journeys.md`, sections 2.6 and 2.8.

## Inputs

- `schema/search.json` and `schema/search-guides.json` of the slice (`guides` is empty, `first` has the slice's rows, `start.people` is empty); shape in the engine's `fixture/schema/search-guides.json`.
- The records of A-02 to A-09 and their names.
- **Example** of a row of the 200: `| بجاية | Arabic | a town | place/bejaia | place/bejaia | came-first |`.
- Files that this order writes: the two schema files, `docs/work-orders/search-200.md`, `docs/work-orders/proof/A-61-search.mjs`. Not to be touched: the engine's search and `site/scripts/find.js`, except by a repair that a check asks for. If a repair adds or takes away a file under `/search/`, `search` of `site/promises.json` changes with it.

## Steps

1. Branch `wo/A-61-search` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. Write `docs/work-orders/search-200.md`: 200 invented questions as people ask them: the words, script and language, the kind, the id that must be the first answer (“none” where the museum has nothing), the id that came first, and last the verdict: `came-first`, `rightly-none`, or the reason of the miss. At least 50 in Arabic, 25 in Kabyle letters, 10 in Tifinagh, 40 French spellings with and without accents, 25 old or French names (Bône, Philippeville, Orléansville, Bougie), 20 villages and small towns, 10 that must find nothing: things, places and spellings, and no person among them.
3. The spellings of section 2.31 go into `schema/search.json`, one fold at a time: run the 200 questions after each, and drop a fold that breaks an answer. The forms: hamza and alif, ta marbuta and ha, alif maqsura and ya; accents and cedilla; ɛ, ɣ, č, ǧ and the letters with dots; Tifinagh beside its letters; ou/u/w, dj/j, ch/sh, gh/r; with and without el- or al-.
4. 50 guides in `schema/search-guides.json`: the words that people type, a plain title, two to four pages. Every period, every land, every people with a page and every header word has one.
5. `first`: for each name that several records share (Tlemcen the town, the province and the kingdom), the page that comes first, with a reason in the pull request.
6. `start.people`: 40 known people from at least ten periods and five lands, women among them, none under a frame. `typed`: 12 questions of the list with their answers.
7. Write `docs/work-orders/proof/A-61-search.mjs`: it asks the names index of `dist/` with the functions that the engine's own check uses (`tools/check/search.ts` is the pattern) and writes the last two columns. Run it on the built site, repair, and run it again.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A word that a frame leaves to its users leads to the page of the subject, and is never the title or the first line of the answer.
- A question for a blocked organisation finds nothing, and no guide or list mentions that it was left out: such a question does not stand in the list of 200 either.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a private person who may be living is found by a name that the museum should not know.

## Done when

| Command | Result |
|---|---|
| `node docs/work-orders/proof/A-61-search.mjs`, then `python3 -I docs/work-orders/proof.py table docs/work-orders/search-200.md 200` | 200 rows, 0 open |
| `grep -c -e came-first -e rightly-none docs/work-orders/search-200.md` | 190 or more; the 10 that must find nothing are all right |
| `python3 -I -c "import json;d=json.load(open('schema/search-guides.json'));print(len(d['guides']),len(d['start']['people']),len(d['typed']))"` | 50 or more, 40 and 12 or more |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: the result by script and kind of question.
