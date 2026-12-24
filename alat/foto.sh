#!/bin/sh
# foto.sh tag pandangan... : dua browser sekaligus, lalu lembar gabungan alat/foto/l1.jpg
cd "$(dirname "$0")/.."; t=$1; shift; n=$#; h=$(( (n+1)/2 )); a=""; rm -f alat/foto/$t-*.jpg
node -e 0; i=0; set -- "$@"; f1=""; f2=""; for v in "$@"; do i=$((i+1)); if [ $i -le $h ]; then f1="$f1 $v"; else f2="$f2 $v"; fi; done
(node alat/foto.mjs $t $f1 2>&1 | grep -v X4 | cut -c1-400) & [ -n "$f2" ] && (node alat/foto.mjs $t $f2 2>&1 | grep GALAT | cut -c1-400) & wait
sh alat/lembar.sh alat/foto/l1.jpg $(for v in "$@"; do echo alat/foto/$t-$(echo "$v" | sed 's/[^A-Za-z0-9_-]/_/g' | cut -c1-40).jpg; done)
