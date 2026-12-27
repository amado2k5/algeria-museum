#!/bin/zsh
# Algeria's archive.org books, after Sudan's waiter and run ($1 = its pid). One download at a time on archive.org.
# Order: Iraq, Syria, Christianity, Indonesia, Pakistan, Yemen, Sudan, Algeria. Resume: run it again (books.py resumes from its manifest).
cd /Volumes/LaCie/algeria-museum-raw || exit 1; export MUSEUM_RAW=$PWD
export BOOKS_COPY_FROM=/Volumes/LaCie/sudan-museum-raw:/Volumes/LaCie/yemen-museum-raw:/Volumes/LaCie/pakistan-museum-raw:/Volumes/LaCie/indonesia-museum-raw:/Volumes/LaCie/syria-museum-raw:/Volumes/LaCie/iraq-museum-raw:/Volumes/LaCie/turkey-museum-raw:/Volumes/LaCie/morocco-museum-raw:/Volumes/LaCie/egypt-museum-raw:/Volumes/LaCie/christianity-museum-raw
while kill -0 $1 2>/dev/null; do sleep 120; done
free=0; while [ $free -lt 3 ]; do if pgrep -f "[s]cripts/books\.py" >/dev/null; then free=0; else free=$((free+1)); fi; sleep 60; done
echo "start $(date -u)"; HARVEST_MANIFEST=books python3 -u scripts/books.py algeria >> logs/books.log 2>&1
HARVEST_MANIFEST=index python3 -u scripts/index_ia_books.py algeria >> logs/index-ia-books.log 2>&1; echo "ended $(date -u)"
