#!/bin/zsh
# Algeria's Wikidata backbone. The hard-block check by links runs before every building of the checklists.
cd /Volumes/LaCie/algeria-museum-raw; export MUSEUM_RAW=$PWD HARVEST_MANIFEST=wikidata TIES_CACHE=$HOME/.cache/ties-algeria.json; mkdir -p $HOME/.cache
T="python3 /Volumes/LaCie/country-museums/tools/hard_block_ties.py algeria index/wikidata/compact.jsonl.gz"
date -u; python3 -u scripts/wikidata.py algeria && python3 -u scripts/wikidata_compact.py && \
python3 -u scripts/request_items.py also-states - "$(cat sources-raw/also-states.txt)" && python3 -u scripts/wikidata_compact.py && eval $T && python3 -u scripts/must_not_miss.py algeria && \
python3 -u scripts/wikidata_extra.py algeria && python3 -u scripts/wikidata_compact.py && eval $T && python3 -u scripts/must_not_miss.py algeria
echo "exit $?"; date -u; echo chain-done
