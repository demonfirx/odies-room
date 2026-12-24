#!/bin/sh
# gabung.sh : join scenes and sound into the 4K, no-narration 4K and web (1080p, under 100 MB) videos
set -e; cd "$(dirname "$0")/keluaran"; mkdir -p web; FF=$(ls -d /c/Users/user/AppData/Local/Microsoft/WinGet/Packages/yt-dlp.FFmpeg*/*/bin | head -1)/ffmpeg; HW="-hwaccel cuda -hwaccel_output_format cuda"
cat $(ls adegan/*.h264 | sort) > semua.h264
"$FF" -loglevel error -y $HW -framerate 60 -i semua.h264 -i campur.wav -map 0:v -map 1:a -c:v hevc_nvenc -preset p5 -tune hq -rc vbr -cq 22 -maxrate 60M -bufsize 120M -tag:v hvc1 -c:a aac -b:a 256k -shortest -movflags +faststart odies-room-4k.mp4
"$FF" -loglevel error -y -i odies-room-4k.mp4 -i tanpa-narasi.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart odies-room-4k-no-narration.mp4
web() { "$FF" -loglevel error -y $HW -framerate 60 -i semua.h264 -i campur.wav -map 0:v -map 1:a -vf scale_cuda=1920:1080:interp_algo=lanczos:format=yuv420p,hwdownload,format=yuv420p -c:v libx264 -preset medium -b:v 3500k -maxrate 9M -bufsize 18M -profile:v high -g 120 -c:a aac -b:a 160k -shortest "$@"; }
web -pass 1 -f null -; web -pass 2 -movflags +faststart web/odies-room.mp4
"$FF" -loglevel error -y -ss 5 -i odies-room-4k.mp4 -frames:v 1 -vf scale=1920:-1 -q:v 3 web/poster.jpg
"$FF" -loglevel error -y -i ../odies-room.srt web/odies-room.vtt
rm semua.h264; ls -la *.mp4 web
