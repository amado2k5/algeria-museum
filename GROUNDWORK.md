# algeria.islam.museum: the ground work, folder by folder

Gathered on 27 December 2026 by Claude Code (Opus 5.6). Every downloaded file has one line in `manifests/harvest_manifest-<harvester>.jsonl` with its source, address, licence, checksum, size and time. `manifests/harvest_manifest.classified.jsonl` holds all lines together, each with a class of licence. `START-HERE.md` says what is still running.

**Scope.** Today's Algeria in every era, from the first people to today. Contested history is told with labelled perspectives.

| Folder | What it holds | Made by | Licence | How to use it |
|---|---|---|---|---|
| `index/wikidata/compact.jsonl.gz` | 81,995 items, one line each | `scripts/wikidata.py`, `wikidata_compact.py` | CC0 | The backbone for facts, never for prose. It still holds items the lists leave out |
| `wikidata/` | The full Wikidata files behind it | `scripts/wikidata.py`, `wikidata_extra.py` | CC0 | Read the compact file instead |
| `index/must-not-miss/` | States, rulers, people, places, buildings, events and works | `scripts/must_not_miss.py algeria` | CC0 | Every row gets a record or a written reason. The order follows fame on Wikipedia: weigh the eras yourself |
| `index/gazetteer/` | 20,602 places | `scripts/gazetteer_from_compact.py`, `gazetteer.py` | CC0 (Wikidata), ODbL (OpenStreetMap) | Do not show the 5,171 places without a name |
| `places/` | Outlines of the country, provinces and districts; settlements, roads and waters; Pleiades, AWMC, al-Thurayya, Natural Earth | `scripts/files.py`, `hdx.py`; the ancient layers copied from another country's folder | One licence for each file, in the manifest | A border is one source's line: name the source |
| `land/` | Copernicus heights (458 tiles), ESA land cover (56 tiles) | `scripts/big_files.py` | Copernicus licence; CC BY 4.0 | Credit DLR and Airbus for the heights |
| `datasets/zenodo/` | 14 records: Kabyle pottery and speech, the Rustamids, Timgad, Hippo Regius, rock engravings | `scripts/zenodo.py algeria` | One licence for each record; one is read and cite only | Cite |
| `datasets/itiner-e/` | 1,696 pieces of Roman road | `scripts/itinere.py algeria` | CC BY 4.0 | Show the certainty of each |
| `datasets/edh/` | Inscriptions of Mauretania Caesariensis and Numidia, and all found in Algeria (arriving) | `scripts/edh.py algeria` | CC BY-SA 4.0 | Double square brackets mark a name that was erased in antiquity: show it as erased |
| `articles/<publisher>/` | 30 open articles picked by title | `scripts/article_pdfs.py algeria` | CC BY, read on each page | Cite. `_link_only.json` lists the others with the reason |
| `modern/law/mjp/` | 23 laws, treaties and constitutions in French, 1830 to 2020 | `scripts/files.py algeria-docs` | Official texts; the site's notes are read and cite only | Cite article numbers |
| `modern/law/constitute/` | The constitutions of 2016 and 2020 in English | `scripts/files.py algeria-docs` | Read and cite only | Cite article numbers |
| `modern/treaties/pa-x/` | Peace agreements on Algeria and on Western Sahara | `scripts/files.py algeria-docs` | Read and cite only | One agreement in each row, with its text |
| `texts/wikisource/` | Travel books, studies and laws in French; the declaration of November 1954 and the oath to Abd al-Qadir in Arabic | `scripts/wikisource.py algeria` | CC BY-SA 4.0 for the copy; the text as its page says | Check each text against its source before a quotation. The old books carry the views of the colonial time |
| `modern/hdx/`, `modern/world-bank/` | Population and other figures, World Bank indicators | `scripts/hdx.py`, `files.py` | One licence for each file | Give source and year with each figure |
| `met-open-access/`, `cleveland-open-access/`, `museums/` | Objects of nine museums. Pictures were saved for the Met and Cleveland, a few for others | the museum scripts, `scripts/run/algeria-open-museums-*.sh` | CC0 mostly; one licence for each line | Read the find place before use |
| `periods/periodo/` | Definitions of periods with their sources | `scripts/files.py` | CC0 | Names and dates of the eras |
| `scripts-and-languages/` | Typefaces and Unicode charts, among them Tifinagh and Phoenician | `scripts/files.py` | OFL; Unicode terms | |
| `scripts/countries/algeria-*` | The lists: 100 books, 200 Commons sets, 189 articles, Zenodo records, documents | written by hand | none | Add to a list, then run its script again |
| `sources-raw/` | Decisions, the check of the archive.org scans | the ground work | none | Read `decisions.md` first |

Not taken, with the reasons: `sources-raw/decisions.md`, points 8 to 15.
