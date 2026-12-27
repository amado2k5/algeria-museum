# A-52 · The vote of December 1991 and the years after it

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-50e; A-08a |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction; with the framed orders it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/order.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus or one Sonnet |
| Size | 3 pages and 1 card, counted from two rows of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Visitors read what happened to a vote and then to a country, in sentences that name who did what as far as sources establish it, and no further.

## Read

- “A framed page”, “Records by hand”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole, as it stands on `main` after the pull request `design-repairs`; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 9.
- `docs/engineering/03-information-architecture.md`, section 2.25; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frame of this order:**

1. **The row “The years 1992 to 2002”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: C and A.
   - The agreed core is taken from: The cancelling of the vote in January 1992; decrees and laws, the law of 1999 and the Charter of 2005 included; official counts of the dead and the disappeared; findings of the UN Human Rights Committee.
   - Perspectives, in this order: Findings of UN bodies; Academic consensus or debate; Official position of Algeria; accounts of the families of the victims and of the disappeared.
   - The museum's own words: "the violence of 1992 to 2002"; "the army", "the security forces"; "armed Islamist groups", not named; "the Islamic Salvation Front, the party that won the first round of the vote of December 1991"; killed, disappeared, displaced.
   - Left to those who use them: "civil war" stands under the label of the scholars who use it; "national tragedy" under the label of Algeria's law; "black decade"; "terrorist"; "eradicator"; "holy warrior"; every name of an armed group.

2. **The row “The killings at Raïs, Bentalha and Relizane in 1997 and 1998; the monks of Tibhirine in 1996”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: Official statements; court files in France; UN findings.
   - Perspectives, in this order: Findings of UN bodies and courts; Academic debate; Official position of Algeria; accounts of the families and of the Church.
   - The museum's own words: "armed men killed <number> people at <place> on the night of <date>"; where sources disagree on who did it, the page says so.
   - Left to those who use them: a verdict on who did it; the names of armed groups.

- **Sources, in the order in which they are opened:** The decrees of 1992 and the law of 1999, asked by point 8 of the README's list; the Charter for Peace and National Reconciliation of 2005 and its ordinance of 27 February 2006 in the Official Journal; the report of the state's own commission on human rights and the president's statements on the dead (step 7); the concluding observations of the UN Human Rights Committee on Algeria (CCPR/C/79/Add.95 of 1998, CCPR/C/DZA/CO/3 of 2007, CCPR/C/DZA/CO/4 of 2018), asked of the ground work by number, each number checked on its first page; the statement of the families of the disappeared of 29 September 2023; the words of the two associations of victims in the acts of the seminar at Brussels in March 2007; the order of the French judges on Tibhirine, asked by point 9; the studies by the table of step 2. A study on a closed host is named by title and link, and no sentence rests on it.
- **Example, finished and read twice:** `content/en/state/rustamids.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/were-the-ibadis-kharijites.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; its lengths are no measure.
- **Files that this order writes:** `content/en/event/vote-of-december-1991.md`, the text of Q6470782 at `content/en/event/`, `content/en/event/monks-of-tibhirine.md`, each with its `.cites.json`; `content/tensions/what-to-call-1992-to-2002.json`; `ingest/selected/years-1992.json`; `ingest/frames.json`; `schema/record-fixes.json`; `schema/perspectives.json`; `docs/engineering/05-editorial-frames.md` (the lines of section 1 for new labels); `site/templates/record.ts` (`CARDS`); `content/reviews/pages.json`; `docs/work-orders/proof/A-52-five.md`; `ingest/own-manifest.jsonl`; the records in `data/event/` by the import.

## Steps

1. Branch `wo/A-52-the-years-1992-to-2002` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. **First, look. The document of each account:**

   | Page | Label | Needed or wished | The document | On 26 December 2026 |
   |---|---|---|---|---|
   | `event/vote-of-december-1991` | Finding of the UN Human Rights Committee | wished | CCPR/C/79/Add.95, CCPR/C/DZA/CO/3 and CCPR/C/DZA/CO/4, by point 10 of the list | not in hand |
   | `event/vote-of-december-1991` | Finding of the UN Working Group on Enforced or Involuntary Disappearances | wished | Its last report with the part on Algeria, by point 10 of the list | not in hand |
   | `event/vote-of-december-1991` | Academic debate | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: Luis Martinez, La guerre civile en Algérie, 1998, and James McDougall, A History of Algeria, 2017 | not in hand |
   | `event/vote-of-december-1991` | Official position of Algeria | needed | The Charter for Peace and National Reconciliation, Presidential decree no. 05-278 of 14 August 2005, Official Journal no. 55 of 15 August 2005, https://www.joradp.dz/FTP/jo-francais/2005/F2005055.pdf, and Ordinance no. 06-01 of 27 February 2006, Official Journal no. 11 of 28 February 2006, https://www.joradp.dz/FTP/jo-francais/2006/F2006011.pdf (articles 27, 45 and 46) | in hand |
   | `event/vote-of-december-1991` | The families of the disappeared's own account | needed | The Collectif des familles de disparu.e.s en Algérie, joint statement of 29 September 2023, https://www.ldh-france.org/wp-content/uploads/2023/10/Communique-conjoint-29-septembre.pdf | in hand |
   | `event/vote-of-december-1991` | The families of the victims of the 1990s' own account | needed | Cherifa Kheddar, president of the association Djazaïrouna, and Ali Merabet, president of the association Somoud, in the acts of the seminar “Pour la vérité, la paix et la conciliation”, Brussels, 18 and 19 March 2007, from pages 54 and 56, https://www.fidh.org/IMG/pdf/Actes_SeminaireAlgerieCVJ_mars2007_FR-2.pdf | in hand |
   | `Q6470782` | Finding of the UN Human Rights Committee | wished | CCPR/C/79/Add.95 of 1998, by point 10 of the list | not in hand |
   | `Q6470782` | Academic debate | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: Jacob Mundy, Imaginative Geographies of Algerian Violence, 2015 | not in hand |
   | `Q6470782` | Official position of Algeria | needed | The Charter for Peace and National Reconciliation, Presidential decree no. 05-278 of 14 August 2005, Official Journal no. 55 of 15 August 2005, https://www.joradp.dz/FTP/jo-francais/2005/F2005055.pdf, and Ordinance no. 06-01 of 27 February 2006, Official Journal no. 11 of 28 February 2006, https://www.joradp.dz/FTP/jo-francais/2006/F2006011.pdf (articles 27, 45 and 46): it speaks of the years and not of these nights, and the page says so | in hand |
   | `Q6470782` | The families of the victims of the 1990s' own account | needed | Cherifa Kheddar, president of the association Djazaïrouna, and Ali Merabet, president of the association Somoud, in the acts of the seminar “Pour la vérité, la paix et la conciliation”, Brussels, 18 and 19 March 2007, from pages 54 and 56, https://www.fidh.org/IMG/pdf/Actes_SeminaireAlgerieCVJ_mars2007_FR-2.pdf; and Nesroulah Yous, a survivor, Qui a tué à Bentalha ?, 2000, not opened | in hand |
   | `event/monks-of-tibhirine` | Finding of <the French court whose judgment or order is read, by its name> | wished | An order of the French judges, by point 9 of the list | not in hand |
   | `event/monks-of-tibhirine` | Academic debate | needed | A study that anyone can open: A-08a looks for it. Also, when it can be read: John Kiser, The Monks of Tibhirine, 2002 | not in hand |
   | `event/monks-of-tibhirine` | Official position of Algeria | needed | Look for it, as the paragraph below says | none known |
   | `event/monks-of-tibhirine` | The Church in Algeria's own account | needed | The testament of Christian de Chergé, prior of the monastery, 1 December 1993 and 1 January 1994, first printed on 29 May 1996; and the statement of the bishops of Algeria of 27 January 2018, at tsa-algerie.com | not in hand |

   For each needed account that says “none known”, look for real before a line is written: the community's own associations, churches, foundations, newspapers and archives; the ministry's site and the official journal of the state; open books and theses; each host after its `robots.txt`. “In hand” means that its text can be opened today: a saved file of the slice, or an address that was opened on 26 December 2026; some were read through a tool that sums a page up, so read each whole. “Not in hand” means that it has to come. **Look into `docs/work-orders/accounts-found.md` (A-08a) for each of these first.** When both tables have a document for one account, the open one that speaks most directly on the subject comes first, and both may be cited. The studies were named from general knowledge: read the title page before you cite one, and let no academic account rest on a book in copyright alone. Write into the pull request where you looked and what you found. Then “An account that has no source” of the README decides for each page.

   **With what is in hand today these would wait,** as a warning and no decision, because A-08a and your own search may fill the gap: `event/monks-of-tibhirine` (not in hand: Academic debate; Official position of Algeria; The Church in Algeria's own account).
3. **These are records of the importer,** made by A-04, with the flag `contested`. Their ids are read, never guessed: `python3 -I docs/work-orders/proof.py id <Q number>` prints the id. Each gets a row in `ingest/frames.json`, `{ "<id>": "<frame>" }`: the ingest puts `x.frame` on the record. A label that is not the one here is changed by a row in `labels` of `schema/record-fixes.json`, with its reason.

   | Wikidata | The title of the page | `frame` |
   |---|---|---|
   | Q6470782 | The killings at Raïs, August 1997 | `killings-of-1997-and-1998` |

   **The records, complete,** in `ingest/selected/years-1992.json`, with the step `{ "name": "years-1992", "run": "selected", "stage": "library", "list": "years-1992" }` at the end of `ingest/order.json`. A-04 left the importer's own records of these subjects out, so nothing comes twice. The records of the importer named above stay as they are: no second record is written for them.

   | `id` | `kind` | `label` | `desc` | Years | Wikidata | `tie`, and the edge |
   |---|---|---|---|---|---|---|
   | `event/vote-of-december-1991` | event | The vote of December 1991 and the years that followed | A vote for parliament was cancelled after its first round, and years of violence followed. | from 1991 to 2002 | Q3586959 | “The vote was held in Algeria.” `["in_period","period/independent-algeria"]` |
   | `event/monks-of-tibhirine` | event | The monks of Tibhirine, 1996 | Seven monks were taken from their monastery near Médéa and killed. | from 1996 to 1996 | Q2637132 | “The monastery stands near Médéa.” `["in_period","period/independent-algeria"]` |

   Each has `"flags":["contested","below-floor"]`, `"imp":2`, `x.frame` and `x.tensions` as the next step gives them (**the record of a page that waits has neither:** “A page that waits” of the README), and `src` with every source of the page. `below-floor` says that the page waits: it goes out of the list when both readers' lines stand. `contested` stays for good. The tie and each year are read in a source, which stands in `x.s.tie` and `x.s`: where the source says it otherwise, write what the source says. The ids in the edges and in `way_out` are proposals wherever the slice has no such record: find each by its name or number in `data/` and write the id that the importer gave. A Q number stands in `ext` as `{"wikidata":{"id":"Q…","line":"<path of the item>"}}`; “none” means that no number is written.
4. **The frames,** one entry each in `frames` of `schema/perspectives.json`, and `x.frame` of the record. A card reaches its page by one row in `CARDS` of `site/templates/record.ts`, record id to the slugs of its cards; a record by hand has them in `x.tensions` too. The labels stand in this order, letter by letter. A label that the table of step 2 calls wished stands in the frame only when its account has a source; a page that waits has no entry, no row in `CARDS` and no card:

   | Record | `frame` | `kind` | `labels`, in order | `left_to_others` | `way_out` | Cards |
   |---|---|---|---|---|---|---|
   | `event/vote-of-december-1991` | `years-1992-to-2002` | C, `order` modern | Finding of the UN Human Rights Committee; Finding of the UN Working Group on Enforced or Involuntary Disappearances; Academic debate; Official position of Algeria; The families of the disappeared's own account; The families of the victims of the 1990s' own account | civil war; national tragedy; black decade; terrorist; eradicator; holy warrior | `period/independent-algeria` | `what-to-call-1992-to-2002` |
   | `Q6470782` | `killings-of-1997-and-1998` | A, `order` modern | Finding of the UN Human Rights Committee; Academic debate; Official position of Algeria; The families of the victims of the 1990s' own account | civil war; national tragedy; black decade; terrorist; eradicator; holy warrior | `area/coast-and-tell` | none |
   | `event/monks-of-tibhirine` | `monks-of-tibhirine` | A, `order` modern | Finding of <the French court whose judgment or order is read, by its name>; Academic debate; Official position of Algeria; The Church in Algeria's own account | civil war; national tragedy; black decade; terrorist; eradicator; holy warrior | `place/medea` | none |

   New in `labels` of `schema/perspectives.json`, added in this pull request: `The families of the disappeared's own account`; `The families of the victims of the 1990s' own account`; `Finding of <the French court whose judgment or order is read, by its name>`; `The Church in Algeria's own account`. Section 1 of the frames does not name the communities “The Church in Algeria's own account” as such, while the row of section 2 asks for the account: add the line to section 1 in the same pull request, and name it there for the session that leads this folder. `Academic consensus` becomes `Academic debate`, or the other way, when the studies that were read say so.
5. **Whose voice each source is.** Yes: its author or its publisher belongs to the community or is the state, and the first sentence of the account names both and the day. No: it may stand in the agreed core or in the academic account only.

   | Source | The holder's own voice |
   |---|---|
   | the decrees of 1992; the law of 1999; the Charter of 2005 and its ordinance of 27 February 2006; a dated statement of the president | yes for `Official position of Algeria` |
   | the number of the state's commission on human rights, known through Human Rights Watch | no: a count for the core, with both named |
   | the concluding observations of the UN Human Rights Committee | yes for that body's finding |
   | a statement of an association of families of the disappeared; of the victims | yes, each for its own families |
   | the French court files as the press agency or a study prints them | yes for `Finding of <the court>`, only for what the court itself decided |
   | letters of the monks; a statement of the diocese of Algiers | yes for `The Church in Algeria's own account` |
   | the memoir of a former officer | no: it stands with its author in the academic account, with the answer to it |
   | Nesroulah Yous on Bentalha | yes for the families of the victims, as one survivor's words; what the book says on who did it stands with the answer to it |

   A source that this table does not have is judged by “An account that has no source” of the README before a sentence rests on it.
6. **The seven sentences of section 4 of the frames are the form.** Take them word for word and fill in only the figures and the documents. Sentence 1 names the party of 1989 to 1992, as the founder decided. Nothing else about it is told but its legal years, its votes and its dissolution.
7. **The documents of sentences 3 and 5.** The president's number: President Bouteflika said about 100,000 on 27 June 1999 (Human Rights Watch, World Report 2000, hrw.org) and about 150,000 on 23 February 2005 (a report of Al Jazeera, whose host is closed to us: link only); both numbers stand with their day. The state's own commission is the National Consultative Commission for the Promotion and Protection of Human Rights, chair Farouk Ksentini: it counted 6,146 cases and gave its report to the president at the end of March 2005; the report was never published, so the page says that it knows the number through Human Rights Watch, https://www.hrw.org/backgrounder/mena/algeria0905/3.htm. The Charter of 2005 (Q5086760, in `contested` by A-04) and Ordinance no. 06-01: the rest and return of members of the groups, article 27 on the disappeared, article 45 on the security forces, article 46 on what may be said.
8. **The page on the vote is the example page of kind C** (section 7 of the frames): write it first, and let both readers finish it.
9. **One record for the killings of 1997 and 1998.** The importer's record of Raïs (Q6470782) stays, and gets the frame `killings-of-1997-and-1998` by one row in `ingest/frames.json`; no second record is written by hand. Its text tells Bentalha (Q507359, in `contested` by A-04) and Relizane too, because the row of the frames joins them; its first sentence says so. **Raïs, Bentalha and Relizane:** sentence 4 for each place, with its night, its number and who counted. Where sources disagree on who did it, the page says so and gives no verdict. **Tibhirine:** the seven monks, when they were taken, what was announced and by whom in the words “an armed group”, what the French court has examined, what the Church says.
10. **The card “What to call 1992 to 2002, and who killed at Bentalha and Raïs”:** `Academic debate`; `Official position of Algeria`; the two accounts of families.
11. **Without the UN papers** the page says what the laws and the families' statements tell, and its closing part names each missing finding with its label. No page waits for a paper.
12. Two fresh readers for each page and each card, one after the other, as “A framed page” says. Repair, read again, write the lines. **A page that waits** gets its row in `docs/work-orders/QUESTIONS.md`, with the id of the record written with its class, and nothing else (“A page that waits” of the README). For each other page take `below-floor` out of the list, import, build, and run `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- **No armed group is named, not even to say that it is not named.** No source is cited whose title or address names one. The commit messages and the pull request obey the same rule: “a blocked organisation”, and the number of the entry that the check prints.
- A person is not called a member of a group. A living person is named only as a judgment names them.
- “Civil war”, “national tragedy”, “black decade”, “terrorist” stand under the label of who uses them.
- No picture of any kind on these pages. Algeria's Charter limits what may be said there: the page says so in one sentence with its source.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the check `safety` stops a sentence that names no group: write the file, the line and the number of the entry;
- a book accuses the army or a group of one killing and no other source does: it stands with its author and the answer to it, or it is left out.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/vote-of-december-1991.md content/en/$(python3 -I docs/work-orders/proof.py id Q6470782).md content/en/event/monks-of-tibhirine.md` | 300 to 600 words in the agreed core; two accounts or more, each 100 to 200 words with a citation of its holder, or at most one stated gap, which needs no citation. That the longest is more than 1.5 times the shortest is a warning: the page then says that the sources say no more |
| `python3 -I docs/work-orders/proof.py framed A-52` | each record of the table has `x.frame`, the flag `contested`, and its frame with every needed label; a wished label that is missing is named after `:: end`. A record that waits has its row in `docs/work-orders/QUESTIONS.md`, and no `x.frame`, no `x.tensions`, no entry in `frames` and no text |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/A-52-five.md 5 content/en/event/vote-of-december-1991.md content/en/$(python3 -I docs/work-orders/proof.py id Q6470782).md content/en/event/monks-of-tibhirine.md` | 5 rows for each page, 0 open: one row for each of the five tests: page, test, the sentence that was looked at, and last the reader's answer. Test 4: a book that accuses and a court that found nothing proved are given the weight that each has, and not as two names against two. |
| `ls content/tensions/what-to-call-1992-to-2002.json` | 1; each has its two readers' line, or a row in `docs/work-orders/QUESTIONS.md` |
| `for p in event/vote-of-december-1991 $(python3 -I docs/work-orders/proof.py id Q6470782) event/monks-of-tibhirine; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check second-reader` | all pass, and none names a page of this order |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by page: accounts with their sources, accounts that are missing and why, the answers of the readers.
