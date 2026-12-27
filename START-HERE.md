# algeria.islam.museum: start here

This is the ground work for the museum of Algeria: the sources, the lists and the notes a builder needs. The museum itself is built from the work orders in `amado2k5/algeria-museum`.

**Where things live.** The working folder is `/Volumes/LaCie/algeria-museum-raw`. Git holds the scripts, the source lists, the check lists, the manifests and these notes. Books, pictures, data and large indexes stay on the drive. Set `MUSEUM_RAW=/Volumes/LaCie/algeria-museum-raw` before you run a script.

## Read in this order

1. `sources-raw/decisions.md`: what was decided while gathering, the traps, and what may not be shown.
2. `GROUNDWORK.md`: every folder with its source, script, licence and use.
3. `groundwork-summary.json`: the counts on the disk. Run `python3 scripts/groundwork_summary.py` for fresh ones.

## State on 27 December 2026, about 14:10 UTC

**Ready**

- Wikidata: 81,995 items in `index/wikidata/compact.jsonl.gz`.
- Check lists in `index/must-not-miss/`: 65 states and dynasties (27 with rulers, 1,176 ruler rows), 1,493 people, 1,000 places, 799 buildings and sites, 503 events, 93 works. 11 rows were left out by the hard block. Peoples, languages, faith and the arts stand in no list: decision 4 names them. The works need additions by hand: decision 5.
- Places: 20,602 in `index/gazetteer/algeria-places.jsonl`.
- Land: heights and land cover for the whole frame, outlines of the country, its provinces and districts.
- Laws: the constitutions of 1963, 1976, 1989, 1996 and 2020 with their revisions, the main French laws from 1865 to 1961, the Évian declarations.
- Texts: 366 files of Wikisource in French, Arabic and English; 14 records of Zenodo; 30 open articles.
- Museums: nine asked. Pictures from the Met (92) and Cleveland (20); records from the Rijksmuseum (671) and others.
- Roman roads: 1,696 pieces from Itiner-e.

**Not ready**

- The inscriptions of Roman Africa from Heidelberg, the coins of Berlin and the National Gallery of Art in Washington: arriving.
- Books: 100 are on the list. None has arrived.
- Pictures from Wikimedia Commons: 200 sets, at most 11,363 files. None has arrived.
- Text recognition (OCR): not started. It needs the books.
- 159 other articles stay links.
- Missing: the border treaty with Morocco of 1972, papers of the United Nations, old texts in Libyc script as data.

## Jobs

Each job can be started again: it skips what its manifest already holds. The queues of all countries lie on the Mac's own disk, in `~/.cache/ground-work-lanes/`, each with a log.

| Job | Queue | Its place |
|---|---|---|
| Books, then their index | `lane.sh books` | after Indonesia, Pakistan, Yemen and Sudan |
| Commons pictures, then the picture check | `lane2.sh commons-b` | after Pakistan, Yemen and Sudan |
| Inscriptions, coins, Washington | `dz_more.sh` | running |

One download at a time from archive.org, two Commons jobs and two OCR workers at most on the whole Mac.

## When the jobs have ended

1. Look at the pictures: none of the wars, no dead or wounded, no prisoners, no enslaved people, no staged or bare women of the colonial postcards, no human remains (decision 15).
2. Queue the books for OCR.
3. Run `scripts/manifest_index.py algeria`, `scripts/classify_manifest.py` and `scripts/groundwork_summary.py`.
4. If the check lists were built again, repeat the safety reading before anything becomes public.
