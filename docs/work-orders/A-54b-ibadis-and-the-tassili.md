# A-54b · The Ibadis today, and the paintings of the Tassili

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-30c; A-11; A-16 |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction, but not A-30a, A-30b, A-30c and A-53, which write `ingest/selected/communities.json` too |
| Model | Opus; both readers Opus or one Sonnet |
| Size | 2 pages and 1 card, counted from two rows of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

The Ibadi community of today has its page, with its own account first. The paintings of the Tassili have theirs, with what is known of their age and how it is known.

## Read

- “A framed page”, “Records by hand”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 9.
- `docs/engineering/03-information-architecture.md`, section 2.25; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frame of this order:**

1. **The row “The Ibadis of Tahert, Sedrata and the M'zab”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: D and F.
   - The agreed core is taken from: Ibadi chronicles; Sunni and other chronicles, each with its date.
   - Perspectives, in this order: On the page about the community (D): Ibadi account in the community's own words; Academic consensus. On the question on which Muslims differ (F): Sunni sources first; Academic consensus or debate; Ibadi account.
   - The museum's own words: "Ibadi"; founded, ruled, moved, built.
   - Left to those who use them: "Kharijite" as a name for the Ibadis, which they reject; "sect"; "heretics".

2. **The row “The paintings of the Tassili”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: E and G.
   - The agreed core is taken from: the published surveys; the dating studies.
   - Perspectives, in this order: Academic consensus or debate; Tuareg account.
   - The museum's own words: "painted", "engraved", "copied in the 1950s".
   - Left to those who use them: "Martians"; "great god"; names that the first copyists gave, outside quotation.

- **Sources, in the order in which they are opened:** Ibadis: the chronicle of Abu Zakariyya; the note of Muhammad Atfiyyash; a source of today of the community in the M'zab, which is missing; Aillet 2012, Agabi 2000, Prevost 2012. Paintings: the article “Tassili n'Ajjer” (revision 1391419712) and “Saharan rock art” (1384073349) for the way to the studies; open dating studies in the harvest; Duveyrier 1864 for what Tuareg told a traveller. A study on a closed host is named by title and link, and no sentence rests on it.
- **Example, finished and read twice:** `content/en/state/rustamids.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/were-the-ibadis-kharijites.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; its lengths are no measure.
- **Files that this order writes:** `content/en/group/ibadis.md`, `content/en/topic/paintings-of-the-tassili.md`, each with its `.cites.json`; `content/tensions/how-old-the-paintings-of-the-tassili-are.json`; `ingest/selected/communities.json`; `schema/perspectives.json`; `site/templates/record.ts` (`CARDS`); `content/reviews/pages.json`; `docs/work-orders/proof/A-54b-five.md`; `ingest/own-manifest.jsonl`; the records in `data/group/`, `data/topic/` by the import.

## Steps

1. Branch `wo/A-54b-ibadis-and-the-tassili` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. **The records, complete,** in `ingest/selected/communities.json`, with the step `{ "name": "communities", "run": "selected", "stage": "library", "list": "communities" }` at the end of `ingest/order.json`. A-04 left the importer's own records of these subjects out, so nothing comes twice.

   | `id` | `kind` | `label` | `desc` | Years | Wikidata | `tie`, and the edge |
   |---|---|---|---|---|---|---|
   | `group/ibadis` | religious-community | Ibadis | Muslims of the Ibadi school; in Algeria they live above all in the M'zab and at Ouargla. | none | Q243551 | “Ibadis founded Tahert, Sedrata and the towns of the M'zab.” `["lived_in","place/ghardaia"]` |
   | `topic/paintings-of-the-tassili` | art-form | The paintings of the Tassili | Pictures painted and engraved on the rocks of the Tassili n'Ajjer over thousands of years. | none | none | “The rocks stand in the Tassili n'Ajjer.” `["in_area","area/deep-sahara"]` |

   Each has `"flags":["contested","below-floor"]`, `"imp":2`, `x.frame` and `x.tensions` as the next step gives them, and `src` with every source of the page. `below-floor` says that the page waits: it goes out of the list when both readers' lines stand. `contested` stays for good. The tie and each year are read in a source, which stands in `x.s.tie` and `x.s`: where the source says it otherwise, write what the source says. The ids in the edges and in `way_out` are proposals wherever the slice has no such record: find each by its name or number in `data/` and write the id that the importer gave. A Q number stands in `ext` as `{"wikidata":{"id":"Q…","line":"<path of the item>"}}`; “none” means that no number is written.
   - `topic/paintings-of-the-tassili`: No identifier: Q190048 is the plateau and Q1653440 the rock art of the whole Sahara.
3. **The frames,** one entry each in `frames` of `schema/perspectives.json`, and `x.frame` of the record. A card reaches its page by one row in `CARDS` of `site/templates/record.ts`, record id to the slugs of its cards; a record by hand has them in `x.tensions` too. The labels stand in this order, letter by letter:

   | Record | `frame` | `kind` | `labels`, in order | `left_to_others` | `way_out` | Cards |
   |---|---|---|---|---|---|---|
   | `group/ibadis` | `ibadis` | D | The Ibadis' own account; Academic consensus | Kharijite; sect; heretics | `place/ghardaia` | `were-the-ibadis-kharijites` |
   | `topic/paintings-of-the-tassili` | `paintings-of-the-tassili` | E, `order` ancient | Academic debate; The Tuareg's own account | Martians; great god | `place/djanet` | `how-old-the-paintings-of-the-tassili-are` |

   New in `labels` of `schema/perspectives.json`, added in this pull request: `The Ibadis' own account`; `The Tuareg's own account`. Section 1 of the frames does not name the communities “The Ibadis' own account” as such, while the row of section 2 asks for the account: add the line to section 1 in the same pull request, and name it there for the session that leads this folder. An account that has no source follows “An account that has no source” of the README; a finding of the United Nations whose paper nobody could read is left out of `labels` and named in the closing part. `Academic consensus` becomes `Academic debate`, or the other way, when the studies that were read say so.
4. **Whose voice each source is.** Yes: its author or its publisher belongs to the community or is the state, and the first sentence of the account names both and the day. No: it may stand in the agreed core or in the academic account only.

   | Source | The holder's own voice |
   |---|---|
   | the chronicle of Abu Zakariyya; the note of Muhammad Atfiyyash | yes for the Ibadis; name Masqueray as the one who prints |
   | Aillet 2012; Agabi 2000; Prevost 2012 | no: the academic account |
   | what Tuareg told Duveyrier in 1864 | no, unless he prints their own words with a name |
   | a statement of a Tuareg association or guide of Djanet on the paintings | yes for the Tuareg |
   | the articles “Tassili n'Ajjer” and “Saharan rock art” | no: the way to the studies |

   A source that this table does not have is judged by “An account that has no source” of the README before a sentence rests on it.
5. **The page of the Ibadis is of kind D** and tells the community: its own account first, then the academic one. The question whether they were Kharijites stays on the finished page `state/rustamids` and its card: here one sentence and the link. The card `were-the-ibadis-kharijites` gets a second row in `CARDS` and is not changed.
6. **The label `The Ibadis' own account`** is new. Section 1 of the frames lacks it, and the row of section 2 asks for it: add it to both files in this pull request.
7. **The paintings:** what was painted and engraved, in which order the styles are set and by whom; who copied them in the 1950s, how the copies harmed the paintings and which copies were false, as far as a source says it. **The card “How old the paintings of the Tassili are”:** one reading for each method of dating with its result and its doubt, all under `Academic debate`.
8. Two fresh readers for each page and each card, one after the other, as “A framed page” says. Repair, read again, write the lines. Then take `below-floor` out of the list, import, build, and run `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- “Kharijite”, “sect” and “heretics” stand only with the one who uses them, and never in a title or a file name of this order.
- The names that the first copyists gave to pictures stand in quotation marks. What a picture “means” is attributed.
- No place of a painting is given nearer than its plateau: visitors have harmed them.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a study dates one panel and is quoted for all: say what it dated.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200 content/en/group/ibadis.md` | 400 to 700 words on the whole page; two accounts or more, each 100 to 200 words with a citation of its holder, or at most one stated gap. That the longest is more than 1.5 times the shortest is a warning: the page then says that the sources say no more |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/topic/paintings-of-the-tassili.md` | 300 to 600 words in the agreed core; two accounts or more, each 100 to 200 words with a citation of its holder, or at most one stated gap. That the longest is more than 1.5 times the shortest is a warning: the page then says that the sources say no more |
| `python3 -I docs/work-orders/proof.py framed A-54b` | each record of the table has `x.frame`, the flag `contested`, and its frame with every label of the table; only a finding of the United Nations whose paper nobody could read may be missing, and is named after `:: end`. A record that waits has its row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-54b-five.md 10` | 0 open: one row for each page and each of the five tests: page, test, the sentence that was looked at, and last the reader's answer. Test 1: Aillet's argument on the old lists of sects is told to its end, not by its first sentence. |
| `ls content/tensions/how-old-the-paintings-of-the-tassili-are.json` | 1; each has its two readers' line, or a row in `docs/work-orders/QUESTIONS.md` |
| `for p in group/ibadis topic/paintings-of-the-tassili; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check second-reader` | all pass, and none names a page of this order |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by page: accounts with their sources, accounts that are missing and why, the answers of the readers.
