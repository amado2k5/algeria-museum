# A-50c · The war of independence; torture and executions; the camps

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-50b; A-19c; A-08a |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction; with the framed orders it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/order.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus or one Sonnet |
| Size | 3 pages and 2 cards, counted from the rows of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Visitors read the war of 1954 to 1962 in its agreed facts and through up to nine accounts, of which seven are needed, and what the French army and courts did to prisoners and to the people of the countryside.

## Read

- “A framed page”, “Records by hand”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole, as it stands on `main` after the pull request `design-repairs`; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 9.
- `docs/engineering/03-information-architecture.md`, section 2.25; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frame of this order:**

1. **The row “The war of independence, 1954 to 1962”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: The proclamation of 1 November 1954; the resolutions of the UN General Assembly from 1957 to 1961; the Évian Accords; the French laws of 1999 and 2022; statements of the French presidency since 2018; counts of the dead, which differ widely, each with who counted.
   - Perspectives, in this order: Finding of the UN General Assembly (its resolutions, dated); Academic consensus or debate; Official positions of Algeria and France, dated; accounts of the fighters, of the families of the harkis, of the Europeans of Algeria, of the Jews, and of the Algerians in France.
   - The museum's own words: "the war of independence"; the front that led the war and became the government is named, and so is its army; killed, tortured, executed, bombed, moved into camps, disappeared.
   - Left to those who use them: "events"; "operations to keep order"; "rebels"; "outlaws"; "terrorists"; "revolution" and "liberation" in the museum's voice; "martyr"; "traitor"; "collaborator".

2. **The row “Acts of the war that each side tells differently: torture and executions by the French army; the bombs in Algiers; the camps; the killings at Philippeville in 1955 and at Melouza in 1957; Paris on 17 October 1961; Oran on 5 July 1962”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: Court and official records; statements of the two states; counts with who counted.
   - Perspectives, in this order: Academic consensus or debate; Official positions of Algeria and France, dated; the accounts of the communities concerned.
   - The museum's own words: each act with who did it, where, when and to how many, as the sources establish.
   - Left to those who use them: words of praise or blame.

- **Sources, in the order in which they are opened:** The proclamation of 1 November 1954; the Évian Accords; the preamble of Algeria's constitution of 2020 and the president's message of 31 October 2025; the French laws of 1999 and 2022; the statements of the French presidency of 13 September 2018 and 1 November 2024; the resolutions of the General Assembly from 1957 to 1961, by their numbers from an open source, among them 1573 (XV) and 1724 (XVI), whose papers the ground work is asked for; the studies and the testimonies by the table of step 2. archive.org is read page by page; elysee.fr is open but for its search; legifrance.gouv.fr and gallica.bnf.fr refused our programs, and the papers of the United Nations are closed to them: ask the ground work for each by its number and its title. A study on a closed host is named by title and link, and no sentence rests on it.
- **Example, finished and read twice:** `content/en/state/rustamids.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/were-the-ibadis-kharijites.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; its lengths are no measure.
- **Files that this order writes:** `content/en/event/war-of-independence.md`, `content/en/event/torture-and-executions-1954-to-1962.md`, `content/en/event/camps-of-the-war.md`, each with its `.cites.json`; `content/tensions/how-many-algerians-died-1954-to-1962.json`, `content/tensions/what-to-call-1954-to-1962.json`; `ingest/selected/violence.json`; `schema/perspectives.json`; `site/templates/record.ts` (`CARDS`); `content/reviews/pages.json`; `docs/work-orders/proof/A-50c-five.md`; `ingest/own-manifest.jsonl`; the records in `data/event/` by the import.

## Steps

1. Branch `wo/A-50c-the-war-of-independence` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. **First, look. The document of each account:**

   | Page | Label | Needed or wished | The document | On 26 December 2026 |
   |---|---|---|---|---|
   | `event/war-of-independence` | Finding of the UN General Assembly | wished | Resolutions 1573 (XV) of 1960 and 1724 (XVI) of 1961, by point 10 of the list | not in hand |
   | `event/war-of-independence` | Academic debate | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: Sylvie Thénault, Histoire de la guerre d'indépendance algérienne, 2005 | not in hand |
   | `event/war-of-independence` | Official position of Algeria | needed | The constitution of 2020, the preamble, Presidential decree no. 20-442 of 30 December 2020, Official Journal no. 82, https://www.joradp.dz/FTP/jo-francais/2020/F2020082.pdf; and President Tebboune's message for the 71st anniversary of 1 November 1954, 31 October 2025, https://embcanberra.mfa.gov.dz/news-and-press-releases/president-tebbounes-message-marks-71st-anniversary-of-liberation-revolution | in hand |
   | `event/war-of-independence` | Official position of France | needed | The declaration of the President of the Republic on the death of Maurice Audin, 13 September 2018, https://www.elysee.fr/emmanuel-macron/2018/09/13/declaration-du-president-de-la-republique-sur-la-mort-de-maurice-audin; the law of 18 October 1999 by point 9 of the list | in hand |
   | `event/war-of-independence` | The fighters of the war of independence's own account | needed | The proclamation of 1 November 1954, in Textes fondamentaux du Front de libération nationale (1954-1962), 1976, https://fr.wikisource.org/wiki/Page:Textes_Fondamentaux_Du_Front_De_Lib%C3%A9ration_Nationale_(1954_1962),_1976.djvu/7 and the pages after it (a page that nobody there has proof-read) | in hand |
   | `event/war-of-independence` | The families of the harkis' own account | needed | The pages of the Association Départementale Harkis Dordogne Veuves et Orphelins, https://www.harkisdordogne.com/ : its texts on the history of the harkis were seen by title alone; look for the one that the association signs itself, with its day | not in hand |
   | `event/war-of-independence` | The Europeans of Algeria's own account | needed | Cercle algérianiste, “Le Manifeste”, 1973, https://cerclealgerianiste.fr/le-manifeste/ | in hand |
   | `event/war-of-independence` | The Jews of Algeria's own account | needed | Serge Dahan, president of the association Morial, “1962, Ghardaïa : ils ont enterré leurs livres avant de quitter l'Algérie”, without a date on the page, https://www.morial.fr/18-actualites/3121-1962-ghardaia-ils-ont-enterre-leurs-livres-avant-de-quitter-l-algerie.html | in hand |
   | `event/war-of-independence` | The Algerians in France's own account | wished | The call of associations for 17 October 1961 that A-30b reads | not in hand |
   | `event/torture-and-executions-1954-to-1962` | Academic consensus | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: Raphaëlle Branche, La torture et l'armée pendant la guerre d'Algérie, 2001 | not in hand |
   | `event/torture-and-executions-1954-to-1962` | Official position of Algeria | wished | Law no. 26-10 of 12 May 2026 on French rule in Algeria, article 4, Official Journal no. 37 of 20 May 2026, pages 4 to 6, https://www.joradp.dz/FTP/jo-francais/2026/F2026037.pdf | in hand |
   | `event/torture-and-executions-1954-to-1962` | Official position of France | needed | The declaration of the President of the Republic on the death of Maurice Audin, 13 September 2018, https://www.elysee.fr/emmanuel-macron/2018/09/13/declaration-du-president-de-la-republique-sur-la-mort-de-maurice-audin; and the statement of the French presidency of 1 November 2024, on Larbi Ben M'hidi, https://www.elysee.fr/emmanuel-macron/2024/11/01/commemoration-du-1er-novembre-2024-70eme-anniversaire-du-declenchement-de-linsurrection-du-1er-novembre-1954 | in hand |
   | `event/torture-and-executions-1954-to-1962` | The fighters of the war of independence's own account | needed | Louisette Ighilahriz, Algérienne, 2001: a fighter who was tortured | not in hand |
   | `event/camps-of-the-war` | Academic consensus | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: Michel Cornaton, Les camps de regroupement de la guerre d'Algérie, 1967, and Fabien Sacriste, Les camps de regroupement en Algérie, 2022 | not in hand |
   | `event/camps-of-the-war` | Official position of Algeria | wished | Law no. 26-10 of 12 May 2026 on French rule in Algeria, article 4, Official Journal no. 37 of 20 May 2026, pages 4 to 6, https://www.joradp.dz/FTP/jo-francais/2026/F2026037.pdf | in hand |
   | `event/camps-of-the-war` | Official position of France | needed | Look for it, as the paragraph below says | none known |
   | `event/camps-of-the-war` | The Kabyles' own account | needed | Mouloud Feraoun, Journal 1955–1962, 1962: a Kabyle writer on the villages in those years | not in hand |

   For each needed account that says “none known”, look for real before a line is written: the community's own associations, churches, foundations, newspapers and archives; the ministry's site and the official journal of the state; open books and theses; each host after its `robots.txt`. “In hand” means that its text can be opened today: a saved file of the slice, or an address that was opened on 26 December 2026; some were read through a tool that sums a page up, so read each whole. “Not in hand” means that it has to come. **Look into `docs/work-orders/accounts-found.md` (A-08a) for each of these first.** When both tables have a document for one account, the open one that speaks most directly on the subject comes first, and both may be cited. The studies were named from general knowledge: read the title page before you cite one, and let no academic account rest on a book in copyright alone. Write into the pull request where you looked and what you found. Then “An account that has no source” of the README decides for each page.

   **With what is in hand today these would wait,** as a warning and no decision, because A-08a and your own search may fill the gap: `event/war-of-independence` (not in hand: Academic debate; The families of the harkis' own account); `event/torture-and-executions-1954-to-1962` (not in hand: Academic consensus; The fighters of the war of independence's own account); `event/camps-of-the-war` (not in hand: Academic consensus; Official position of France; The Kabyles' own account).
3. **The records, complete,** in `ingest/selected/violence.json`, with the step `{ "name": "violence", "run": "selected", "stage": "library", "list": "violence" }` at the end of `ingest/order.json`. A-04 left the importer's own records of these subjects out, so nothing comes twice.

   | `id` | `kind` | `label` | `desc` | Years | Wikidata | `tie`, and the edge |
   |---|---|---|---|---|---|---|
   | `event/war-of-independence` | event | The war of independence, 1954 to 1962 | The National Liberation Front and its army fought France for the independence of Algeria. | from 1954 to 1962 | Q200790 | “The war was fought in Algeria.” `["in_period","period/war-of-independence"]` |
   | `event/torture-and-executions-1954-to-1962` | event | Torture and executions by the French army and courts, 1954 to 1962 | French soldiers and police tortured prisoners, and prisoners were executed with and without a judgment. | from 1954 to 1962 | Q3532562 | “Prisoners were held and killed in Algiers and other towns.” `["in_period","period/war-of-independence"]` |
   | `event/camps-of-the-war` | event | The camps of the war, 1954 to 1962 | The French army moved people of the countryside into camps under its guard. | from 1954 to 1962 | none | “The camps stood in many regions of Algeria.” `["in_period","period/war-of-independence"]` |

   Each has `"flags":["contested","below-floor"]`, `"imp":2`, `x.frame` and `x.tensions` as the next step gives them (**the record of a page that waits has neither:** “A page that waits” of the README), and `src` with every source of the page. `below-floor` says that the page waits: it goes out of the list when both readers' lines stand. `contested` stays for good. The tie and each year are read in a source, which stands in `x.s.tie` and `x.s`: where the source says it otherwise, write what the source says. The ids in the edges and in `way_out` are proposals wherever the slice has no such record: find each by its name or number in `data/` and write the id that the importer gave. A Q number stands in `ext` as `{"wikidata":{"id":"Q…","line":"<path of the item>"}}`; “none” means that no number is written.
   - `event/camps-of-the-war`: No identifier was read.
4. **The frames,** one entry each in `frames` of `schema/perspectives.json`, and `x.frame` of the record. A card reaches its page by one row in `CARDS` of `site/templates/record.ts`, record id to the slugs of its cards; a record by hand has them in `x.tensions` too. The labels stand in this order, letter by letter. A label that the table of step 2 calls wished stands in the frame only when its account has a source; a page that waits has no entry, no row in `CARDS` and no card:

   | Record | `frame` | `kind` | `labels`, in order | `left_to_others` | `way_out` | Cards |
   |---|---|---|---|---|---|---|
   | `event/war-of-independence` | `war-of-independence` | A, `order` modern | Finding of the UN General Assembly; Academic debate; Official position of Algeria; Official position of France; The fighters of the war of independence's own account; The families of the harkis' own account; The Europeans of Algeria's own account; The Jews of Algeria's own account; The Algerians in France's own account | events; operations to keep order; rebels; outlaws; terrorists; revolution; martyr; traitor; collaborator | `period/independent-algeria` | `how-many-algerians-died-1954-to-1962`, `what-to-call-1954-to-1962` |
   | `event/torture-and-executions-1954-to-1962` | `acts-of-the-war` | A, `order` modern | Academic consensus; Official position of Algeria; Official position of France; The fighters of the war of independence's own account | events; operations to keep order; rebels; outlaws; terrorists; revolution; martyr; traitor; collaborator | `period/independent-algeria` | none |
   | `event/camps-of-the-war` | `acts-of-the-war` | A, `order` modern | Academic consensus; Official position of Algeria; Official position of France; The Kabyles' own account | events; operations to keep order; rebels; outlaws; terrorists; revolution; martyr; traitor; collaborator | `period/independent-algeria` | none |

   New in `labels` of `schema/perspectives.json`, added in this pull request: `The fighters of the war of independence's own account`; `The families of the harkis' own account`; `The Europeans of Algeria's own account`; `The Jews of Algeria's own account`; `The Algerians in France's own account`; `The Kabyles' own account`. `Academic consensus` becomes `Academic debate`, or the other way, when the studies that were read say so.
5. **Whose voice each source is.** Yes: its author or its publisher belongs to the community or is the state, and the first sentence of the account names both and the day. No: it may stand in the agreed core or in the academic account only.

   | Source | The holder's own voice |
   |---|---|
   | the proclamation of 1 November 1954 | yes for `The fighters of the war of independence's own account` |
   | the Évian Accords | no: a text of both sides, for the core |
   | the preamble of the constitution of 2020; a dated message of the president of Algeria; law no. 26-10 of 12 May 2026 | yes for `Official position of Algeria` |
   | the French laws of 1999 and 2022; the statement of 13 September 2018 | yes for `Official position of France` |
   | the published testimony of a fighter or a prisoner | yes for the fighters, with name and day |
   | the book of a French soldier or general | no for any community of the row; the academic account or the core may cite it |
   | statements of the associations of harki families, of Europeans, of Jews, of Algerians in France | yes, each for its own community |
   | Mouloud Feraoun, Journal | yes for the Kabyles, on what the writer saw |

   A source that this table does not have is judged by “An account that has no source” of the README before a sentence rests on it.
6. **The six points of a page on colonial violence** (the pattern is `content/en/event/banda-1621.md` on `main` of `amado2k5/indonesia-museum`; read it once with `gh`): (1) **Who gave the order** is named when a source names them, with the order's date and words. (2) **What was done** stands in plain words, torture included: killed, burned, smoked to death, tortured, seized, moved into camps, as the row has them. (3) **Who counted each number,** when and how; where counts differ, the lowest and the highest stand with their counters. (4) **What came after:** an inquiry, a trial, an amnesty, a debate in parliament, or none. (5) **What the descendants say in their own published words;** where the museum has read none, the account says so in the one sentence of the README (“An account that has no source”). (6) **A missing official position is a gap that is stated** under its label, never filled from another's words; two needed accounts without a source make the page wait.
7. **The finding of the General Assembly** may stand on the page through another open source that prints the resolution: the page then names both. Without one the label is left out and named in the closing part.
8. **The card “How many Algerians died between 1954 and 1962”:** the count of the French army, the count of the Algerian state, and those of the historians, each with its year and its way, in the order of the page. **The card “What to call 1954 to 1962”:** `Academic debate`, `Official position of Algeria`, `Official position of France` with the law of 1999: the order of the page.
9. **The page of the war** has more accounts than any other. Each is 100 to 200 words, and none is merged with its neighbour. **Needed are** the academic view, the two states, and each people that the page names as a victim: the fighters, who speak for the Algerians, the families of the harkis, the Europeans and the Jews. The Assembly's finding and the Algerians in France are wished: the page on Paris in 1961 tells the latter. The description names the National Liberation Front, a settled name of `schema/own-voice.json` (A-04); so “liberation” does not stand in `left_to_others` of this page, and the word is used in the museum's voice nowhere but in such a name. The front that led the war and its army are named; the rival movement is named as a party.
10. Two fresh readers for each page and each card, one after the other, as “A framed page” says. Repair, read again, write the lines. **A page that waits** gets its row in `docs/work-orders/QUESTIONS.md`, with the id of the record written with its class, and nothing else (“A page that waits” of the README). For each other page take `below-floor` out of the list, import, build, and run `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- Words of praise or blame stand only with the one who says them. “Terrorists”, “rebels”, “martyrs”, “revolution” and “liberation” are never in the museum's voice.
- A person who tortured is named only as a judgment, their own published words or the state's statement name them.
- Women who were prisoners are told by what they themselves published. No picture of a prisoner.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a statement of a presidency was withdrawn or changed: both dates stand.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/war-of-independence.md content/en/event/torture-and-executions-1954-to-1962.md content/en/event/camps-of-the-war.md` | 300 to 600 words in the agreed core; two accounts or more, each 100 to 200 words with a citation of its holder, or at most one stated gap, which needs no citation. That the longest is more than 1.5 times the shortest is a warning: the page then says that the sources say no more |
| `python3 -I docs/work-orders/proof.py framed A-50c` | each record of the table has `x.frame`, the flag `contested`, and its frame with every needed label; a wished label that is missing is named after `:: end`. A record that waits has its row in `docs/work-orders/QUESTIONS.md`, and no `x.frame`, no `x.tensions`, no entry in `frames` and no text |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-50c-five.md 5 content/en/event/war-of-independence.md content/en/event/torture-and-executions-1954-to-1962.md content/en/event/camps-of-the-war.md` | 5 rows for each page, 0 open: one row for each of the five tests: page, test, the sentence that was looked at, and last the reader's answer. Test 3: every party that the agreements of Évian name, and every community of the row, stands on the page or in its list of gaps. |
| `ls content/tensions/how-many-algerians-died-1954-to-1962.json content/tensions/what-to-call-1954-to-1962.json` | 2; each has its two readers' line, or a row in `docs/work-orders/QUESTIONS.md` |
| `for p in event/war-of-independence event/torture-and-executions-1954-to-1962 event/camps-of-the-war; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check second-reader` | all pass, and none names a page of this order |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by page: accounts with their sources, accounts that are missing and why, the answers of the readers.
