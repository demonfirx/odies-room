#!/bin/sh
# lembar.sh keluaran.jpg gambar...  : gabungkan tangkapan layar, 2 kolom
FF=$(ls -d /c/Users/user/AppData/Local/Microsoft/WinGet/Packages/yt-dlp.FFmpeg*/*/bin | head -1)/ffmpeg; o=$1; shift; n=$#; i=0; in=""; f=""; l=""; for x in "$@"; do in="$in -i $x"; f="$f[$i]scale=900:506[v$i];"; l="$l$([ $i -gt 0 ] && echo '|')$(( (i%2)*900 ))_$(( (i/2)*506 ))"; i=$((i+1)); done; j=0; while [ $j -lt $n ]; do f="$f[v$j]"; j=$((j+1)); done
"$FF" -loglevel error -y $in -filter_complex "${f}xstack=inputs=$n:layout=$l:fill=black" $o
