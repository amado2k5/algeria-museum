# A-26 · The deep Sahara

| | |
|---|---|
| Museum | The Share, the museum of Algeria (`amado2k5/algeria-museum`) |
| Needs | A-09 |
| May run beside | every order of group B with no “Needs” between it and this one, in either direction; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | one text of 500 to 800 words; 17 names that must have a page; the accounts are the rows of this order in `docs/work-orders/accounts.md`, which A-09 counts |
| Second reader | no |

## Goal

The page “The deep Sahara” at `/region/deep-sahara/` tells this land: the Hoggar and the Tassili n'Ajjer, the oases of the Touat, the Gourara and the Tidikelt, and the roads to the south. Its best-known places, roads and sites can be read about, and a visitor whose family comes from here finds their town with its name in its own scripts.

## Read

- “A land”, “The seven lands”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.10, 2.12, 2.13 and 4; `docs/engineering/01-concept.md`, section 5.
- `docs/engineering/05-editorial-frames.md`, sections 2 to 4; this order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `area/deep-sahara`; the places, monuments, events and roads whose land it is.
- **Sources, in the order in which they are opened:** Duveyrier 1864; Barth 1857; Martin 1908; the articles on the towns. A book is read by its pages, as “A book that is queued” of this folder's README says; its number stands in the table of A-08.
- **Example:** `content/en/area/high-plateaux.md` for the form (it is shorter than the floor), `content/en/place/tahert.md` for an account of a place.
- **Files that this order writes:** `content/en/area/deep-sahara.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/`: a record is repaired as “A repair of a record” says.

## Steps

1. Branch `wo/A-26-deep-sahara` from `main`; write the order's line in `docs/work-orders/STATE.md` as taken. Get the engine as “The engine” of this folder's README says.
2. List the records of the land by class, period and importance.
3. **The text of the land,** as “A land” says. It must tell, each with a source: the mountains and Mount Tahat; the plateau and its rock forests; the wells and the foggaras; the oases and their red towns; the Tuareg of the Hoggar and the Ajjer; the people of the gardens; salt, dates and roads; Tamanrasset; oil and gas; the ahellil of the Gourara. A point that no source carries is left out and named in the pull request.
4. **“Beside the records”:** two numbers with their sources and years, in one sentence of the text: the share of the country's ground and of its people that lies in this land, as the sum of its provinces from the last census whose page could be read. If a province has no figure, the sentence is left out and the pull request says so. On 26 December 2026 the engine's step `base` carried no facts into the record of a land, so the table of `/share/region/` says that it has no source: the question stands in `docs/work-orders/QUESTIONS.md`. When it is answered, write the same two numbers where the answer says.
5. **Towns and nature that must have a page** (Q numbers read on 26 December 2026): Tamanrasset Q205792, Djanet Q1014380, Timimoun Q1021173, Adrar Q251181, In Salah Q255251, Reggane Q582905, Hoggar Mountains Q26399, Touat Q909981, Gourara Q3111691, Tidikelt Q3528188, Assekrem Q23823514, In Amenas Q3118424, Mount Tahat Q822326, Illizi Q640740, Tindouf Q328510, Abalessa Q283326, In Eker Q3149614. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: places and roads. The account of a monument belongs to its period. A town's account goes period by period.
7. **The pages of the periods** at `/region/deep-sahara/<period>/`: open each that the build made, compare ten records with their sources for the right land and period. A wrong one is repaired as “A repair of a record” says.
8. Build. Look at `/region/deep-sahara/`: the comb by period, the provinces, the peoples and languages, “Written as”, the neighbouring lands. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No “empty”, no “lost”, no dunes at sunset. The nuclear tests (A-50b), the camps near Tindouf (A-30b, A-51) and the slave trade (A-50f) stand under frames: one dated line. At In Amenas stands sentence 6 of section 4 of the frames, word for word with its source, and nothing more. The ahellil has no Q number here: find its record by name.
- The seven lands are equals: no land is a centre, an edge or a remote land. No account of a place retells an event under a frame.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- more than 150 accounts fall to this order: finish the places of importance 1 first, hand back, and ask for a second order;
- the census and another source differ by more than a fifth on one number: both stand, with their years.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/deep-sahara.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/3 content/en/area/deep-sahara.md` | 8 citations or more, from 3 sources or more |
| `python3 -I docs/work-orders/proof.py accounts A-26`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names A-26`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/region/deep-sahara/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose land or period was repaired, as a number by importer.
