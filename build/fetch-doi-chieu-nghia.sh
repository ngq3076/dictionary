#!/usr/bin/env bash
# Tải nguồn chỉ dùng để kiểm nghĩa (doi-chieu-nghia.py), không chép vào kho: bash build/fetch-doi-chieu-nghia.sh nguon3
set -euo pipefail
dest=${1:?"Cách dùng: bash fetch-doi-chieu-nghia.sh <thư mục mới>"}
mkdir -p "$dest"; cd "$dest"
git clone -q --depth 1 https://github.com/open-dict-data/wikidict-en wk
git clone -q --depth 1 --filter=blob:none --no-checkout https://github.com/Vuizur/Wiktionary-Dictionaries vz
git -C vz checkout -q HEAD -- "Vietnamese-English Wiktionary dictionary.tsv"
