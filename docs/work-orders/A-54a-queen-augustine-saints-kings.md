# A-54a · The queen of the Aurès, Augustine, two saints, and the kings as ancestors

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-09; A-12, A-13, A-15, A-19; A-30a; A-08a |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction; with the framed orders it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/order.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus or one Sonnet |
| Size | 5 pages and 2 cards, counted from the row of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Visitors read how five figures of the past are remembered: what the oldest texts say and how far they stand from the events, what scholars make of them, and what those who honour them tell.

## Read

- “A framed page”, “Records by hand”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole, as it stands on `main` after the pull request `design-repairs`; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 9.
- `docs/engineering/03-information-architecture.md`, section 2.25; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frame of this order:**

1. **The row “The queen of the Aurès; Augustine of Hippo; Sidi Boumediene and the saints of the cities; the kings of Numidia as ancestors”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: E.
   - The agreed core is taken from: the texts, each with its date and distance from the events.
   - Perspectives, in this order: Before Islam (the kings of Numidia, Augustine): Academic consensus or debate; As each tradition tells it; Amazigh account. The Islamic era (the queen of the Aurès, Sidi Boumediene and the saints): Sunni sources first; Academic consensus or debate; As each other tradition tells it; Amazigh account.
   - The museum's own words: "is told", "the chronicle says", "pilgrims visit".
   - Left to those who use them: "myth", "really", "proved"; "sorceress" outside quotation.

- **Sources, in the order in which they are opened:** The queen: Ibn Khaldun, volume 1; Ibn Idhari; al-Bakri; Slouschz 1908 as the one who made much of her Judaism; Hannoum 2001. Augustine: Confessions, translated by Pilkington 1900; his letters by an old free edition; Possidius, the first Life of Augustine, translated by Weiskotten in 1919. The saints: Ibn Khaldun; Rinn 1884, an officer who counted brotherhoods; al-Hafnawi's dictionary of the scholars of Algeria of 1906. The kings: McDougall 2006 on how the past was told; a text of an Amazigh association, which is not known yet. A study on a closed host is named by title and link, and no sentence rests on it.
- **Example, finished and read twice:** `content/en/state/rustamids.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/were-the-ibadis-kharijites.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; its lengths are no measure.
- **Files that this order writes:** the text of Q284295 at `content/en/person/`, the text of Q8018 at `content/en/person/`, the text of Q590185 at `content/en/person/`, the text of Q3483161 at `content/en/person/`, `content/en/topic/kings-of-numidia-as-ancestors.md`, each with its `.cites.json`; `content/tensions/who-was-the-queen-of-the-aures.json`, `content/tensions/was-roman-africa-roman.json`; `ingest/selected/remembered.json`; `ingest/frames.json`; `schema/record-fixes.json`; `schema/perspectives.json`; `site/templates/record.ts` (`CARDS`); `content/reviews/pages.json`; `docs/work-orders/proof/A-54a-five.md`; `ingest/own-manifest.jsonl`; the records in `data/person/`, `data/topic/` by the import.

## Steps

1. Branch `wo/A-54a-queen-augustine-saints-kings` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. **First, look. The document of each account:**

   | Page | Label | Needed or wished | The document | On 26 December 2026 |
   |---|---|---|---|---|
   | `Q284295` | As Sunni tradition tells it | needed | Ibn Khaldun, `source/ibn-khaldun-de-slane-1852`, and Ibn Idhari, both among the saved files of the slice (`ia/ibn-khaldun-1.txt`, `ia/bayan-1.txt`) | in hand |
   | `Q284295` | Academic debate | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: Abdelmajid Hannoum, Colonial Histories, Post-Colonial Memories: The Legend of the Kahina, 2001 | not in hand |
   | `Q284295` | As Jewish tradition tells it | wished | Its label is left out of the frame | none known |
   | `Q284295` | As Amazigh tradition tells it | wished | Its label is left out of the frame | none known |
   | `Q8018` | Academic consensus | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: Peter Brown, Augustine of Hippo, 1967 | not in hand |
   | `Q8018` | As Christian tradition tells it | needed | Possidius, bishop of Calama, Life of St Augustine, translated by Weiskotten, 1919 | not in hand |
   | `Q590185` | As Sunni tradition tells it | needed | Yahya Ibn Khaldun, `source/yahya-ibn-khaldun-bel-1904` | not in hand |
   | `Q590185` | Academic consensus | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: Vincent Cornell, The Way of Abu Madyan, 1996 | not in hand |
   | `Q590185` | As Sufi tradition tells it | wished | Its label is left out of the frame | none known |
   | `Q3483161` | As Sunni tradition tells it | needed | Al-Hafnawi, Ta'rif al-khalaf bi-rijal al-salaf, Algiers, 1906 | not in hand |
   | `Q3483161` | Academic consensus | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: the article on al-Tha'alibi in the Encyclopaedia of Islam | not in hand |
   | `Q3483161` | As Sufi tradition tells it | wished | Its label is left out of the frame | none known |
   | `topic/kings-of-numidia-as-ancestors` | Academic debate | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: James McDougall, History and the Culture of Nationalism in Algeria, 2006 | not in hand |
   | `topic/kings-of-numidia-as-ancestors` | As Amazigh tradition tells it | needed | Look for it, as the paragraph below says | none known |

   For each needed account that says “none known”, look for real before a line is written: the community's own associations, churches, foundations, newspapers and archives; the ministry's site and the official journal of the state; open books and theses; each host after its `robots.txt`. “In hand” means that its text can be opened today: a saved file of the slice, or an address that was opened on 26 December 2026; some were read through a tool that sums a page up, so read each whole. “Not in hand” means that it has to come. **Look into `docs/work-orders/accounts-found.md` (A-08a) for each of these first.** When both tables have a document for one account, the open one that speaks most directly on the subject comes first, and both may be cited. The studies were named from general knowledge: read the title page before you cite one, and let no academic account rest on a book in copyright alone. Write into the pull request where you looked and what you found. Then “An account that has no source” of the README decides for each page.

   **With what is in hand today these would wait,** as a warning and no decision, because A-08a and your own search may fill the gap: `Q284295` (fewer than two accounts in hand; not in hand: Academic debate); `Q8018` (not in hand: Academic consensus; As Christian tradition tells it); `Q590185` (not in hand: As Sunni tradition tells it; Academic consensus); `Q3483161` (not in hand: As Sunni tradition tells it; Academic consensus); `topic/kings-of-numidia-as-ancestors` (not in hand: Academic debate; As Amazigh tradition tells it).
3. **These are records of the importer,** made by A-04, with the flag `contested`. Their ids are read, never guessed: `python3 -I docs/work-orders/proof.py id <Q number>` prints the id. Each gets a row in `ingest/frames.json`, `{ "<id>": "<frame>" }`: the ingest puts `x.frame` on the record. A label that is not the one here is changed by a row in `labels` of `schema/record-fixes.json`, with its reason.

   | Wikidata | The title of the page | `frame` |
   |---|---|---|
   | Q284295 | The queen of the Aurès | `queen-of-the-aures` |
   | Q8018 | Augustine of Hippo | `augustine-of-hippo` |
   | Q590185 | Abu Madyan, called Sidi Boumediene | `saints-of-the-cities` |
   | Q3483161 | Abd al-Rahman al-Tha'alibi | `saints-of-the-cities` |

   **The records, complete,** in `ingest/selected/remembered.json`, with the step `{ "name": "remembered", "run": "selected", "stage": "library", "list": "remembered" }` at the end of `ingest/order.json`. A-04 left the importer's own records of these subjects out, so nothing comes twice. The records of the importer named above stay as they are: no second record is written for them.

   | `id` | `kind` | `label` | `desc` | Years | Wikidata | `tie`, and the edge |
   |---|---|---|---|---|---|---|
   | `topic/kings-of-numidia-as-ancestors` | history | The kings of Numidia as ancestors | How Massinissa, Jugurtha and others are told today as ancestors of the people of this land. | none | none | “The kings ruled from Cirta, today's Constantine.” `["about","person/masinissa"]` |

   Each has `"flags":["contested","below-floor"]`, `"imp":2`, `x.frame` and `x.tensions` as the next step gives them (**the record of a page that waits has neither:** “A page that waits” of the README), and `src` with every source of the page. `below-floor` says that the page waits: it goes out of the list when both readers' lines stand. `contested` stays for good. The tie and each year are read in a source, which stands in `x.s.tie` and `x.s`: where the source says it otherwise, write what the source says. The ids in the edges and in `way_out` are proposals wherever the slice has no such record: find each by its name or number in `data/` and write the id that the importer gave. A Q number stands in `ext` as `{"wikidata":{"id":"Q…","line":"<path of the item>"}}`; “none” means that no number is written.
   - `topic/kings-of-numidia-as-ancestors`: No identifier: the subject is the memory and not the kings. The kings themselves have plain pages by A-12.
4. **The frames,** one entry each in `frames` of `schema/perspectives.json`, and `x.frame` of the record. A card reaches its page by one row in `CARDS` of `site/templates/record.ts`, record id to the slugs of its cards; a record by hand has them in `x.tensions` too. The labels stand in this order, letter by letter. A label that the table of step 2 calls wished stands in the frame only when its account has a source; a page that waits has no entry, no row in `CARDS` and no card:

   | Record | `frame` | `kind` | `labels`, in order | `left_to_others` | `way_out` | Cards |
   |---|---|---|---|---|---|---|
   | `Q284295` | `queen-of-the-aures` | E, `order` islamic | As Sunni tradition tells it; Academic debate; As Jewish tradition tells it; As Amazigh tradition tells it | myth; really; proved; sorceress | `area/aures-and-east` | `who-was-the-queen-of-the-aures` |
   | `Q8018` | `augustine-of-hippo` | E, `order` ancient | Academic consensus; As Christian tradition tells it | myth; really; proved | `place/annaba` | `was-roman-africa-roman` |
   | `Q590185` | `saints-of-the-cities` | E, `order` islamic | As Sunni tradition tells it; Academic consensus; As Sufi tradition tells it | myth; really; proved | `place/tlemcen` | none |
   | `Q3483161` | `saints-of-the-cities` | E, `order` islamic | As Sunni tradition tells it; Academic consensus; As Sufi tradition tells it | myth; really; proved | `monument/casbah-of-algiers` | none |
   | `topic/kings-of-numidia-as-ancestors` | `kings-of-numidia-as-ancestors` | E, `order` ancient | Academic debate; As Amazigh tradition tells it | myth; really; proved | `monument/medracen` | none |

   New in `labels` of `schema/perspectives.json`, added in this pull request: `As Amazigh tradition tells it`. `Academic consensus` becomes `Academic debate`, or the other way, when the studies that were read say so.
5. **Whose voice each source is.** Yes: its author or its publisher belongs to the community or is the state, and the first sentence of the account names both and the day. No: it may stand in the agreed core or in the academic account only.

   | Source | The holder's own voice |
   |---|---|
   | Ibn Khaldun; Ibn Idhari; al-Bakri | yes for `As Sunni tradition tells it`, each with its date and distance |
   | Slouschz 1908 | no: a scholar; it is not the Jewish tradition |
   | Augustine, Confessions and letters | yes for his own words, in the core |
   | a statement of the Church in Algeria | yes for `As Christian tradition tells it` |
   | Rinn 1884 | no: an officer |
   | a text of a brotherhood itself | yes for `As Sufi tradition tells it` |
   | published words of an Amazigh association or author | yes for `As Amazigh tradition tells it`, with name and day |
   | Possidius, Life of Augustine | yes for `As Christian tradition tells it`: a bishop who knew him |

   A source that this table does not have is judged by “An account that has no source” of the README before a sentence rests on it.
6. **The page on the queen of the Aurès is the example page of kind E** (section 7 of the frames): write it first, and let both readers finish it. Each chronicle is told with its date, its distance from the events, and to its own outcome: her prophecy, her sons, her death. Two chronicles are said to disagree only where their pages do.
7. **The card “Who was the queen of the Aurès”:** the oldest Arabic writer that was read, then the later ones, under `As Sunni tradition tells it` with their names and years; `Academic debate`; `As Jewish tradition tells it` only when the page has it; `As Amazigh tradition tells it`: the order of the page. **The card “Was Roman Africa Roman”:** what Latin, Punic and Libyan inscriptions show stands in `agreed` with their counts; `Academic debate` gives the readings. Its place is the page of Augustine and `period/roman-africa`.
8. **The saints:** what is known of the life, then what pilgrims visit and tell. The kings' page tells how the memory was made, when and by whom, and does not decide who descends from whom.
9. Two fresh readers for each page and each card, one after the other, as “A framed page” says. Repair, read again, write the lines. **A page that waits** gets its row in `docs/work-orders/QUESTIONS.md`, with the id of the record written with its class, and nothing else (“A page that waits” of the README). For each other page take `below-floor` out of the list, import, build, and run `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- “Is told”, “the chronicle says”, “pilgrims visit”. “Myth”, “really”, “proved” and “sorceress” only in quotation marks; “al-Kahina” is explained as the word of those who fought her.
- For the Islamic era the Sunni account comes first, then the academic one, then each other tradition, then the Amazigh account, as the row says: the queen and the two saints follow it.
- No miracle is told as a fact and none is mocked. No picture of a saint or of the queen: every one is invented, and says so if it is shown at all.
- The Jewish account of the queen is given only when a Jewish source tells it; else the claim that she was Jewish stands in the academic account with who made it.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a text of a brotherhood names a living leader: leave the name out.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/$(python3 -I docs/work-orders/proof.py id Q284295).md content/en/$(python3 -I docs/work-orders/proof.py id Q8018).md content/en/$(python3 -I docs/work-orders/proof.py id Q590185).md content/en/$(python3 -I docs/work-orders/proof.py id Q3483161).md content/en/topic/kings-of-numidia-as-ancestors.md` | 300 to 600 words in the agreed core; two accounts or more, each 100 to 200 words with a citation of its holder, or at most one stated gap, which needs no citation. That the longest is more than 1.5 times the shortest is a warning: the page then says that the sources say no more |
| `python3 -I docs/work-orders/proof.py framed A-54a` | each record of the table has `x.frame`, the flag `contested`, and its frame with every needed label; a wished label that is missing is named after `:: end`. A record that waits has its row in `docs/work-orders/QUESTIONS.md`, and no `x.frame`, no `x.tensions`, no entry in `frames` and no text |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-54a-five.md 5 content/en/$(python3 -I docs/work-orders/proof.py id Q284295).md content/en/$(python3 -I docs/work-orders/proof.py id Q8018).md content/en/$(python3 -I docs/work-orders/proof.py id Q590185).md content/en/$(python3 -I docs/work-orders/proof.py id Q3483161).md content/en/topic/kings-of-numidia-as-ancestors.md` | 5 rows for each page, 0 open: one row for each of the five tests: page, test, the sentence that was looked at, and last the reader's answer. Test 5: a chronicler whom the museum knows only through Ibn Khaldun is given as such. |
| `ls content/tensions/who-was-the-queen-of-the-aures.json content/tensions/was-roman-africa-roman.json` | 2; each has its two readers' line, or a row in `docs/work-orders/QUESTIONS.md` |
| `for p in $(python3 -I docs/work-orders/proof.py id Q284295) $(python3 -I docs/work-orders/proof.py id Q8018) $(python3 -I docs/work-orders/proof.py id Q590185) $(python3 -I docs/work-orders/proof.py id Q3483161) topic/kings-of-numidia-as-ancestors; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check second-reader` | all pass, and none names a page of this order |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by page: accounts with their sources, accounts that are missing and why, the answers of the readers.
