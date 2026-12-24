#!/bin/sh
# lembar.sh output.jpg prefixes... : join scene previews, 4 columns
FF=$(ls -d /c/Users/user/AppData/Local/Microsoft/WinGet/Packages/yt-dlp.FFmpeg*/*/bin | head -1)/ffmpeg; o=$1; shift; cd "$(dirname "$0")/keluaran/lihat"; rm -f _*.jpg; i=0; for a in "$@"; do for f in $a*.jpg; do i=$((i+1)); cp "$f" "_$(printf %03d $i).jpg"; done; done; "$FF" -loglevel error -y -i _%03d.jpg -vf "scale=640:-1,tile=4x$(( (i+3)/4 ))" -frames:v 1 "../$o"; rm -f _*.jpg; echo $i
