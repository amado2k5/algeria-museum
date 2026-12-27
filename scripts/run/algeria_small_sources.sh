#!/bin/zsh
# Algeria's small sources, one after another. Resume: run it again (what is saved is skipped).
cd /Volumes/LaCie/algeria-museum-raw || exit 1; export MUSEUM_RAW=$PWD
HARVEST_MANIFEST=files python3 -u scripts/files.py algeria >> logs/files.log 2>&1
HARVEST_MANIFEST=docs-files python3 -u scripts/files.py algeria-docs >> logs/docs.log 2>&1
HARVEST_MANIFEST=hdx python3 -u scripts/hdx.py algeria >> logs/hdx.log 2>&1
HARVEST_MANIFEST=wikisource python3 -u scripts/wikisource.py algeria >> logs/wikisource.log 2>&1
# one job on Zenodo: the Judaism run ends first
free=0; while [ $free -lt 3 ]; do if pgrep -f "[z]enodo\.py" >/dev/null; then free=0; else free=$((free+1)); fi; sleep 60; done
HARVEST_MANIFEST=zenodo python3 -u scripts/zenodo.py algeria >> logs/zenodo.log 2>&1
echo "small sources done $(date -u)" >> logs/files.log
