#!/bin/sh
# Web review copies for the screening room (<= ~30 MB each): H.264 2-pass-free capped VBR, AAC 160k, faststart.
# usage: tools/proxies.sh <film dir> ; writes screening/v/<name>.mp4
set -e
OUT=$(dirname "$0")/../screening/v; mkdir -p "$OUT"
for f in "$1"/*.mp4; do
  n=$(basename "$f" .mp4)
  case "$n" in *_qa*) continue;; esac
  case "$n" in *-Clean) case "$n" in *Master-16x9-Clean) ;; *) continue;; esac;; esac
  [ -f "$OUT/$n.mp4" ] && continue
  ffmpeg -loglevel error -y -i "$f" -c:v libx264 -preset slow -crf 23 -maxrate 2600k -bufsize 5200k -threads 2 \
    -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart "$OUT/$n.mp4"
  echo "$n $(du -m "$OUT/$n.mp4" | cut -f1)MB"
done
