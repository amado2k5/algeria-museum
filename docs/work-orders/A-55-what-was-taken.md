# A-55 · What was taken: skulls, a cannon, archives, objects

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-05; A-19b; A-19d; A-08a |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction; with the framed orders it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/order.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus or one Sonnet |
| Size | 4 pages and 1 card, counted from the row of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Visitors read what was taken from Algeria, by whom, where it is now, what came back, and what each side says about the rest.

## Read

- “A framed page”, “Records by hand”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole, as it stands on `main` after the pull request `design-repairs`; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 9.
- `docs/engineering/03-information-architecture.md`, section 2.25; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frame of this order:**

1. **The row “The skulls of the resistance fighters kept in Paris; the cannon of Algiers at Brest; the archives taken in 1962; objects in French museums”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: G.
   - The agreed core is taken from: each holder's statement; French laws of return; the reports of the joint commission of historians.
   - Perspectives, in this order: Holder's statement, in the agreed core; Academic consensus; Official positions of Algeria and France.
   - The museum's own words: taken as trophies in <year>, kept at <place>, returned on <date>; the skulls are told in words and not shown.
   - Left to those who use them: "gift"; "collected"; "anthropological specimens" outside quotation.

- **Sources, in the order in which they are opened:** Each holder's own statement: the National Museum of Natural History in Paris, the French navy at Brest, the national archives overseas at Aix-en-Provence, the Louvre and the museum of the quai Branly; articles 11 and 12 of the Algerian law no. 26-10 of 12 May 2026; the statement of the French presidency of 17 October 2022, with the joint commission of historians; the report no. 239 (2020-2021) of the French Senate; Stora's report of January 2021; the article “Baba Merzoug” of the French Wikipedia for the way to the sources. Read each host's `robots.txt` in one command, and the page in a later one. A study on a closed host is named by title and link, and no sentence rests on it.
- **Example, finished and read twice:** `content/en/state/rustamids.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/were-the-ibadis-kharijites.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; its lengths are no measure.
- **Files that this order writes:** `content/en/event/skulls-returned-in-2020.md`, `content/en/object/cannon-of-algiers.md`, `content/en/topic/archives-taken-in-1962.md`, `content/en/topic/algerian-objects-in-french-museums.md`, each with its `.cites.json`; `content/tensions/whose-are-the-archives-of-1830-to-1962.json`; `ingest/selected/taken.json`; `schema/perspectives.json`; `site/templates/record.ts` (`CARDS`); `content/reviews/pages.json`; `docs/work-orders/proof/A-55-five.md`; `ingest/own-manifest.jsonl`; the records in `data/event/`, `data/object/`, `data/topic/` by the import.

## Steps

1. Branch `wo/A-55-what-was-taken` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. **First, look. The document of each account:**

   | Page | Label | Needed or wished | The document | On 26 December 2026 |
   |---|---|---|---|---|
   | `event/skulls-returned-in-2020` | Academic consensus | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: Ali Farid Belkadi, Boubaghla, 2014, by the historian who found the remains in Paris; and the report no. 239 (2020-2021) of the French Senate, at senat.fr, for the core | not in hand |
   | `event/skulls-returned-in-2020` | Official position of Algeria | needed | Law no. 26-10 of 12 May 2026 on French rule in Algeria, article 12, Official Journal no. 37 of 20 May 2026, pages 4 to 6, https://www.joradp.dz/FTP/jo-francais/2026/F2026037.pdf; the president's words of July 2020 by point 8 of the list | in hand |
   | `event/skulls-returned-in-2020` | Official position of France | needed | The statement of the French presidency of 17 October 2022 on the memory of colonisation and of the war, https://www.elysee.fr/emmanuel-macron/2022/10/17/memoire-de-la-colonisation-et-de-la-guerre-dalgerie | in hand |
   | `object/cannon-of-algiers` | Academic consensus | needed | Grammont 1887, in the table of A-08, on the harbour of Algiers; the article “Baba Merzoug” of the French Wikipedia is the way to later studies | not in hand |
   | `object/cannon-of-algiers` | Official position of Algeria | needed | Law no. 26-10 of 12 May 2026 on French rule in Algeria, article 11, Official Journal no. 37 of 20 May 2026, pages 4 to 6, https://www.joradp.dz/FTP/jo-francais/2026/F2026037.pdf: it asks for all that was taken and does not name the cannon | in hand |
   | `object/cannon-of-algiers` | Official position of France | wished | Its label is left out of the frame | none known |
   | `topic/archives-taken-in-1962` | Academic consensus | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: Todd Shepard, “Of Sovereignty”: Disputed Archives, American Historical Review, 2015 | not in hand |
   | `topic/archives-taken-in-1962` | Official position of Algeria | needed | Law no. 26-10 of 12 May 2026 on French rule in Algeria, article 11, Official Journal no. 37 of 20 May 2026, pages 4 to 6, https://www.joradp.dz/FTP/jo-francais/2026/F2026037.pdf | in hand |
   | `topic/archives-taken-in-1962` | Official position of France | needed | The statement of the French presidency of 17 October 2022 on the memory of colonisation and of the war, https://www.elysee.fr/emmanuel-macron/2022/10/17/memoire-de-la-colonisation-et-de-la-guerre-dalgerie | in hand |
   | `topic/algerian-objects-in-french-museums` | Academic consensus | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: Nabila Oulebsir, Les usages du patrimoine, 2004 | not in hand |
   | `topic/algerian-objects-in-french-museums` | Official position of Algeria | needed | Law no. 26-10 of 12 May 2026 on French rule in Algeria, article 11, Official Journal no. 37 of 20 May 2026, pages 4 to 6, https://www.joradp.dz/FTP/jo-francais/2026/F2026037.pdf | in hand |
   | `topic/algerian-objects-in-french-museums` | Official position of France | needed | Look for it, as the paragraph below says | none known |

   For each needed account that says “none known”, look for real before a line is written: the community's own associations, churches, foundations, newspapers and archives; the ministry's site and the official journal of the state; open books and theses; each host after its `robots.txt`. “In hand” means that its text can be opened today: a saved file of the slice, or an address that was opened on 26 December 2026; some were read through a tool that sums a page up, so read each whole. “Not in hand” means that it has to come. **Look into `docs/work-orders/accounts-found.md` (A-08a) for each of these first.** When both tables have a document for one account, the open one that speaks most directly on the subject comes first, and both may be cited. The studies were named from general knowledge: read the title page before you cite one, and let no academic account rest on a book in copyright alone. Write into the pull request where you looked and what you found. Then “An account that has no source” of the README decides for each page.

   **With what is in hand today these would wait,** as a warning and no decision, because A-08a and your own search may fill the gap: `object/cannon-of-algiers` (fewer than two accounts in hand; not in hand: Academic consensus); `topic/algerian-objects-in-french-museums` (not in hand: Academic consensus; Official position of France).
3. **The records, complete,** in `ingest/selected/taken.json`, with the step `{ "name": "taken", "run": "selected", "stage": "library", "list": "taken" }` at the end of `ingest/order.json`. A-04 left the importer's own records of these subjects out, so nothing comes twice.

   | `id` | `kind` | `label` | `desc` | Years | Wikidata | `tie`, and the edge |
   |---|---|---|---|---|---|---|
   | `event/skulls-returned-in-2020` | event | The skulls returned from Paris in July 2020 | Remains of people killed in the wars of the nineteenth century, taken to Paris as trophies, came back to Algeria. | from 2020 to 2020 | none | “The remains are of people who fought and died in Algeria.” `["in_period","period/independent-algeria"]` |
   | `object/cannon-of-algiers` | weapon | The cannon of Algiers at Brest | A long cannon of the harbour of Algiers, taken by the French in 1830; it stands at Brest. | none | Q430634 | “It stood at the harbour of Algiers.” `["in_period","period/regency-of-algiers"]` |
   | `topic/archives-taken-in-1962` | history | The archives taken in 1962 | Papers of the government of Algeria that France took to Aix-en-Provence before independence. | from 1961 to 1962 | none | “The papers were written in Algeria.” `["related_to","holder/archives-nationales-d-outre-mer"]` |
   | `topic/algerian-objects-in-french-museums` | history | Objects from Algeria in French museums | What museums in France say about how things from Algeria came to them. | from 1830 | none | “The objects were found or made in Algeria.” `["related_to","holder/louvre"]` |

   Each has `"flags":["contested","below-floor"]`, `"imp":2`, `x.frame` and `x.tensions` as the next step gives them (**the record of a page that waits has neither:** “A page that waits” of the README), and `src` with every source of the page. `below-floor` says that the page waits: it goes out of the list when both readers' lines stand. `contested` stays for good. The tie and each year are read in a source, which stands in `x.s.tie` and `x.s`: where the source says it otherwise, write what the source says. The ids in the edges and in `way_out` are proposals wherever the slice has no such record: find each by its name or number in `data/` and write the id that the importer gave. A Q number stands in `ext` as `{"wikidata":{"id":"Q…","line":"<path of the item>"}}`; “none” means that no number is written.
   - `event/skulls-returned-in-2020`: No identifier was read.
   - `topic/archives-taken-in-1962`: No identifier was read.
   - `topic/algerian-objects-in-french-museums`: No identifier was read.
4. **The frames,** one entry each in `frames` of `schema/perspectives.json`, and `x.frame` of the record. A card reaches its page by one row in `CARDS` of `site/templates/record.ts`, record id to the slugs of its cards; a record by hand has them in `x.tensions` too. The labels stand in this order, letter by letter. A label that the table of step 2 calls wished stands in the frame only when its account has a source; a page that waits has no entry, no row in `CARDS` and no card:

   | Record | `frame` | `kind` | `labels`, in order | `left_to_others` | `way_out` | Cards |
   |---|---|---|---|---|---|---|
   | `event/skulls-returned-in-2020` | `skulls-returned-in-2020` | G | Academic consensus; Official position of Algeria; Official position of France | gift; collected; anthropological specimens | `place/algiers` | none |
   | `object/cannon-of-algiers` | `cannon-of-algiers` | G | Academic consensus; Official position of Algeria; Official position of France | gift; collected | `monument/casbah-of-algiers` | none |
   | `topic/archives-taken-in-1962` | `archives-taken-in-1962` | G | Academic consensus; Official position of Algeria; Official position of France | gift; repatriated | `holder/algerian-national-archives` | `whose-are-the-archives-of-1830-to-1962` |
   | `topic/algerian-objects-in-french-museums` | `objects-in-french-museums` | G | Academic consensus; Official position of Algeria; Official position of France | gift; collected | `holder/national-museum-of-antiquities-and-islamic-arts` | none |

    `Academic consensus` becomes `Academic debate`, or the other way, when the studies that were read say so.
5. **Whose voice each source is.** Yes: its author or its publisher belongs to the community or is the state, and the first sentence of the account names both and the day. No: it may stand in the agreed core or in the academic account only.

   | Source | The holder's own voice |
   |---|---|
   | the statement of the museum, navy or archive that holds the thing | yes: the holder's statement, in the agreed core |
   | the statement of the French presidency of July 2020; a law of return | yes for `Official position of France` |
   | the statement of the Algerian presidency of July 2020; the Algerian National Archives | yes for `Official position of Algeria` |
   | law no. 26-10 of 12 May 2026, articles 11 and 12 | yes for `Official position of Algeria` |
   | the report of Benjamin Stora of January 2021 | no for France: a historian's report that the presidency ordered; the academic account |
   | the article “Baba Merzoug” | no: the way to the sources |

   A source that this table does not have is judged by “An account that has no source” of the README before a sentence rests on it.
6. **The page on the skulls is the example page of kind G** (section 7 of the frames): write it first, and let both readers finish it. It names those whose names the sources give, says how the remains came to Paris, how many came back in July 2020, that the return was at first a loan if a source says so, and what is still asked for. **In words: no picture, and none is linked as a picture.**
7. **The holder's statement** stands in the agreed core, attributed and dated. Then the academic account, then Algeria, then France.
8. **The card “Whose are the archives of 1830 to 1962”:** `Academic consensus`, `Official position of Algeria`, `Official position of France`, each dated and in the order of the page, and in `agreed` which papers went when.
9. **Objects in French museums:** what the holders of the harvest say about how things came to them, with counts from `data/object/`; no thing is said to be stolen without a source that says it.
10. Two fresh readers for each page and each card, one after the other, as “A framed page” says. Repair, read again, write the lines. **A page that waits** gets its row in `docs/work-orders/QUESTIONS.md`, with the id of the record written with its class, and nothing else (“A page that waits” of the README). For each other page take `below-floor` out of the list, import, build, and run `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- “Gift”, “collected” and “anthropological specimens” stand only in quotation marks. “Taken as trophies in <year>, kept at <place>, returned on <date>” is the form.
- The record of the cannon has the kind `weapon` and `located_in` its place at Brest only when that place has a record; else the words tell it.
- The museum asks nobody for the return of anything and tells who does.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a holder's host refuses our programs: its statement is cited by link, and the gap is named.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/skulls-returned-in-2020.md content/en/object/cannon-of-algiers.md content/en/topic/archives-taken-in-1962.md content/en/topic/algerian-objects-in-french-museums.md` | 300 to 600 words in the agreed core; two accounts or more, each 100 to 200 words with a citation of its holder, or at most one stated gap, which needs no citation. That the longest is more than 1.5 times the shortest is a warning: the page then says that the sources say no more |
| `python3 -I docs/work-orders/proof.py framed A-55` | each record of the table has `x.frame`, the flag `contested`, and its frame with every needed label; a wished label that is missing is named after `:: end`. A record that waits has its row in `docs/work-orders/QUESTIONS.md`, and no `x.frame`, no `x.tensions`, no entry in `frames` and no text |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-55-five.md 5 content/en/event/skulls-returned-in-2020.md content/en/object/cannon-of-algiers.md content/en/topic/archives-taken-in-1962.md content/en/topic/algerian-objects-in-french-museums.md` | 5 rows for each page, 0 open: one row for each of the five tests: page, test, the sentence that was looked at, and last the reader's answer. Test 2: the law on returns is tied to the skulls only by a source that ties them. |
| `ls content/tensions/whose-are-the-archives-of-1830-to-1962.json` | 1; each has its two readers' line, or a row in `docs/work-orders/QUESTIONS.md` |
| `for p in event/skulls-returned-in-2020 object/cannon-of-algiers topic/archives-taken-in-1962 topic/algerian-objects-in-french-museums; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check second-reader` | all pass, and none names a page of this order |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by page: accounts with their sources, accounts that are missing and why, the answers of the readers.
