#!/bin/sh
# Edit-friendly copies: 30 fps, keyframe every second, phone clips 1600 px tall, laptop/camera clips 1080p.
cd "$(dirname "$0")/.."
FF=node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe
for f in ../clips/*.mp4; do
  name=$(basename "$f" | sed 's/\.mp4\.mp4$/.mp4/')
  out="public/clips/$name"
  [ -f "$out" ] && continue
  case "$name" in 04_*|05_*|06_*) vf="scale=1920:1080" ;; *) vf="scale=-2:1600" ;; esac
  "$FF" -hide_banner -loglevel error -y -i "$f" -vf "$vf" -r 30 -c:v h264_nvenc -preset p4 -rc vbr -cq 23 -b:v 0 -g 30 -pix_fmt yuv420p -c:a aac -b:a 160k -ar 48000 "$out.tmp.mp4" && mv "$out.tmp.mp4" "$out" && echo "done $name"
done
