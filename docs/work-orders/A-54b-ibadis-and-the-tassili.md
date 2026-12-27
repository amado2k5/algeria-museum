# A-54b · The Ibadis today, and the paintings of the Tassili

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-30c; A-11; A-16; A-08a |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction, but not A-30a, A-30b, A-30c and A-53, which write `ingest/selected/communities.json` too |
| Model | Opus; both readers Opus or one Sonnet |
| Size | 2 pages and 1 card, counted from two rows of the frames; how many wait is said in step 2 |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

The paintings of the Tassili have their page, with what is known of their age and how it is known. The Ibadi community of today gets its page as soon as a text that the community publishes today has been read; until then the page waits, and nobody else speaks for it.

## Read

- “A framed page”, “Records by hand”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole, as it stands on `main` after the pull request `design-repairs`; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 9.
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

- **Sources, in the order in which they are opened:** Ibadis: a text of today of the community of the M'zab, looked for in step 6; Aillet 2012, Agabi 2000, Prevost 2012. **The chronicle of Abu Zakariyya and the note of Muhammad Atfiyyash are sources of the pages on Tahert and on the scholars, and no account of the community of today.** Paintings: the article “Tassili n'Ajjer” (revision 1391419712) and “Saharan rock art” (1384073349) for the way to the studies; the studies that the table of step 2 names, and any other dating study of the harvest; Duveyrier 1864 for what Tuareg told a traveller. A study on a closed host is named by title and link, and no sentence rests on it.
- **Example, finished and read twice:** `content/en/state/rustamids.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/were-the-ibadis-kharijites.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; its lengths are no measure.
- **Files that this order writes:** `content/en/group/ibadis.md`, `content/en/topic/paintings-of-the-tassili.md`, each with its `.cites.json`; `content/tensions/how-old-the-paintings-of-the-tassili-are.json`; `ingest/selected/communities.json`; `schema/perspectives.json`; `docs/engineering/05-editorial-frames.md` (the lines of section 1 for new labels); `site/templates/record.ts` (`CARDS`); `content/reviews/pages.json`; `docs/work-orders/proof/A-54b-five.md`; `ingest/own-manifest.jsonl`; the records in `data/group/`, `data/topic/` by the import.

## Steps

1. Branch `wo/A-54b-ibadis-and-the-tassili` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. **First, look. The document of each account:**

   | Page | Label | Needed or wished | The document | On 26 December 2026 |
   |---|---|---|---|---|
   | `group/ibadis` | The Ibadis' own account | needed | No text of today was read whole: step 6 names the pages of the Tourath Association, which were opened once, and the order in which to look | none known |
   | `group/ibadis` | Academic consensus | needed | Aillet 2012, Prevost 2012 and Agabi 2000, all three among the saved files of the slice (`openedition/`) | in hand |
   | `topic/paintings-of-the-tassili` | Academic debate | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: Mercier and others on the dating of the deposits beside the paintings of the Tassili, Quaternary Geochronology, 2012 | not in hand |
   | `topic/paintings-of-the-tassili` | The Tuareg's own account | needed | Look for it, as the paragraph below says | none known |

   For each needed account that says “none known”, look for real before a line is written: the community's own associations, churches, foundations, newspapers and archives; the ministry's site and the official journal of the state; open books and theses; each host after its `robots.txt`. “In hand” means that its text can be opened today: a saved file of the slice, or an address that was opened on 26 December 2026; some were read through a tool that sums a page up, so read each whole. “Not in hand” means that it has to come. **Look into `docs/work-orders/accounts-found.md` (A-08a) for each of these first.** When both tables have a document for one account, the open one that speaks most directly on the subject comes first, and both may be cited. The studies were named from general knowledge: read the title page before you cite one, and let no academic account rest on a book in copyright alone. Write into the pull request where you looked and what you found. Then “An account that has no source” of the README decides for each page.

   **With what is in hand today these would wait,** as a warning and no decision, because A-08a and your own search may fill the gap: `group/ibadis` (its own account is not in hand); `topic/paintings-of-the-tassili` (not in hand: Academic debate; The Tuareg's own account).
3. **The records, complete,** in `ingest/selected/communities.json`, with the step `{ "name": "communities", "run": "selected", "stage": "library", "list": "communities" }` at the end of `ingest/order.json`. A-04 left the importer's own records of these subjects out, so nothing comes twice.

   | `id` | `kind` | `label` | `desc` | Years | Wikidata | `tie`, and the edge |
   |---|---|---|---|---|---|---|
   | `group/ibadis` | religious-community | Ibadis | Muslims of the Ibadi school; in Algeria they live above all in the M'zab and at Ouargla. | none | Q243551 | “Ibadis founded Tahert, Sedrata and the towns of the M'zab.” `["lived_in","place/ghardaia"]` |
   | `topic/paintings-of-the-tassili` | art-form | The paintings of the Tassili | Pictures painted and engraved on the rocks of the Tassili n'Ajjer over thousands of years. | none | none | “The rocks stand in the Tassili n'Ajjer.” `["in_area","area/deep-sahara"]` |

   Each has `"flags":["contested","below-floor"]`, `"imp":2`, `x.frame` and `x.tensions` as the next step gives them (**the record of a page that waits has neither:** “A page that waits” of the README), and `src` with every source of the page. `below-floor` says that the page waits: it goes out of the list when both readers' lines stand. `contested` stays for good. The tie and each year are read in a source, which stands in `x.s.tie` and `x.s`: where the source says it otherwise, write what the source says. The ids in the edges and in `way_out` are proposals wherever the slice has no such record: find each by its name or number in `data/` and write the id that the importer gave. A Q number stands in `ext` as `{"wikidata":{"id":"Q…","line":"<path of the item>"}}`; “none” means that no number is written.
   - `topic/paintings-of-the-tassili`: No identifier: Q190048 is the plateau and Q1653440 the rock art of the whole Sahara.
4. **The frames,** one entry each in `frames` of `schema/perspectives.json`, and `x.frame` of the record. A card reaches its page by one row in `CARDS` of `site/templates/record.ts`, record id to the slugs of its cards; a record by hand has them in `x.tensions` too. The labels stand in this order, letter by letter. A label that the table of step 2 calls wished stands in the frame only when its account has a source; a page that waits has no entry, no row in `CARDS` and no card:

   | Record | `frame` | `kind` | `labels`, in order | `left_to_others` | `way_out` | Cards |
   |---|---|---|---|---|---|---|
   | `group/ibadis` | `ibadis` | D | The Ibadis' own account; Academic consensus | Kharijite; sect; heretics | `place/ghardaia` | `were-the-ibadis-kharijites` |
   | `topic/paintings-of-the-tassili` | `paintings-of-the-tassili` | E, `order` ancient | Academic debate; The Tuareg's own account | Martians; great god | `place/djanet` | `how-old-the-paintings-of-the-tassili-are` |

   New in `labels` of `schema/perspectives.json`, added in this pull request: `The Ibadis' own account`; `The Tuareg's own account`. `Academic consensus` becomes `Academic debate`, or the other way, when the studies that were read say so.
5. **Whose voice each source is.** Yes: its author or its publisher belongs to the community or is the state, and the first sentence of the account names both and the day. No: it may stand in the agreed core or in the academic account only.

   | Source | The holder's own voice |
   |---|---|
   | the chronicle of Abu Zakariyya; the note of Muhammad Atfiyyash | no for the community of today; yes for the Ibadis of their own time, on the pages of Tahert and of the scholars |
   | a page of the Tourath Association by an author of the M'zab | yes, when it says who the Ibadis are; name author, association and the day on which it was read |
   | Aillet 2012; Agabi 2000; Prevost 2012 | no: the academic account |
   | what Tuareg told Duveyrier in 1864 | no, unless he prints their own words with a name |
   | a statement of a Tuareg association or guide of Djanet on the paintings | yes for the Tuareg |
   | the articles “Tassili n'Ajjer” and “Saharan rock art” | no: the way to the studies |

   A source that this table does not have is judged by “An account that has no source” of the README before a sentence rests on it.
6. **The page of the Ibadis waits until a text that the community of the M'zab publishes today has been read.** Look for it in this order, each host after its `robots.txt`: the Tourath Association of Ghardaïa, https://tourath.org/, whose pages were opened once on 26 December 2026: “جمعية التراث من الخاطرة إلى الترسيم” says what the association is for, and the article of Mustapha ben Salah Bajou on how the Ibadis of Algeria deal with others says that the Ibadi school is a school of Islam that parted from the Kharijites; other pages of that site on the Ibadi school are by authors of Oman or Egypt and are no voice of the M'zab; then an association for the heritage of the M'zab; then a council of a mosque or of the scholars (the azzaba); then point 11 of the README's list. Read the text whole, in Arabic. **If it says in the community's own words who the Ibadis are, the page is written; if none does, it waits.**
7. **The page of the Ibadis is of kind D** and tells the community: its own account first, then the academic one. The question whether they were Kharijites stays on the finished page `state/rustamids` and its card: here one sentence and the link. The card `were-the-ibadis-kharijites` gets a second row in `CARDS` and is not changed.
8. **The label `The Ibadis' own account`** comes into section 1 of the frames with the pull request `design-repairs`. If `main` lacks it, add the line. `labels` of `schema/perspectives.json` gets it here, when the page is written.
9. **The paintings:** what was painted and engraved, in which order the styles are set and by whom; who copied them in the 1950s, how the copies harmed the paintings and which copies were false, as far as a source says it. **The card “How old the paintings of the Tassili are”:** one reading for each method of dating with its result and its doubt, all under `Academic debate`. The card waits with its page.
10. Two fresh readers for each page and each card, one after the other, as “A framed page” says. Repair, read again, write the lines. **A page that waits** gets its row in `docs/work-orders/QUESTIONS.md`, with the id of the record written with its class, and nothing else (“A page that waits” of the README). For each other page take `below-floor` out of the list, import, build, and run `addresses:lock`.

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
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200 content/en/group/ibadis.md` | 400 to 700 words on the whole page; two accounts or more, each 100 to 200 words with a citation of its holder, or at most one stated gap, which needs no citation. That the longest is more than 1.5 times the shortest is a warning: the page then says that the sources say no more |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/topic/paintings-of-the-tassili.md` | 300 to 600 words in the agreed core; two accounts or more, each 100 to 200 words with a citation of its holder, or at most one stated gap, which needs no citation. That the longest is more than 1.5 times the shortest is a warning: the page then says that the sources say no more |
| `python3 -I docs/work-orders/proof.py framed A-54b` | each record of the table has `x.frame`, the flag `contested`, and its frame with every needed label; a wished label that is missing is named after `:: end`. A record that waits has its row in `docs/work-orders/QUESTIONS.md`, and no `x.frame`, no `x.tensions`, no entry in `frames` and no text |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-54b-five.md 5 content/en/group/ibadis.md content/en/topic/paintings-of-the-tassili.md` | 5 rows for each page, 0 open: one row for each of the five tests: page, test, the sentence that was looked at, and last the reader's answer. Test 1: Aillet's argument on the old lists of sects is told to its end, not by its first sentence. |
| `ls content/tensions/how-old-the-paintings-of-the-tassili-are.json` | 1; each has its two readers' line, or a row in `docs/work-orders/QUESTIONS.md` |
| `for p in group/ibadis topic/paintings-of-the-tassili; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check second-reader` | all pass, and none names a page of this order |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by page: accounts with their sources, accounts that are missing and why, the answers of the readers.
