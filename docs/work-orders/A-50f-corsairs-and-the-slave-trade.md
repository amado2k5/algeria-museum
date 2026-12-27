# A-50f · Corsairs and captives; the slave trade across the Sahara

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-19a; A-26; A-30b; A-08a |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction; with the framed orders it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/order.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus or one Sonnet |
| Size | 2 pages, each with an agreed core of 300 to 600 words and two or three accounts, counted from two rows of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Visitors read how people were taken at sea and held on both shores of the Mediterranean, and how people were enslaved, marched across the Sahara and sold in the towns and oases of this land.

## Read

- “A framed page”, “Records by hand”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole, as it stands on `main` after the pull request `design-repairs`; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 9.
- `docs/engineering/03-information-architecture.md`, section 2.25; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frame of this order:**

1. **The row “Corsairs and captives, 1516 to 1830”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: Ottoman, Algerian and European records; ransom registers.
   - Perspectives, in this order: Academic consensus; accounts of the captives of each side.
   - The museum's own words: "the corsairs of the Regency of Algiers"; "captives" on both shores; ransomed, enslaved.
   - Left to those who use them: "Barbary"; "pirates" outside quotation; "nest of pirates"; "holy war at sea" in the museum's voice.

2. **The row “The slave trade across the Sahara; the Black Algerians of the oases”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A and D.
   - The agreed core is taken from: Travellers' and official records; academic studies.
   - Perspectives, in this order: Academic consensus; the community's own account.
   - The museum's own words: enslaved, marched, sold, freed.
   - Left to those who use them: words of rank used as praise or insult.

- **Sources, in the order in which they are opened:** Corsairs: Dan 1649 and the registers of ransom; Grammont 1887; Shaler 1826; studies on Muslim captives at Malta, Livorno, Marseille and Spain, first Hershenzon 2018. Slave trade: Barth 1857, Duveyrier 1864, Daumas 1845 and Martin 1908 as witnesses of their year; the studies that the table of step 2 names; the article “Trans-Saharan slave trade” (revision 1389636303) for the way to them. A study on a closed host is named by title and link, and no sentence rests on it.
- **Example, finished and read twice:** `content/en/state/rustamids.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/were-the-ibadis-kharijites.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; its lengths are no measure.
- **Files that this order writes:** `content/en/topic/corsairs-and-captives.md`, `content/en/topic/slave-trade-across-the-sahara.md`, each with its `.cites.json`; `ingest/selected/violence.json`; `schema/perspectives.json`; `docs/engineering/05-editorial-frames.md` (the lines of section 1 for new labels); `content/reviews/pages.json`; `docs/work-orders/proof/A-50f-five.md`; `ingest/own-manifest.jsonl`; the records in `data/topic/` by the import.

## Steps

1. Branch `wo/A-50f-corsairs-and-the-slave-trade` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. **First, look. The document of each account:**

   | Page | Label | Needed or wished | The document | On 26 December 2026 |
   |---|---|---|---|---|
   | `topic/corsairs-and-captives` | Academic consensus | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: Daniel Hershenzon, The Captive Sea, 2018 | not in hand |
   | `topic/corsairs-and-captives` | The captives in Algiers' own account | needed | Emanuel d'Aranda, Relation de la captivité, 1656 | not in hand |
   | `topic/corsairs-and-captives` | The captives in Europe's own account | needed | A letter of a named Muslim captive, as Hershenzon prints it | not in hand |
   | `topic/slave-trade-across-the-sahara` | Academic consensus | needed | Benjamin Claude Brower, “Rethinking Abolition in Algeria”, Cahiers d'études africaines 195, 2009 | not in hand |
   | `topic/slave-trade-across-the-sahara` | The Black Algerians of the oases' own account | needed | Look for it, as the paragraph below says | none known |

   For each needed account that says “none known”, look for real before a line is written: the community's own associations, churches, foundations, newspapers and archives; the ministry's site and the official journal of the state; open books and theses; each host after its `robots.txt`. “In hand” means that its text can be opened today: a saved file of the slice, or an address that was opened on 26 December 2026; some were read through a tool that sums a page up, so read each whole. “Not in hand” means that it has to come. **Look into `docs/work-orders/accounts-found.md` (A-08a) for each of these first.** When both tables have a document for one account, the open one that speaks most directly on the subject comes first, and both may be cited. The studies were named from general knowledge: read the title page before you cite one, and let no academic account rest on a book in copyright alone. Write into the pull request where you looked and what you found. Then “An account that has no source” of the README decides for each page.

   **With what is in hand today these would wait,** as a warning and no decision, because A-08a and your own search may fill the gap: `topic/corsairs-and-captives` (not in hand: Academic consensus; The captives in Algiers' own account; The captives in Europe's own account); `topic/slave-trade-across-the-sahara` (not in hand: Academic consensus; The Black Algerians of the oases' own account).
3. **The records, complete,** in `ingest/selected/violence.json`, with the step `{ "name": "violence", "run": "selected", "stage": "library", "list": "violence" }` at the end of `ingest/order.json`. A-04 left the importer's own records of these subjects out, so nothing comes twice.

   | `id` | `kind` | `label` | `desc` | Years | Wikidata | `tie`, and the edge |
   |---|---|---|---|---|---|---|
   | `topic/corsairs-and-captives` | history | Corsairs and captives, 1516 to 1830 | How ships of the Regency of Algiers and of Christian states took people at sea, and how captives lived, were ransomed or enslaved on both shores. | from 1516 to 1830 | Q899359 | “The corsairs sailed from Algiers.” `["in_period","period/regency-of-algiers"]` |
   | `topic/slave-trade-across-the-sahara` | history | The slave trade across the Sahara | How people were enslaved, marched across the Sahara and sold in the oases and the towns of the north. | none | Q104778119 | “The roads led through the Touat, the Tidikelt, Ouargla and Ghadames.” `["in_area","area/deep-sahara"]` |

   Each has `"flags":["contested","below-floor"]`, `"imp":2`, `x.frame` and `x.tensions` as the next step gives them (**the record of a page that waits has neither:** “A page that waits” of the README), and `src` with every source of the page. `below-floor` says that the page waits: it goes out of the list when both readers' lines stand. `contested` stays for good. The tie and each year are read in a source, which stands in `x.s.tie` and `x.s`: where the source says it otherwise, write what the source says. The ids in the edges and in `way_out` are proposals wherever the slice has no such record: find each by its name or number in `data/` and write the id that the importer gave. A Q number stands in `ext` as `{"wikidata":{"id":"Q…","line":"<path of the item>"}}`; “none” means that no number is written.
4. **The frames,** one entry each in `frames` of `schema/perspectives.json`, and `x.frame` of the record. A card reaches its page by one row in `CARDS` of `site/templates/record.ts`, record id to the slugs of its cards; a record by hand has them in `x.tensions` too. The labels stand in this order, letter by letter. A label that the table of step 2 calls wished stands in the frame only when its account has a source; a page that waits has no entry, no row in `CARDS` and no card:

   | Record | `frame` | `kind` | `labels`, in order | `left_to_others` | `way_out` | Cards |
   |---|---|---|---|---|---|---|
   | `topic/corsairs-and-captives` | `corsairs-and-captives` | A, `order` modern | Academic consensus; The captives in Algiers' own account; The captives in Europe's own account | Barbary; pirates; nest of pirates; holy war at sea | `monument/casbah-of-algiers` | none |
   | `topic/slave-trade-across-the-sahara` | `slave-trade-across-the-sahara` | A, `order` modern | Academic consensus; The Black Algerians of the oases' own account | Haratin | `place/timimoun` | none |

   New in `labels` of `schema/perspectives.json`, added in this pull request: `The captives in Algiers' own account`; `The captives in Europe's own account`; `The Black Algerians of the oases' own account`. Section 1 of the frames does not name the communities “The captives in Algiers' own account”; “The captives in Europe's own account” as such, while the row of section 2 asks for the account: add the line to section 1 in the same pull request, and name it there for the session that leads this folder. `Academic consensus` becomes `Academic debate`, or the other way, when the studies that were read say so.
5. **Whose voice each source is.** Yes: its author or its publisher belongs to the community or is the state, and the first sentence of the account names both and the day. No: it may stand in the agreed core or in the academic account only.

   | Source | The holder's own voice |
   |---|---|
   | Dan 1649 | no: a priest who bought captives free; captives' letters that he prints in full: yes |
   | Grammont 1887; Shaler 1826 | no: a historian; a consul |
   | the book or letter of a captive in Algiers | yes for `The captives in Algiers' own account`; say whose hand wrote it |
   | the petition or letter of a Muslim captive at Malta, Livorno, Marseille or in Spain | yes for `The captives in Europe's own account` |
   | Barth, Duveyrier, Daumas, Martin | no: witnesses of their year |
   | words of a descendant in the oases, printed with a name | yes for the Black Algerians of the oases |

   A source that this table does not have is judged by “An account that has no source” of the README before a sentence rests on it.
6. **Two shores, one measure:** the same questions for both: who took, how many by which count, how they lived, who could buy freedom, who did not come home. The accounts are `The captives in Algiers' own account` and `The captives in Europe's own account`, each from a captive's own words.
7. **The slave trade:** from where, along which roads, to whom; the work in the gardens and houses; the law of 1848 and that the trade went on after it, as far as a source says it; what descendants say today, by the page of the Black Algerians of the oases. The slave trade of the corsairs (Q4859497, in `contested` by A-04) is told on the page of the captives.
8. Two fresh readers for each page and each card, one after the other, as “A framed page” says. Repair, read again, write the lines. **A page that waits** gets its row in `docs/work-orders/QUESTIONS.md`, with the id of the record written with its class, and nothing else (“A page that waits” of the README). For each other page take `below-floor` out of the list, import, build, and run `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- “Barbary” and “pirates” stand only in the titles of sources and in quotations. No total for all captives stands without its author and the way it was reached.
- No word of Islam or of Christianity as the cause: what each side said of its reasons is attributed.
- No picture of a slave market.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a captive's book was written by another hand: say so.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/topic/corsairs-and-captives.md content/en/topic/slave-trade-across-the-sahara.md` | 300 to 600 words in the agreed core; two accounts or more, each 100 to 200 words with a citation of its holder, or at most one stated gap, which needs no citation. That the longest is more than 1.5 times the shortest is a warning: the page then says that the sources say no more |
| `python3 -I docs/work-orders/proof.py framed A-50f` | each record of the table has `x.frame`, the flag `contested`, and its frame with every needed label; a wished label that is missing is named after `:: end`. A record that waits has its row in `docs/work-orders/QUESTIONS.md`, and no `x.frame`, no `x.tensions`, no entry in `frames` and no text |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-50f-five.md 5 content/en/topic/corsairs-and-captives.md content/en/topic/slave-trade-across-the-sahara.md` | 5 rows for each page, 0 open: one row for each of the five tests: page, test, the sentence that was looked at, and last the reader's answer. Test 1: a historian who estimates the number of captives is told with the way of the estimate and with the answers to it. |
| `for p in topic/corsairs-and-captives topic/slave-trade-across-the-sahara; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check second-reader` | all pass, and none names a page of this order |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by page: accounts with their sources, accounts that are missing and why, the answers of the readers.
