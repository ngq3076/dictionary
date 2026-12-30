#!/usr/bin/env bash
# Dựng lại cả kho sau khi sửa tệp trong build/. Cần Node 22 trở lên, git, curl, npm.
# Lần đầu tự tải nguồn vào nguon/ (khoảng nửa phút), các lần sau dùng lại.
set -euo pipefail
cd "$(dirname "$0")"
[ -f nguon/xong ] || { rm -rf nguon; bash build/fetch-sources.sh nguon; touch nguon/xong; }
export NODE_NO_WARNINGS=1
node build/build.mjs --src nguon
node build/build-links.mjs --src nguon
node build/check-data.mjs
node build/build-it.mjs
node build/xuat-kho.mjs
node build/kiem-nguon-goc.mjs
