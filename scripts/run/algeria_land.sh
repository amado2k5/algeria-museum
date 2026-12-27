#!/bin/zsh
# Algeria's heights and land cover (frame 9 W to 12.5 E, 18.5 to 37.8 N). Resume: run it again.
cd /Volumes/LaCie/algeria-museum-raw || exit 1; export MUSEUM_RAW=$PWD
( HARVEST_MANIFEST=dem-margin python3 -u ../country-museums/tools/dem_margin.py land/copernicus-dem-glo30 18 38 -9 13 >> logs/dem.log 2>&1 ) &
( HARVEST_MANIFEST=land-big python3 -u scripts/big_files.py algeria-land-big >> logs/land-big.log 2>&1 ) &
wait; echo "land ended $(date -u)" >> logs/land-big.log
