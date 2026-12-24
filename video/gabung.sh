#!/bin/sh
# gabung.sh : join scenes and sound into the 4K, 1080p and no-narration videos
set -e; cd "$(dirname "$0")/keluaran"; FF=$(ls -d /c/Users/user/AppData/Local/Microsoft/WinGet/Packages/yt-dlp.FFmpeg*/*/bin | head -1)/ffmpeg
cat $(ls adegan/*.h264 | sort) > semua.h264
"$FF" -loglevel error -y -framerate 60 -i semua.h264 -i campur.wav -i tanpa-narasi.wav -map 0:v -map 1:a -c:v hevc_nvenc -preset p6 -tune hq -rc vbr -cq 22 -maxrate 60M -bufsize 120M -pix_fmt yuv420p -tag:v hvc1 -c:a aac -b:a 256k -shortest -movflags +faststart odies-room-4k.mp4 \
  -map 0:v -map 1:a -vf scale=1920:1080:flags=lanczos -c:v h264_nvenc -preset p7 -tune hq -rc vbr -cq 25 -maxrate 12M -bufsize 24M -profile:v high -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart odies-room-1080.mp4
"$FF" -loglevel error -y -i odies-room-4k.mp4 -i tanpa-narasi.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart odies-room-4k-tanpa-narasi.mp4
rm semua.h264; ls -la *.mp4
