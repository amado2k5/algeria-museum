# A-19a · The Regency of Algiers

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-09 |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | one text of 600 to 900 words; 17 names that must have a page; the accounts are the rows of this order in `docs/work-orders/accounts.md`, which A-09 counts |
| Second reader | no |

## Goal

The page “The Regency of Algiers” at `/period/regency-of-algiers/` tells this period in the museum's voice, with its sources: the brothers Aruj and Hayreddin, the pashas, aghas and deys, the city of Algiers, the beys of Constantine, Oran and Titteri. Its best-known people, places, things and events have their accounts.

## Read

- “A period”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.4, 2.11 and 4; `docs/engineering/01-concept.md`, section 4.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.
- `docs/engineering/05-editorial-frames.md`, sections 2 to 4.

## Inputs

- The record `period/regency-of-algiers`; every record whose period it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Grammont 1887; Shaler 1826; Shaw 1738; the two volumes of the Corpus of 1901; the article “Regency of Algiers” (1393323513). A book is read by its pages, as “A book that is queued” of this folder's README says; its number stands in the table of A-08.
- **Example:** `content/en/period/rustamids-of-tahert-and-their-neighbours.md` (440 words on the slice); `content/en/person/abd-al-rahman-ibn-rustam.md` for an account.
- **Files that this order writes:** `content/en/period/regency-of-algiers.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/`: a record is repaired as “A repair of a record” says.

## Steps

1. Branch `wo/A-19a-regency-of-algiers` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. List the records of the period by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
3. **The text of the period,** as “A period” says. It must tell, each with a source: how Algiers called the brothers and what they did; the tie to Istanbul and how it loosened; who ruled, by the names of the offices; the janissaries, the kouloughlis, the people of the city; the attack of 1541 and the bombardments; Kabylia's own kingdoms; Salah Rais, Muhammad ben Uthman, Hussein; the mosques and palaces; plague and hunger; corsairs and captives in one paragraph that leads to their page (A-50f); the affair of the grain debt and the fly whisk, with who tells it. A point that no source carries is left out and named in the pull request.
4. **Names that must have a page** (the Q numbers were read on 26 December 2026): Regency of Algiers Q3045696, Aruj Barbarossa Q470634, Hayreddin Barbarossa Q200582, Casbah of Algiers Q662102, Ketchaoua Mosque Q2471799, Djamaa el Djedid Q12192958, Battle of Algiers (1541) Q2502863, Baba Mohammed ben-Osman Q28494872, Hussein Dey Q1387563, Raïs Hamidou Q1399623, Salah Rais Q2475368, Ahmed Bey Palace Q12232975, Ahmed Bey Q401186, Kingdom of Beni Abbas Q3446243, Kingdom of Kuku Q3446186, Bombardment of Algiers (1816) Q891806, Ahmad al-Maqqari Q293551. A place, monument, state, event, object or work without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and what is missing; one row may hold several. **Persons without a record are one number there and nothing more,** in the words “persons without a record: 2”. A person under a frame is in the list of another order.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. Build. Look at `/period/regency-of-algiers/`: the seven lands stand in their fixed order, the periods before and after are linked, and the comb “What this period rests on” counts the sources. Read the page once more aloud against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No “Barbary”, no “pirates” in the museum's voice. “The Turks” is said of people from the empire only where a source does. Grammont writes as a Frenchman of 1887: his judgments are not repeated.
- The text never begins with “The era”: the line of the period stands behind a year. No year comes from the working spans of the concept.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two sources give the blow of 1827 two different courses: both stand, each named;
- the period has fewer than 20 record pages after the build: name the class that is missing. The floor is not lowered.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/regency-of-algiers.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/regency-of-algiers.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts A-19a`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names A-19a`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/period/regency-of-algiers/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; the names without a record as a number, and by name only where no person is among them.
