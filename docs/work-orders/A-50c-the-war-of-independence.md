# A-50c · The war of independence; torture and executions; the camps

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-50b; A-19c |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction; with the framed orders it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/order.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus or one Sonnet |
| Size | 3 pages and 2 cards, counted from the rows of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Visitors read the war of 1954 to 1962 in its agreed facts and through up to nine accounts, and what the French army and courts did to prisoners and to the people of the countryside.

## Read

- “A framed page”, “Records by hand”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 9.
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

- **Sources, in the order in which they are opened:** The proclamation of 1 November 1954; the Évian Accords; the French laws of 1999 and 2022; the statement of the French presidency of 13 September 2018 on Maurice Audin and later ones; the resolutions of the General Assembly from 1957 to 1961, by their numbers from an open source, among them 1573 (XV) and 1724 (XVI), whose papers the ground work is asked for; studies on the camps and on torture that are open; the published testimony of fighters and prisoners. archive.org is read page by page; elysee.fr is open but for its search; legifrance.gouv.fr and gallica.bnf.fr refused our programs, and the papers of the United Nations are closed to them: ask the ground work for each by its number and its title. A study on a closed host is named by title and link, and no sentence rests on it.
- **Example, finished and read twice:** `content/en/state/rustamids.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/were-the-ibadis-kharijites.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; its lengths are no measure.
- **Files that this order writes:** `content/en/event/war-of-independence.md`, `content/en/event/torture-and-executions-1954-to-1962.md`, `content/en/event/camps-of-the-war.md`, each with its `.cites.json`; `content/tensions/how-many-algerians-died-1954-to-1962.json`, `content/tensions/what-to-call-1954-to-1962.json`; `ingest/selected/violence.json`; `schema/perspectives.json`; `site/templates/record.ts` (`CARDS`); `content/reviews/pages.json`; `docs/work-orders/proof/A-50c-five.md`; `ingest/own-manifest.jsonl`; the records in `data/event/` by the import.

## Steps

1. Branch `wo/A-50c-the-war-of-independence` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. **The records, complete,** in `ingest/selected/violence.json`, with the step `{ "name": "violence", "run": "selected", "stage": "library", "list": "violence" }` at the end of `ingest/order.json`. A-04 left the importer's own records of these subjects out, so nothing comes twice.

   | `id` | `kind` | `label` | `desc` | Years | Wikidata | `tie`, and the edge |
   |---|---|---|---|---|---|---|
   | `event/war-of-independence` | event | The war of independence, 1954 to 1962 | The National Liberation Front and its army fought France for the independence of Algeria. | from 1954 to 1962 | Q200790 | “The war was fought in Algeria.” `["in_period","period/war-of-independence"]` |
   | `event/torture-and-executions-1954-to-1962` | event | Torture and executions by the French army and courts, 1954 to 1962 | French soldiers and police tortured prisoners, and prisoners were executed with and without a judgment. | from 1954 to 1962 | Q3532562 | “Prisoners were held and killed in Algiers and other towns.” `["in_period","period/war-of-independence"]` |
   | `event/camps-of-the-war` | event | The camps of the war, 1954 to 1962 | The French army moved people of the countryside into camps under its guard. | from 1954 to 1962 | none | “The camps stood in many regions of Algeria.” `["in_period","period/war-of-independence"]` |

   Each has `"flags":["contested","below-floor"]`, `"imp":2`, `x.frame` and `x.tensions` as the next step gives them, and `src` with every source of the page. `below-floor` says that the page waits: it goes out of the list when both readers' lines stand. `contested` stays for good. The tie and each year are read in a source, which stands in `x.s.tie` and `x.s`: where the source says it otherwise, write what the source says. The ids in the edges and in `way_out` are proposals wherever the slice has no such record: find each by its name or number in `data/` and write the id that the importer gave. A Q number stands in `ext` as `{"wikidata":{"id":"Q…","line":"<path of the item>"}}`; “none” means that no number is written.
   - `event/camps-of-the-war`: No identifier was read.
3. **The frames,** one entry each in `frames` of `schema/perspectives.json`, and `x.frame` of the record. A card reaches its page by one row in `CARDS` of `site/templates/record.ts`, record id to the slugs of its cards; a record by hand has them in `x.tensions` too. The labels stand in this order, letter by letter:

   | Record | `frame` | `kind` | `labels`, in order | `left_to_others` | `way_out` | Cards |
   |---|---|---|---|---|---|---|
   | `event/war-of-independence` | `war-of-independence` | A, `order` modern | Finding of the UN General Assembly; Academic debate; Official position of Algeria; Official position of France; The fighters of the war of independence's own account; The families of the harkis' own account; The Europeans of Algeria's own account; The Jews of Algeria's own account; The Algerians in France's own account | events; operations to keep order; rebels; outlaws; terrorists; revolution; liberation; martyr; traitor; collaborator | `period/independent-algeria` | `how-many-algerians-died-1954-to-1962`, `what-to-call-1954-to-1962` |
   | `event/torture-and-executions-1954-to-1962` | `acts-of-the-war` | A, `order` modern | Academic consensus; Official position of Algeria; Official position of France; The fighters of the war of independence's own account | events; operations to keep order; rebels; outlaws; terrorists; revolution; liberation; martyr; traitor; collaborator | `period/independent-algeria` | none |
   | `event/camps-of-the-war` | `acts-of-the-war` | A, `order` modern | Academic consensus; Official position of Algeria; Official position of France | events; operations to keep order; rebels; outlaws; terrorists; revolution; liberation; martyr; traitor; collaborator | `period/independent-algeria` | none |

   New in `labels` of `schema/perspectives.json`, added in this pull request: `The fighters of the war of independence's own account`; `The families of the harkis' own account`; `The Europeans of Algeria's own account`; `The Jews of Algeria's own account`; `The Algerians in France's own account`. An account that has no source follows “An account that has no source” of the README; a finding of the United Nations whose paper nobody could read is left out of `labels` and named in the closing part. `Academic consensus` becomes `Academic debate`, or the other way, when the studies that were read say so.
4. **Whose voice each source is.** Yes: its author or its publisher belongs to the community or is the state, and the first sentence of the account names both and the day. No: it may stand in the agreed core or in the academic account only.

   | Source | The holder's own voice |
   |---|---|
   | the proclamation of 1 November 1954 | yes for `The fighters of the war of independence's own account` |
   | the Évian Accords | no: a text of both sides, for the core |
   | the French laws of 1999 and 2022; the statement of 13 September 2018 | yes for `Official position of France` |
   | the published testimony of a fighter or a prisoner | yes for the fighters, with name and day |
   | the book of a French soldier or general | no for any community of the row; the academic account or the core may cite it |
   | statements of the associations of harki families, of Europeans, of Jews, of Algerians in France | yes, each for its own community |

   A source that this table does not have is judged by “An account that has no source” of the README before a sentence rests on it.
5. **The six points of a page on colonial violence** (the pattern is `content/en/event/banda-1621.md` on `main` of `amado2k5/indonesia-museum`; read it once with `gh`): (1) **Who gave the order** is named when a source names them, with the order's date and words. (2) **What was done** stands in plain words, torture included: killed, burned, smoked to death, tortured, seized, moved into camps, as the row has them. (3) **Who counted each number,** when and how; where counts differ, the lowest and the highest stand with their counters. (4) **What came after:** an inquiry, a trial, an amnesty, a debate in parliament, or none. (5) **What the descendants say in their own published words;** where the museum has read none, the account says so in one sentence, or the page waits (“An account that has no source” of the README). (6) **A missing official position is a gap that is stated** under its label, never filled from another's words.
6. **The finding of the General Assembly** may stand on the page through another open source that prints the resolution: the page then names both. Without one the label is left out and named in the closing part.
7. **The card “How many Algerians died between 1954 and 1962”:** the count of the French army, the count of the Algerian state, and those of the historians, each with its year and its way, in the order of the page. **The card “What to call 1954 to 1962”:** `Academic debate`, `Official position of Algeria`, `Official position of France` with the law of 1999: the order of the page.
8. **The page of the war** has more accounts than any other. Each is 100 to 200 words, and none is merged with its neighbour. The front that led the war and its army are named; the rival movement is named as a party.
9. Two fresh readers for each page and each card, one after the other, as “A framed page” says. Repair, read again, write the lines. Then take `below-floor` out of the list, import, build, and run `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- Words of praise or blame stand only with the one who says them. “Terrorists”, “rebels”, “martyrs” and “revolution” are never in the museum's voice.
- A person who tortured is named only as a judgment, their own published words or the state's statement name them.
- Women who were prisoners are told by what they themselves published. No picture of a prisoner.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a statement of a presidency was withdrawn or changed: both dates stand.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/war-of-independence.md content/en/event/torture-and-executions-1954-to-1962.md content/en/event/camps-of-the-war.md` | 300 to 600 words in the agreed core; two accounts or more, each 100 to 200 words with a citation of its holder, or at most one stated gap. That the longest is more than 1.5 times the shortest is a warning: the page then says that the sources say no more |
| `python3 -I docs/work-orders/proof.py framed A-50c` | each record of the table has `x.frame`, the flag `contested`, and its frame with every label of the table; only a finding of the United Nations whose paper nobody could read may be missing, and is named after `:: end`. A record that waits has its row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-50c-five.md 15` | 0 open: one row for each page and each of the five tests: page, test, the sentence that was looked at, and last the reader's answer. Test 3: every party that the agreements of Évian name, and every community of the row, stands on the page or in its list of gaps. |
| `ls content/tensions/how-many-algerians-died-1954-to-1962.json content/tensions/what-to-call-1954-to-1962.json` | 2; each has its two readers' line, or a row in `docs/work-orders/QUESTIONS.md` |
| `for p in event/war-of-independence event/torture-and-executions-1954-to-1962 event/camps-of-the-war; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check second-reader` | all pass, and none names a page of this order |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by page: accounts with their sources, accounts that are missing and why, the answers of the readers.
