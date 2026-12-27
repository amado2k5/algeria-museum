# A-50a · The French taking of the country; land, law and status

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-09; A-19b; A-08a |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction; with the framed orders it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/order.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus or one Sonnet |
| Size | 3 pages, each with an agreed core of 300 to 600 words and three to five accounts, counted from the first two rows of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Visitors read what the French army and state did from 1830 to 1871 and in the Sahara after it, what happened in the caves of the Dahra in June 1845, and by which laws land was seized and most people were kept without the rights of citizens.

## Read

- “A framed page”, “Records by hand”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole, as it stands on `main` after the pull request `design-repairs`; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 9.
- `docs/engineering/03-information-architecture.md`, section 2.25; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frame of this order:**

1. **The row “The French taking of the country, 1830 to 1871 and in the Sahara to the 1900s”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: French army and parliamentary records; the reports of the commissions of 1833 and 1834; census counts before and after.
   - Perspectives, in this order: Academic consensus; Official positions of Algeria and France, dated; accounts of the peoples of each region.
   - The museum's own words: "the French army took Algiers in 1830 and fought for the rest of the country until 1871"; killed, burned, smoked to death in the caves of the Dahra in 1845, seized, deported.
   - Left to those who use them: "pacification"; "expedition"; "razzia" outside quotation; "civilising"; "empty land".

2. **The row “Land, law and status, 1830 to 1962”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: The laws on land; the code for "natives"; the decree of 1870 on the Jews; the statute of 1947.
   - Perspectives, in this order: Academic consensus; Official position of France, dated; Muslim, Jewish and European accounts.
   - The museum's own words: "French subjects without the rights of citizens"; seized, taxed, barred.
   - Left to those who use them: "native" (*indigène*) outside quotation; "settler" as an insult; "assimilation" as a settled good.

- **Sources, in the order in which they are opened:** Pellissier 1836 and 1854; the Tableaux of 1845 and 1855; Christian 1846; Hamdan Khodja 1833, an Algerian voice of the first years; Tillion 1903 on the oases; the poems in Hanoteau 1867 for a Kabyle voice; the article “Enfumades” of the French Wikipedia (revision 239772753) for the way to the studies; Martin 1908. Reports of the commissions of 1833 and 1834: asked of the ground work. archive.org is read page by page; elysee.fr is open but for its search; legifrance.gouv.fr and gallica.bnf.fr refused our programs, and the papers of the United Nations are closed to them: ask the ground work for each by its number and its title. A study on a closed host is named by title and link, and no sentence rests on it.
- **Example, finished and read twice:** `content/en/state/rustamids.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/were-the-ibadis-kharijites.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; its lengths are no measure.
- **Files that this order writes:** `content/en/event/caves-of-the-dahra.md`, `content/en/event/french-taking-of-the-country.md`, `content/en/topic/land-law-and-status-under-french-rule.md`, each with its `.cites.json`; `ingest/selected/violence.json`; `schema/perspectives.json`; `docs/engineering/05-editorial-frames.md` (the lines of section 1 for new labels); `content/reviews/pages.json`; `docs/work-orders/proof/A-50a-five.md`; `ingest/own-manifest.jsonl`; the records in `data/event/`, `data/topic/` by the import.

## Steps

1. Branch `wo/A-50a-the-taking-of-the-country` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. **First, look. The document of each account:**

   | Page | Label | Needed or wished | The document | On 26 December 2026 |
   |---|---|---|---|---|
   | `event/caves-of-the-dahra` | Academic consensus | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: William Gallois, A History of Violence in the Early Algerian Colony, 2013 | not in hand |
   | `event/caves-of-the-dahra` | Official position of Algeria | wished | Law no. 26-10 of 12 May 2026 on French rule in Algeria, articles 1, 2 and 4, Official Journal no. 37 of 20 May 2026, pages 4 to 6, https://www.joradp.dz/FTP/jo-francais/2026/F2026037.pdf: it does not name the caves | in hand |
   | `event/caves-of-the-dahra` | Official position of France | needed | Look for it, as the paragraph below says | none known |
   | `event/caves-of-the-dahra` | The people of the Dahra's own account | needed | Look for it, as the paragraph below says | none known |
   | `event/french-taking-of-the-country` | Academic consensus | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: Benjamin Claude Brower, A Desert Named Peace, 2009, and Kamel Kateb, Européens, « indigènes » et juifs en Algérie, 2001 | not in hand |
   | `event/french-taking-of-the-country` | Official position of Algeria | needed | Law no. 26-10 of 12 May 2026 on French rule in Algeria, articles 1, 2 and 4, Official Journal no. 37 of 20 May 2026, pages 4 to 6, https://www.joradp.dz/FTP/jo-francais/2026/F2026037.pdf | in hand |
   | `event/french-taking-of-the-country` | Official position of France | needed | Look for it, as the paragraph below says | none known |
   | `event/french-taking-of-the-country` | The Kabyles' own account | needed | The poems of named Kabyles on 1857 in Hanoteau 1867 | not in hand |
   | `topic/land-law-and-status-under-french-rule` | Academic consensus | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: Didier Guignard, L'abus de pouvoir dans l'Algérie coloniale, 2010, and Laure Blévis on citizenship in colonial Algeria, Droit et société 48, 2001 | not in hand |
   | `topic/land-law-and-status-under-french-rule` | Official position of France | needed | Look for it, as the paragraph below says | none known |
   | `topic/land-law-and-status-under-french-rule` | The Muslims of Algeria's own account | needed | The Manifesto of the Algerian People, 10 February 1943 (look first at mjp.univ-perp.fr); before it Hamdan Khodja 1833 | not in hand |
   | `topic/land-law-and-status-under-french-rule` | The Jews of Algeria's own account | wished | Its label is left out of the frame | none known |
   | `topic/land-law-and-status-under-french-rule` | The Europeans of Algeria's own account | wished | Its label is left out of the frame | none known |

   For each needed account that says “none known”, look for real before a line is written: the community's own associations, churches, foundations, newspapers and archives; the ministry's site and the official journal of the state; open books and theses; each host after its `robots.txt`. “In hand” means that its text can be opened today: a saved file of the slice, or an address that was opened on 26 December 2026; some were read through a tool that sums a page up, so read each whole. “Not in hand” means that it has to come. **Look into `docs/work-orders/accounts-found.md` (A-08a) for each of these first.** When both tables have a document for one account, the open one that speaks most directly on the subject comes first, and both may be cited. The studies were named from general knowledge: read the title page before you cite one, and let no academic account rest on a book in copyright alone. Write into the pull request where you looked and what you found. Then “An account that has no source” of the README decides for each page.

   **With what is in hand today these would wait,** as a warning and no decision, because A-08a and your own search may fill the gap: `event/caves-of-the-dahra` (not in hand: Academic consensus; Official position of France; The people of the Dahra's own account); `event/french-taking-of-the-country` (not in hand: Academic consensus; Official position of France; The Kabyles' own account); `topic/land-law-and-status-under-french-rule` (not in hand: Academic consensus; Official position of France; The Muslims of Algeria's own account).
3. **The records, complete,** in `ingest/selected/violence.json`, with the step `{ "name": "violence", "run": "selected", "stage": "library", "list": "violence" }` at the end of `ingest/order.json`. A-04 left the importer's own records of these subjects out, so nothing comes twice.

   | `id` | `kind` | `label` | `desc` | Years | Wikidata | `tie`, and the edge |
   |---|---|---|---|---|---|---|
   | `event/caves-of-the-dahra` | event | The caves of the Dahra, June 1845 | French soldiers lit fires at a cave of the Dahra in which people of the Ouled Riah had taken shelter, and most of them died. | from 1845 to 1845 | Q3054214 | “The caves lie in the Dahra, between Ténès and Mostaganem.” `["in_area","area/coast-and-tell"]` |
   | `event/french-taking-of-the-country` | event | The French taking of the country, 1830 to 1871 | The French army took Algiers in 1830 and fought for the rest of the country until 1871, and in the Sahara into the 1900s. | from 1830 to 1871 | Q2629782 | “French troops landed at Sidi Ferruch, west of Algiers, in June 1830.” `["occurred_at","place/algiers"]` |
   | `topic/land-law-and-status-under-french-rule` | law | Land, law and status under French rule, 1830 to 1962 | The laws by which land was seized and by which most people of Algeria were French subjects without the rights of citizens. | from 1830 to 1962 | none | “These laws held in Algeria.” |

   Each has `"flags":["contested","below-floor"]`, `"imp":2`, `x.frame` and `x.tensions` as the next step gives them (**the record of a page that waits has neither:** “A page that waits” of the README), and `src` with every source of the page. `below-floor` says that the page waits: it goes out of the list when both readers' lines stand. `contested` stays for good. The tie and each year are read in a source, which stands in `x.s.tie` and `x.s`: where the source says it otherwise, write what the source says. The ids in the edges and in `way_out` are proposals wherever the slice has no such record: find each by its name or number in `data/` and write the id that the importer gave. A Q number stands in `ext` as `{"wikidata":{"id":"Q…","line":"<path of the item>"}}`; “none” means that no number is written.
   - `topic/land-law-and-status-under-french-rule`: No identifier: the subject is wider than any one item that was read (Q579391, the code for “natives”; Q281348, the decree of 1870).
4. **The frames,** one entry each in `frames` of `schema/perspectives.json`, and `x.frame` of the record. A card reaches its page by one row in `CARDS` of `site/templates/record.ts`, record id to the slugs of its cards; a record by hand has them in `x.tensions` too. The labels stand in this order, letter by letter. A label that the table of step 2 calls wished stands in the frame only when its account has a source; a page that waits has no entry, no row in `CARDS` and no card:

   | Record | `frame` | `kind` | `labels`, in order | `left_to_others` | `way_out` | Cards |
   |---|---|---|---|---|---|---|
   | `event/caves-of-the-dahra` | `caves-of-the-dahra` | A, `order` modern | Academic consensus; Official position of Algeria; Official position of France; The people of the Dahra's own account | pacification; expedition; razzia; civilising; empty land | `area/coast-and-tell` | none |
   | `event/french-taking-of-the-country` | `french-taking-of-the-country` | A, `order` modern | Academic consensus; Official position of Algeria; Official position of France; The Kabyles' own account | pacification; expedition; razzia; civilising; empty land | `person/emir-abdelkader` | none |
   | `topic/land-law-and-status-under-french-rule` | `land-law-and-status` | A, `order` modern | Academic consensus; Official position of France; The Muslims of Algeria's own account; The Jews of Algeria's own account; The Europeans of Algeria's own account | native; indigène; assimilation; settler | `topic/kabyle` | none |

   New in `labels` of `schema/perspectives.json`, added in this pull request: `The people of the Dahra's own account`; `The Kabyles' own account`; `The Muslims of Algeria's own account`; `The Jews of Algeria's own account`; `The Europeans of Algeria's own account`. Section 1 of the frames does not name the communities “The people of the Dahra's own account”; “The Muslims of Algeria's own account” as such, while the row of section 2 asks for the account: add the line to section 1 in the same pull request, and name it there for the session that leads this folder. `Academic consensus` becomes `Academic debate`, or the other way, when the studies that were read say so.
5. **Whose voice each source is.** Yes: its author or its publisher belongs to the community or is the state, and the first sentence of the account names both and the day. No: it may stand in the agreed core or in the academic account only.

   | Source | The holder's own voice |
   |---|---|
   | Pellissier 1836 and 1854; the Tableaux; Christian 1846; Tillion 1903; Martin 1908 | no: officers, officials and writers of the French side. A paper of the French government of the time stands in the agreed core with its date |
   | Hamdan Khodja 1833 | yes for `The Muslims of Algeria's own account`: a notable of Algiers |
   | poems in Hanoteau 1867 | yes for the Kabyles, when the poet is named; name Hanoteau as the one who prints |
   | an officer's letter on the caves | no for the people of the Dahra |
   | statements of the French presidency; of Algeria's | yes, each for its own state |
   | the Manifesto of the Algerian People, 1943 | yes for `The Muslims of Algeria's own account` |
   | law no. 26-10 of 12 May 2026 | yes for `Official position of Algeria` |

   A source that this table does not have is judged by “An account that has no source” of the README before a sentence rests on it.
6. **The page on the caves of the Dahra is the example page of kind A** (section 7 of the frames): write it first, and let both readers finish it. If it waits after the search of step 2, the page on the taking of the country is written first and is the example. The page on the caves tells the order of Bugeaud of 11 June 1845 and Pélissier's deed of 18 June with the source of each, that Cavaignac had done the like in 1844, and the counts of the dead, 700 to 1,200 by the source: each with its counter. The debate in the parliament of Paris is what came after.
7. **The six points of a page on colonial violence** (the pattern is `content/en/event/banda-1621.md` on `main` of `amado2k5/indonesia-museum`; read it once with `gh`): (1) **Who gave the order** is named when a source names them, with the order's date and words. (2) **What was done** stands in plain words, torture included: killed, burned, smoked to death, tortured, seized, moved into camps, as the row has them. (3) **Who counted each number,** when and how; where counts differ, the lowest and the highest stand with their counters. (4) **What came after:** an inquiry, a trial, an amnesty, a debate in parliament, or none. (5) **What the descendants say in their own published words;** where the museum has read none, the account says so in the one sentence of the README (“An account that has no source”). (6) **A missing official position is a gap that is stated** under its label, never filled from another's words; two needed accounts without a source make the page wait.
8. **The French taking** goes by dates: Algiers 1830, Constantine 1836 and 1837, the war with Abdelkader, Laghouat 1852, Kabylia 1857 and 1871, the oases from 1900. Two records of the importer are told here: the landing of 1830 and the siege of Laghouat (Q3317226 and Q16931833, in `contested` by A-04). A count of the dead of the whole has its author and the way it was reached, or it is left out.
9. **Land, law and status:** the laws on land with their dates; the code for “natives” (Q579391, in `contested` by A-04); the decree of 1870 (Q281348, in `contested` by A-04); the statute of 1947. Each law is told by its own text or by a study that quotes it, with who gained and who lost.
10. Two fresh readers for each page and each card, one after the other, as “A framed page” says. Repair, read again, write the lines. **A page that waits** gets its row in `docs/work-orders/QUESTIONS.md`, with the id of the record written with its class, and nothing else (“A page that waits” of the README). For each other page take `below-floor` out of the list, import, build, and run `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- “Pacification”, “expedition”, “razzia” and “civilising” stand only in quotation marks with their author. “Settler” is no insult here: “Europeans who were given land”.
- No picture of a battle painted for the king of the French stands on these pages.
- The people of the Dahra have an account only when descendants' own published words were read: an officer's letter is none.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source gives the order of 1845 in other words than another: both stand.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/caves-of-the-dahra.md content/en/event/french-taking-of-the-country.md content/en/topic/land-law-and-status-under-french-rule.md` | 300 to 600 words in the agreed core; two accounts or more, each 100 to 200 words with a citation of its holder, or at most one stated gap, which needs no citation. That the longest is more than 1.5 times the shortest is a warning: the page then says that the sources say no more |
| `python3 -I docs/work-orders/proof.py framed A-50a` | each record of the table has `x.frame`, the flag `contested`, and its frame with every needed label; a wished label that is missing is named after `:: end`. A record that waits has its row in `docs/work-orders/QUESTIONS.md`, and no `x.frame`, no `x.tensions`, no entry in `frames` and no text |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-50a-five.md 5 content/en/event/caves-of-the-dahra.md content/en/event/french-taking-of-the-country.md content/en/topic/land-law-and-status-under-french-rule.md` | 5 rows for each page, 0 open: one row for each of the five tests: page, test, the sentence that was looked at, and last the reader's answer. Test 2: a law on land is tied to the uprising of 1871 only by a source that ties them. |
| `for p in event/caves-of-the-dahra event/french-taking-of-the-country topic/land-law-and-status-under-french-rule; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check second-reader` | all pass, and none names a page of this order |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by page: accounts with their sources, accounts that are missing and why, the answers of the readers.
