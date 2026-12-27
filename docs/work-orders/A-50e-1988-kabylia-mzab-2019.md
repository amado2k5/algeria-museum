# A-50e · October 1988, Kabylia, the M'zab, and the movement of 2019

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-09; A-19d; A-30a; A-30b; A-08a |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction; with the framed orders it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/order.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus or one Sonnet |
| Size | 6 pages, each with an agreed core of 300 to 600 words and two to four accounts, counted from three rows of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Visitors read how people in independent Algeria protested, for bread, for a language and for a say, and what the state answered.

## Read

- “A framed page”, “Records by hand”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole, as it stands on `main` after the pull request `design-repairs`; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 9.
- `docs/engineering/03-information-architecture.md`, section 2.25; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frame of this order:**

1. **The row “October 1988”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: Official counts; the reports of inquiries.
   - Perspectives, in this order: Academic consensus; Official position of Algeria, dated.
   - The museum's own words: protested, were shot, were tortured, with who counted.
   - Left to those who use them: "riots"; "plot".

2. **The row “Kabylia in 1980 and 2001; the Amazigh language in the law; the M'zab from 2013 to 2015”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A and D.
   - The agreed core is taken from: Laws and constitutional changes; the report of the commission of inquiry of 2001; official counts.
   - Perspectives, in this order: Finding of the commission; Academic consensus; Official position of Algeria; Kabyle account; Mozabite and Chaamba accounts.
   - The museum's own words: "Amazigh" and "Tamazight"; protested, were shot; the movement for a separate Kabylia is not named.
   - Left to those who use them: "Berber" outside quotation and titles; "separatist"; "regionalist"; "dialect" for a language.

3. **The row “The movement of protest from February 2019”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: Official statements; court records.
   - Perspectives, in this order: Academic consensus; Official position of Algeria.
   - The museum's own words: marched, resigned, arrested, tried; a private person is named only as a judgment names them.
   - Left to those who use them: "plot"; "the blessed movement" in the museum's voice.

- **Sources, in the order in which they are opened:** The constitutions of 1963, 1976, 1989, 1996, 2016 and 2020 and Law no. 02-03 of 10 April 2002 in the Official Journal; the report of the commission of inquiry of 2001; official counts, each with its paper and its day; the studies that the table of step 2 names; the French Wikipedia, “Printemps noir (Kabylie)” (revision 241825474), for the way to the sources. A study on a closed host is named by title and link, and no sentence rests on it.
- **Example, finished and read twice:** `content/en/state/rustamids.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/were-the-ibadis-kharijites.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; its lengths are no measure.
- **Files that this order writes:** `content/en/event/october-1988.md`, `content/en/event/kabylia-1980.md`, `content/en/event/kabylia-2001.md`, `content/en/topic/amazigh-language-in-the-law.md`, `content/en/event/m-zab-2013-to-2015.md`, `content/en/event/protest-movement-from-2019.md`, each with its `.cites.json`; `ingest/selected/since-1962.json`; `schema/perspectives.json`; `docs/engineering/05-editorial-frames.md` (the lines of section 1 for new labels); `content/reviews/pages.json`; `docs/work-orders/proof/A-50e-five.md`; `ingest/own-manifest.jsonl`; the records in `data/event/`, `data/topic/` by the import.

## Steps

1. Branch `wo/A-50e-1988-kabylia-mzab-2019` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. **First, look. The document of each account:**

   | Page | Label | Needed or wished | The document | On 26 December 2026 |
   |---|---|---|---|---|
   | `event/october-1988` | Academic consensus | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: James McDougall, A History of Algeria, 2017 | not in hand |
   | `event/october-1988` | Official position of Algeria | needed | President Bendjedid's address of 10 October 1988, by point 8 of the list | not in hand |
   | `event/kabylia-1980` | Academic consensus | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: Jane Goodman, Berber Culture on the World Stage, 2005 | not in hand |
   | `event/kabylia-1980` | Official position of Algeria | needed | Look for it, as the paragraph below says | none known |
   | `event/kabylia-1980` | The Kabyles' own account | needed | The public answer of Mouloud Mammeri to the newspaper El Moudjahid, spring 1980, as a study prints it | not in hand |
   | `event/kabylia-2001` | Finding of the commission of inquiry of 2001 | needed | The preliminary report of the commission led by Mohand Issad, July 2001, by point 8 of the list | not in hand |
   | `event/kabylia-2001` | Academic consensus | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: James McDougall, A History of Algeria, 2017 | not in hand |
   | `event/kabylia-2001` | Official position of Algeria | needed | Law no. 02-03 of 10 April 2002, which put Tamazight into the constitution, Official Journal no. 25 of 14 April 2002, by point 8 of the list | not in hand |
   | `event/kabylia-2001` | The Kabyles' own account | needed | The platform of the village assemblies, El Kseur, 11 June 2001, by point 11 of the list | not in hand |
   | `topic/amazigh-language-in-the-law` | Academic consensus | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: James McDougall, A History of Algeria, 2017 | not in hand |
   | `topic/amazigh-language-in-the-law` | Official position of Algeria | needed | The constitution of 2020, the preamble and articles 3 and 4, Presidential decree no. 20-442 of 30 December 2020, Official Journal no. 82, https://www.joradp.dz/FTP/jo-francais/2020/F2020082.pdf | in hand |
   | `topic/amazigh-language-in-the-law` | The Kabyles' own account | needed | The platform of El Kseur, 11 June 2001, by point 11 of the list | not in hand |
   | `event/m-zab-2013-to-2015` | Academic consensus | needed | International Crisis Group, Algeria's South: Trouble's Bellwether, 2016 (a report of an organisation: say so) | not in hand |
   | `event/m-zab-2013-to-2015` | Official position of Algeria | needed | Look for it, as the paragraph below says | none known |
   | `event/m-zab-2013-to-2015` | The Chaamba's own account | needed | Look for it, as the paragraph below says | none known |
   | `event/m-zab-2013-to-2015` | The Mozabites' own account | needed | Look for it, as the paragraph below says | none known |
   | `event/protest-movement-from-2019` | Academic consensus | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: Thomas Serres, The Suspended Disaster, 2023 | not in hand |
   | `event/protest-movement-from-2019` | Official position of Algeria | needed | The constitution of 2020, the preamble, which names the movement of 22 February 2019, Presidential decree no. 20-442 of 30 December 2020, Official Journal no. 82, https://www.joradp.dz/FTP/jo-francais/2020/F2020082.pdf | in hand |

   For each needed account that says “none known”, look for real before a line is written: the community's own associations, churches, foundations, newspapers and archives; the ministry's site and the official journal of the state; open books and theses; each host after its `robots.txt`. “In hand” means that its text can be opened today: a saved file of the slice, or an address that was opened on 26 December 2026; some were read through a tool that sums a page up, so read each whole. “Not in hand” means that it has to come. **Look into `docs/work-orders/accounts-found.md` (A-08a) for each of these first.** When both tables have a document for one account, the open one that speaks most directly on the subject comes first, and both may be cited. The studies were named from general knowledge: read the title page before you cite one, and let no academic account rest on a book in copyright alone. Write into the pull request where you looked and what you found. Then “An account that has no source” of the README decides for each page.

   **With what is in hand today these would wait,** as a warning and no decision, because A-08a and your own search may fill the gap: `event/october-1988` (not in hand: Academic consensus; Official position of Algeria); `event/kabylia-1980` (not in hand: Academic consensus; Official position of Algeria; The Kabyles' own account); `event/kabylia-2001` (not in hand: Finding of the commission of inquiry of 2001; Academic consensus; Official position of Algeria; The Kabyles' own account); `topic/amazigh-language-in-the-law` (not in hand: Academic consensus; The Kabyles' own account); `event/m-zab-2013-to-2015` (not in hand: Academic consensus; Official position of Algeria; The Chaamba's own account; The Mozabites' own account); `event/protest-movement-from-2019` (fewer than two accounts in hand; not in hand: Academic consensus).
3. **The records, complete,** in `ingest/selected/since-1962.json`, with the step `{ "name": "since-1962", "run": "selected", "stage": "library", "list": "since-1962" }` at the end of `ingest/order.json`. A-04 left the importer's own records of these subjects out, so nothing comes twice.

   | `id` | `kind` | `label` | `desc` | Years | Wikidata | `tie`, and the edge |
   |---|---|---|---|---|---|---|
   | `event/october-1988` | event | October 1988 | People protested in Algiers and other towns, and were shot and tortured by the army and the security forces. | from 1988 to 1988 | Q3592935 | “The protests were in Algiers and other towns.” `["occurred_at","place/algiers"]` |
   | `event/kabylia-1980` | event | Kabylia in 1980 | People protested in Tizi Ouzou and other towns for the Amazigh language, and were arrested. | from 1980 to 1980 | Q1071266 | “The protests were in Tizi Ouzou and other towns of Kabylia.” `["occurred_at","place/tizi-ouzou"]` |
   | `event/kabylia-2001` | event | Kabylia in 2001 | After a young man died in the custody of the gendarmes people protested across Kabylia, and many were shot. | from 2001 to 2001 | Q27559 | “The protests were in the towns and villages of Kabylia.” `["in_area","area/kabylia"]` |
   | `topic/amazigh-language-in-the-law` | law | The Amazigh language in the law | How the constitution and the laws of Algeria speak of Tamazight. | from 1962 | none | “The laws are those of Algeria.” |
   | `event/m-zab-2013-to-2015` | event | The M'zab from 2013 to 2015 | People were killed in fights between Mozabites and Chaamba in Ghardaïa and its neighbour towns. | from 2013 to 2015 | none | “It happened at Ghardaïa and in its neighbour towns.” `["occurred_at","place/ghardaia"]` |
   | `event/protest-movement-from-2019` | event | The movement of protest from February 2019 | People marched every week, the president resigned, and marchers were arrested and tried. | from 2019 | Q61829297 | “The marches were in Algiers and other towns.” `["occurred_at","place/algiers"]` |

   Each has `"flags":["contested","below-floor"]`, `"imp":2`, `x.frame` and `x.tensions` as the next step gives them (**the record of a page that waits has neither:** “A page that waits” of the README), and `src` with every source of the page. `below-floor` says that the page waits: it goes out of the list when both readers' lines stand. `contested` stays for good. The tie and each year are read in a source, which stands in `x.s.tie` and `x.s`: where the source says it otherwise, write what the source says. The ids in the edges and in `way_out` are proposals wherever the slice has no such record: find each by its name or number in `data/` and write the id that the importer gave. A Q number stands in `ext` as `{"wikidata":{"id":"Q…","line":"<path of the item>"}}`; “none” means that no number is written.
   - `topic/amazigh-language-in-the-law`: No identifier was read.
   - `event/m-zab-2013-to-2015`: No identifier was read. The two communities stand in the order of the alphabet.
4. **The frames,** one entry each in `frames` of `schema/perspectives.json`, and `x.frame` of the record. A card reaches its page by one row in `CARDS` of `site/templates/record.ts`, record id to the slugs of its cards; a record by hand has them in `x.tensions` too. The labels stand in this order, letter by letter. A label that the table of step 2 calls wished stands in the frame only when its account has a source; a page that waits has no entry, no row in `CARDS` and no card:

   | Record | `frame` | `kind` | `labels`, in order | `left_to_others` | `way_out` | Cards |
   |---|---|---|---|---|---|---|
   | `event/october-1988` | `october-1988` | A, `order` modern | Academic consensus; Official position of Algeria | riots; plot | `place/algiers` | none |
   | `event/kabylia-1980` | `kabylia-and-the-language` | A, `order` modern | Academic consensus; Official position of Algeria; The Kabyles' own account | Berber; separatist; regionalist; dialect | `area/kabylia` | none |
   | `event/kabylia-2001` | `kabylia-and-the-language` | A, `order` modern | Finding of the commission of inquiry of 2001; Academic consensus; Official position of Algeria; The Kabyles' own account | Berber; separatist; regionalist; dialect | `area/kabylia` | none |
   | `topic/amazigh-language-in-the-law` | `kabylia-and-the-language` | A, `order` modern | Academic consensus; Official position of Algeria; The Kabyles' own account | Berber; dialect; regionalist | `topic/kabyle` | none |
   | `event/m-zab-2013-to-2015` | `m-zab-2013-to-2015` | A, `order` modern | Academic consensus; Official position of Algeria; The Chaamba's own account; The Mozabites' own account | separatist; regionalist | `place/ghardaia` | none |
   | `event/protest-movement-from-2019` | `protest-movement-from-2019` | A, `order` modern | Academic consensus; Official position of Algeria | plot; the blessed movement | `place/algiers` | none |

   New in `labels` of `schema/perspectives.json`, added in this pull request: `The Kabyles' own account`; `Finding of the commission of inquiry of 2001`; `The Chaamba's own account`; `The Mozabites' own account`. `Academic consensus` becomes `Academic debate`, or the other way, when the studies that were read say so.
5. **Whose voice each source is.** Yes: its author or its publisher belongs to the community or is the state, and the first sentence of the account names both and the day. No: it may stand in the agreed core or in the academic account only.

   | Source | The holder's own voice |
   |---|---|
   | the constitutions and laws; a statement of a ministry | yes for `Official position of Algeria` |
   | the report of the commission of inquiry of 2001 | yes for `Finding of the commission of inquiry of 2001`; no for the Kabyles |
   | the platform of the village assemblies of 2001; words of Kabyle writers and singers | yes for the Kabyles, with name and day |
   | a statement of a council of Mozabite notables; of Chaamba notables | yes, each for its own community |
   | the article “Printemps noir (Kabylie)” | no: the way to the sources |

   A source that this table does not have is judged by “An account that has no source” of the README before a sentence rests on it.
6. **The Amazigh language in the law** goes by the texts: what each constitution says of Arabic and of Tamazight, article by article, with the year.
7. **Kabylia in 2001:** the commission's finding on who fired, in its own words and with what it could not establish; the number of the dead with who counted.
8. **The M'zab, 2013 to 2015:** the two communities stand in the order of the alphabet, each with its own source. With one of them only, the page waits.
9. **October 1988 and 1980:** President Bendjedid's address of 10 October 1988 is the state's voice of its day; on Kabylia in 1980 no paper of the state is known, and the gap is stated.
10. **2019:** the movement goes on in the courts after the marches ended: the last date that was read stands on the page. A private person is named only as a judgment names them.
11. Two fresh readers for each page and each card, one after the other, as “A framed page” says. Repair, read again, write the lines. **A page that waits** gets its row in `docs/work-orders/QUESTIONS.md`, with the id of the record written with its class, and nothing else (“A page that waits” of the README). For each other page take `below-floor` out of the list, import, build, and run `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The movement for a separate Kabylia is not named, and no source is cited whose title or address names it: “those who ask for a separate Kabylia”.
- “Riots”, “plot”, “separatist”, “regionalist” stand only with the one who says them.
- The page takes no side on who should govern.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the only source for a statement is a site that the state or a court has banned: write the number of the entry that the check prints, never the name.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/october-1988.md content/en/event/kabylia-1980.md content/en/event/kabylia-2001.md content/en/topic/amazigh-language-in-the-law.md content/en/event/m-zab-2013-to-2015.md content/en/event/protest-movement-from-2019.md` | 300 to 600 words in the agreed core; two accounts or more, each 100 to 200 words with a citation of its holder, or at most one stated gap, which needs no citation. That the longest is more than 1.5 times the shortest is a warning: the page then says that the sources say no more |
| `python3 -I docs/work-orders/proof.py framed A-50e` | each record of the table has `x.frame`, the flag `contested`, and its frame with every needed label; a wished label that is missing is named after `:: end`. A record that waits has its row in `docs/work-orders/QUESTIONS.md`, and no `x.frame`, no `x.tensions`, no entry in `frames` and no text |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-50e-five.md 5 content/en/event/october-1988.md content/en/event/kabylia-1980.md content/en/event/kabylia-2001.md content/en/topic/amazigh-language-in-the-law.md content/en/event/m-zab-2013-to-2015.md content/en/event/protest-movement-from-2019.md` | 5 rows for each page, 0 open: one row for each of the five tests: page, test, the sentence that was looked at, and last the reader's answer. Test 2: a change of the constitution is tied to the protests of 2001 only by a source that ties them. |
| `for p in event/october-1988 event/kabylia-1980 event/kabylia-2001 topic/amazigh-language-in-the-law event/m-zab-2013-to-2015 event/protest-movement-from-2019; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check second-reader` | all pass, and none names a page of this order |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by page: accounts with their sources, accounts that are missing and why, the answers of the readers.
