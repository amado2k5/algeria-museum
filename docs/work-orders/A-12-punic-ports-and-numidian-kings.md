# A-12 · Punic ports and Numidian kings

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-09 |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | one text of 600 to 900 words; 16 names that must have a page; the accounts are the rows of this order in `docs/work-orders/accounts.md`, which A-09 counts |
| Second reader | no |

## Goal

The page “Punic ports and Numidian kings” at `/period/punic-ports-and-numidian-kings/` tells this period in the museum's voice, with its sources: the ports that Phoenicians and Carthage founded, and the kings of Numidia from Syphax to Juba I. Its best-known people, places, things and events have their accounts.

## Read

- “A period”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.4, 2.11 and 4; `docs/engineering/01-concept.md`, section 4.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.
- `docs/engineering/05-editorial-frames.md`, sections 2 to 4.

## Inputs

- The record `period/punic-ports-and-numidian-kings`; every record whose period it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Sallust; Gsell, volumes 1 to 7 by the pages that are open; Faidherbe 1870 on the inscriptions; the articles named in the note of the period. A book is read by its pages, as “A book that is queued” of this folder's README says; its number stands in the table of A-08.
- **Example:** `content/en/period/rustamids-of-tahert-and-their-neighbours.md` (440 words on the slice); `content/en/person/abd-al-rahman-ibn-rustam.md` for an account.
- **Files that this order writes:** `content/en/period/punic-ports-and-numidian-kings.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/`: a record is repaired as “A repair of a record” says.

## Steps

1. Branch `wo/A-12-punic-ports-and-numidian-kings` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. List the records of the period by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
3. **The text of the period,** as “A period” says. It must tell, each with a source: Hippo, Icosium, Iol and the other ports; the two kingdoms of the Massylii and the Masaesyli; Syphax, Gaia, Massinissa and Micipsa; Cirta; the war of Rome against Jugurtha as Sallust, a Roman, tells it; the royal tombs, the Medracen first; Punic and Libyan writing; the end at Thapsus. A point that no source carries is left out and named in the pull request.
4. **Names that must have a page** (the Q numbers were read on 26 December 2026): Numidia Q102679, Mauretania Q309272, Masinissa Q314685, Jugurtha Q156173, Micipsa Q54223, Syphax Q353141, Juba I of Numidia Q379277, Gaia (king) Q1275953, Hippo Regius Q858024, Cirta Q1093156, Medracen Q1538575, Icosium Q3502671, Jugurthine War Q827612, Battle of Cirta Q1660792, Battle of Thapsus Q849653, Sophonisba Q241210. A place, monument, state, event, object or work without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and what is missing; one row may hold several. **Persons without a record are one number there and nothing more,** in the words “persons without a record: 2”. A person under a frame is in the list of another order.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. Build. Look at `/period/punic-ports-and-numidian-kings/`: the seven lands stand in their fixed order, the periods before and after are linked, and the comb “What this period rests on” counts the sources. Read the page once more aloud against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- Sallust and Livy are Roman voices: the text says so each time a motive or a character is told. The kings as ancestors of today are A-54a, one sentence and the link once that page is read.
- The text never begins with “The era”: the line of the period stands behind a year. No year comes from the working spans of the concept.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a coin is given to two kings by two holders;
- the period has fewer than 20 record pages after the build: name the class that is missing. The floor is not lowered.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/punic-ports-and-numidian-kings.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/punic-ports-and-numidian-kings.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts A-12`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names A-12`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/period/punic-ports-and-numidian-kings/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; the names without a record as a number, and by name only where no person is among them.
