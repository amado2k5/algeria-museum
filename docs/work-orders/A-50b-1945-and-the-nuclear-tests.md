# A-50b · May and June 1945; the nuclear tests in the Sahara

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-50a; A-19b; A-08a |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction; with the framed orders it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/order.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus or one Sonnet |
| Size | 2 pages and 1 card, counted from the rows of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Visitors read what happened from 8 May 1945 in the region of Sétif and Guelma, why the counts of the dead lie so far apart, and what the explosions of 1960 to 1966 did to the people near them.

## Read

- “A framed page”, “Records by hand”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole, as it stands on `main` after the pull request `design-repairs`; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 9.
- `docs/engineering/03-information-architecture.md`, section 2.25; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frame of this order:**

1. **The row “8 May 1945 at Sétif, Guelma and Kherrata”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: Official inquiries of the time; counts of the dead, which differ widely, each with who counted.
   - Perspectives, in this order: Academic consensus or debate; Official positions of Algeria and France, dated.
   - The museum's own words: "the killings of May and June 1945 in the region of Sétif and Guelma".
   - Left to those who use them: "events"; "riots"; "massacre" and "genocide" stand under the label of who uses them.

2. **The row “The nuclear tests in the Sahara, 1960 to 1966”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: French official records and the law of 2010 on compensation; reports of the French parliament.
   - Perspectives, in this order: Academic consensus; Official positions of Algeria and France; accounts of the people of Reggane and of the Hoggar.
   - The museum's own words: exploded, exposed, fell ill, with who counted.
   - Left to those who use them: "clean"; "controlled".

- **Sources, in the order in which they are opened:** 1945: the official inquiries of the time as studies print them; the studies that the table of step 2 names; the statement of the French presidency of 8 May 2026 and the message of Algeria's president of 7 May 2026. Nuclear tests: the French law of 5 January 2010 on compensation, reports of the French parliament, the article “In Ekker” of the English Wikipedia for the way to the studies. archive.org is read page by page; elysee.fr is open but for its search; legifrance.gouv.fr and gallica.bnf.fr refused our programs, and the papers of the United Nations are closed to them: ask the ground work for each by its number and its title. A study on a closed host is named by title and link, and no sentence rests on it.
- **Example, finished and read twice:** `content/en/state/rustamids.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/were-the-ibadis-kharijites.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; its lengths are no measure.
- **Files that this order writes:** `content/en/event/may-and-june-1945.md`, `content/en/event/nuclear-tests-in-the-sahara.md`, each with its `.cites.json`; `content/tensions/how-many-died-in-may-and-june-1945.json`; `ingest/selected/violence.json`; `schema/perspectives.json`; `docs/engineering/05-editorial-frames.md` (the lines of section 1 for new labels); `site/templates/record.ts` (`CARDS`); `content/reviews/pages.json`; `docs/work-orders/proof/A-50b-five.md`; `ingest/own-manifest.jsonl`; the records in `data/event/` by the import.

## Steps

1. Branch `wo/A-50b-1945-and-the-nuclear-tests` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. **First, look. The document of each account:**

   | Page | Label | Needed or wished | The document | On 26 December 2026 |
   |---|---|---|---|---|
   | `event/may-and-june-1945` | Academic debate | needed | Jean-Pierre Peyroulou, the article on Sétif and Guelma in the online encyclopedia of mass violence of Sciences Po, 2008; also, when it can be read, the author's book Guelma, 1945, 2009 | not in hand |
   | `event/may-and-june-1945` | Official position of Algeria | needed | The president's message for the National Day of Memory, 7 May 2026, as the state news agency prints it, https://fr.allafrica.com/stories/202605080055.html | in hand |
   | `event/may-and-june-1945` | Official position of France | needed | The statement of the French presidency of 8 May 2026 on Sétif, Guelma and Kherrata, https://www.elysee.fr/emmanuel-macron/2026/05/08/le-president-de-la-republique-a-charge-la-ministre-deleguee-aupres-de-la-ministre-des-armees-et-des-anciens-combattants-mme-alice-rufo-de-se-rendre-en-algerie-ce-8-mai | in hand |
   | `event/nuclear-tests-in-the-sahara` | Academic consensus | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: Roxanne Panchasi, “No Hiroshima in Africa”, History of the Present, 2019 | not in hand |
   | `event/nuclear-tests-in-the-sahara` | Official position of Algeria | needed | Law no. 26-10 of 12 May 2026 on French rule in Algeria, articles 4 and 9, Official Journal no. 37 of 20 May 2026, pages 4 to 6, https://www.joradp.dz/FTP/jo-francais/2026/F2026037.pdf | in hand |
   | `event/nuclear-tests-in-the-sahara` | Official position of France | needed | The law of 5 January 2010 on compensation, by point 9 of the list; and the report no. 207 (2001-2002) of the French parliament's office for science, at senat.fr, for the core | not in hand |
   | `event/nuclear-tests-in-the-sahara` | The people of Reggane's own account | needed | Abderrahmane Kessasi, president of the association “13 février 1960” of the province of Adrar, as Algérie360 prints the words on 13 February 2010, https://www.algerie360.com/temoignages-les-essais-nucleaires-de-reggane-les-plus-atroces-crimes-coloniaux/ | in hand |
   | `event/nuclear-tests-in-the-sahara` | The Tuareg's own account | needed | Look for it, as the paragraph below says | none known |

   For each needed account that says “none known”, look for real before a line is written: the community's own associations, churches, foundations, newspapers and archives; the ministry's site and the official journal of the state; open books and theses; each host after its `robots.txt`. “In hand” means that its text can be opened today: a saved file of the slice, or an address that was opened on 26 December 2026; some were read through a tool that sums a page up, so read each whole. “Not in hand” means that it has to come. **Look into `docs/work-orders/accounts-found.md` (A-08a) for each of these first.** When both tables have a document for one account, the open one that speaks most directly on the subject comes first, and both may be cited. The studies were named from general knowledge: read the title page before you cite one, and let no academic account rest on a book in copyright alone. Write into the pull request where you looked and what you found. Then “An account that has no source” of the README decides for each page.

   **With what is in hand today these would wait,** as a warning and no decision, because A-08a and your own search may fill the gap: `event/nuclear-tests-in-the-sahara` (not in hand: Academic consensus; Official position of France; The Tuareg's own account).
3. **The records, complete,** in `ingest/selected/violence.json`, with the step `{ "name": "violence", "run": "selected", "stage": "library", "list": "violence" }` at the end of `ingest/order.json`. A-04 left the importer's own records of these subjects out, so nothing comes twice.

   | `id` | `kind` | `label` | `desc` | Years | Wikidata | `tie`, and the edge |
   |---|---|---|---|---|---|---|
   | `event/may-and-june-1945` | event | The killings of May and June 1945 in the region of Sétif and Guelma | After a march at Sétif on 8 May 1945 Europeans were killed, and the French army, police and armed civilians killed Algerians for weeks. | from 1945 to 1945 | Q593024 | “The marches and killings were at Sétif, Guelma and Kherrata.” `["occurred_at","place/setif"]` |
   | `event/nuclear-tests-in-the-sahara` | event | The nuclear tests in the Sahara, 1960 to 1966 | France exploded nuclear bombs near Reggane and at In Ekker. | from 1960 to 1966 | none | “The bombs were exploded near Reggane and in the mountain at In Ekker.” `["occurred_at","place/reggane"]` |

   Each has `"flags":["contested","below-floor"]`, `"imp":2`, `x.frame` and `x.tensions` as the next step gives them (**the record of a page that waits has neither:** “A page that waits” of the README), and `src` with every source of the page. `below-floor` says that the page waits: it goes out of the list when both readers' lines stand. `contested` stays for good. The tie and each year are read in a source, which stands in `x.s.tie` and `x.s`: where the source says it otherwise, write what the source says. The ids in the edges and in `way_out` are proposals wherever the slice has no such record: find each by its name or number in `data/` and write the id that the importer gave. A Q number stands in `ext` as `{"wikidata":{"id":"Q…","line":"<path of the item>"}}`; “none” means that no number is written.
   - `event/nuclear-tests-in-the-sahara`: No identifier: Q975058 is the first explosion alone.
4. **The frames,** one entry each in `frames` of `schema/perspectives.json`, and `x.frame` of the record. A card reaches its page by one row in `CARDS` of `site/templates/record.ts`, record id to the slugs of its cards; a record by hand has them in `x.tensions` too. The labels stand in this order, letter by letter. A label that the table of step 2 calls wished stands in the frame only when its account has a source; a page that waits has no entry, no row in `CARDS` and no card:

   | Record | `frame` | `kind` | `labels`, in order | `left_to_others` | `way_out` | Cards |
   |---|---|---|---|---|---|---|
   | `event/may-and-june-1945` | `may-and-june-1945` | A, `order` modern | Academic debate; Official position of Algeria; Official position of France | events; riots; massacre; genocide | `place/djemila` | `how-many-died-in-may-and-june-1945` |
   | `event/nuclear-tests-in-the-sahara` | `nuclear-tests-in-the-sahara` | A, `order` modern | Academic consensus; Official position of Algeria; Official position of France; The people of Reggane's own account; The Tuareg's own account | clean; controlled | `place/timimoun` | none |

   New in `labels` of `schema/perspectives.json`, added in this pull request: `The people of Reggane's own account`; `The Tuareg's own account`. Section 1 of the frames does not name the communities “The people of Reggane's own account” as such, while the row of section 2 asks for the account: add the line to section 1 in the same pull request, and name it there for the session that leads this folder. `Academic consensus` becomes `Academic debate`, or the other way, when the studies that were read say so.
5. **Whose voice each source is.** Yes: its author or its publisher belongs to the community or is the state, and the first sentence of the account names both and the day. No: it may stand in the agreed core or in the academic account only.

   | Source | The holder's own voice |
   |---|---|
   | the inquiry of 1945; the consul's count | no: counts for the core and the card, under who counted |
   | statements of the French ambassadors and presidency | yes for `Official position of France` |
   | statements of Algeria's presidency or ministry | yes for `Official position of Algeria` |
   | the law of 5 January 2010; reports of the French parliament | the law: yes for France; a report of a group of members: only as that group's |
   | words of people of Reggane or In Ekker, in a film, a book or a study that names them | yes, with the one who prints them named |
   | the association “13 février 1960” | yes for the people of Reggane; name its president and the paper that prints the words |

   A source that this table does not have is judged by “An account that has no source” of the README before a sentence rests on it.
6. **The six points of a page on colonial violence** (the pattern is `content/en/event/banda-1621.md` on `main` of `amado2k5/indonesia-museum`; read it once with `gh`): (1) **Who gave the order** is named when a source names them, with the order's date and words. (2) **What was done** stands in plain words, torture included: killed, burned, smoked to death, tortured, seized, moved into camps, as the row has them. (3) **Who counted each number,** when and how; where counts differ, the lowest and the highest stand with their counters. (4) **What came after:** an inquiry, a trial, an amnesty, a debate in parliament, or none. (5) **What the descendants say in their own published words;** where the museum has read none, the account says so in the one sentence of the README (“An account that has no source”). (6) **A missing official position is a gap that is stated** under its label, never filled from another's words; two needed accounts without a source make the page wait.
7. **The card “How many died in May and June 1945”:** one reading for each count, under the label of who counted, with the year and the way: the inquiry of the time, the consul, the Algerian state, the historians. No average is made.
8. **The nuclear tests** (the first explosion Q975058 and the one in the mountain Q4691517, in `contested` by A-04): the number of explosions in the air and in the mountain, with the source; the accident of 1 May 1962; who was exposed, with who counted; what the law of 2010 pays and to how many people of Algeria; what was left in the ground and what is still secret.
9. Two fresh readers for each page and each card, one after the other, as “A framed page” says. Repair, read again, write the lines. **A page that waits** gets its row in `docs/work-orders/QUESTIONS.md`, with the id of the record written with its class, and nothing else (“A page that waits” of the README). For each other page take `below-floor` out of the list, import, build, and run `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The title of the page is “The killings of May and June 1945 in the region of Sétif and Guelma”: “events”, “riots”, “massacre” and “genocide” stand under the label of who uses them.
- No picture of a mushroom cloud as decoration.
- The deaths of Europeans in the first days are told with their number and their counter, before what followed.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a count of 1945 is known only through a later book: it is given as such.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/may-and-june-1945.md content/en/event/nuclear-tests-in-the-sahara.md` | 300 to 600 words in the agreed core; two accounts or more, each 100 to 200 words with a citation of its holder, or at most one stated gap, which needs no citation. That the longest is more than 1.5 times the shortest is a warning: the page then says that the sources say no more |
| `python3 -I docs/work-orders/proof.py framed A-50b` | each record of the table has `x.frame`, the flag `contested`, and its frame with every needed label; a wished label that is missing is named after `:: end`. A record that waits has its row in `docs/work-orders/QUESTIONS.md`, and no `x.frame`, no `x.tensions`, no entry in `frames` and no text |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-50b-five.md 5 content/en/event/may-and-june-1945.md content/en/event/nuclear-tests-in-the-sahara.md` | 5 rows for each page, 0 open: one row for each of the five tests: page, test, the sentence that was looked at, and last the reader's answer. Test 1: a historian who gives a range for the dead of 1945 is told with the way they reached it and with what they say of the higher and the lower counts. |
| `ls content/tensions/how-many-died-in-may-and-june-1945.json` | 1; each has its two readers' line, or a row in `docs/work-orders/QUESTIONS.md` |
| `for p in event/may-and-june-1945 event/nuclear-tests-in-the-sahara; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check second-reader` | all pass, and none names a page of this order |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by page: accounts with their sources, accounts that are missing and why, the answers of the readers.
