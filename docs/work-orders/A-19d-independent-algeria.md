# A-19d · Independent Algeria

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-09 |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | one text of 600 to 900 words; 20 names that must have a page; the accounts are the rows of this order in `docs/work-orders/accounts.md`, which A-09 counts |
| Second reader | no |

## Goal

The page “Independent Algeria” at `/period/independent-algeria/` tells this period in the museum's voice, with its sources: the state since 1962, its presidents, its oil and gas, its schools and languages, its writers, musicians and athletes. Its best-known people, places, things and events have their accounts.

## Read

- “A period”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.4, 2.11 and 4; `docs/engineering/01-concept.md`, section 4.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.
- `docs/engineering/05-editorial-frames.md`, sections 2 to 4.

## Inputs

- The record `period/independent-algeria`; every record whose period it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** the constitution and the laws in the Official Journal; the articles on the presidents; open studies; the national office of statistics. A book is read by its pages, as “A book that is queued” of this folder's README says; its number stands in the table of A-08.
- **Example:** `content/en/period/rustamids-of-tahert-and-their-neighbours.md` (440 words on the slice); `content/en/person/abd-al-rahman-ibn-rustam.md` for an account.
- **Files that this order writes:** `content/en/period/independent-algeria.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/`: a record is repaired as “A repair of a record” says.

## Steps

1. Branch `wo/A-19d-independent-algeria` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. List the records of the period by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
3. **The text of the period,** as “A period” says. It must tell, each with a source: Ben Bella, Boumédiène, Bendjedid, Boudiaf, Bouteflika by office and years; oil and gas in the state's hands; schools and Arabic; the earthquakes of 1980 and 2003; October 1988, Kabylia, 1992 to 2002 and 2019, each in one dated line that leads to its page; the attack at the gas plant near In Amenas on 16 January 2013 in the words of sentence 6 of section 4 of the frames; raï, chaabi and Kabyle song; books, films and sport; the new provinces. A point that no source carries is left out and named in the pull request.
4. **Names that must have a page** (the Q numbers were read on 26 December 2026): Algeria Q262, Houari Boumédiène Q310855, Chadli Bendjedid Q314688, Mohamed Boudiaf Q314691, Kateb Yacine Q379962, Assia Djebar Q157313, Khaled (musician) Q312609, Warda Al-Jazairia Q268615, Maqam Echahid Q3056085, Djamaa el Djazaïr Q23012984, Hassiba Boulmerka Q233870, Mohammed Dib Q462649, Raï Q839029, Chaabi (Algeria) Q2961766, Abdelaziz Bouteflika Q57308, 1980 El Asnam earthquake Q3499552, 2003 Boumerdès earthquake Q116688, Mohammed Arkoun Q2738498, Cheikha Rimitti Q452186, Ahlam Mosteghanemi Q1772341. A place, monument, state, event, object or work without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and what is missing; one row may hold several. **Persons without a record are one number there and nothing more,** in the words “persons without a record: 2”. A person under a frame is in the list of another order.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. Build. Look at `/period/independent-algeria/`: the seven lands stand in their fixed order, the periods before and after are linked, and the comb “What this period rests on” counts the sources. Read the page once more aloud against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- Section 3 and the seven sentences of section 4 of the frames bind every line on 1988 to today. No armed group is named: sentence 7 is the rule. No link to a site of a party. Living persons: public office and published work only. The memorial above Algiers and the council of 1965 have settled names in `schema/own-voice.json`; the taking of power of 1965 is told in plain words, with who did it and the day.
- The text never begins with “The era”: the line of the period stands behind a year. No year comes from the working spans of the concept.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a sentence on the present would need a source younger than a year and only one paper has it;
- the period has fewer than 20 record pages after the build: name the class that is missing. The floor is not lowered.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/independent-algeria.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/independent-algeria.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts A-19d`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names A-19d`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/period/independent-algeria/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; the names without a record as a number, and by name only where no person is among them.
