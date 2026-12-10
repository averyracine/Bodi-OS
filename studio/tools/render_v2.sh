#!/usr/bin/env bash
# V2 deliverables: captioned + clean 1080p H.264/AAC masters in both aspects, SRTs, stems, QA.
# Prereqs: remotion/scripts/v2plates.mjs (room plates, road clip) and audio/v2.py (mix + stems).
# usage: tools/render_v2.sh [NAM2|ACC2 ...]
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=${V2_OUT:-renders/v3}; mkdir -p "$OUT/stems"
FILMS=${*:-NAM2 ACC2}
node --experimental-strip-types --no-warnings remotion/scripts/v2timeline.mjs timeline/v2 > "$OUT/timing.txt"
for F in $FILMS; do
  for A in 16x9 9x16; do
    for V in "" "-Clean"; do
      ID="$F-Master-$A$V"
      [ -s "$OUT/$ID.mp4" ] && { echo "skip $ID"; continue; }
      echo "render $ID"
      (cd remotion && npx remotion render "$ID" "../$OUT/$ID.tmp.mp4" --codec=h264 --crf=17 --pixel-format=yuv420p \
        --audio-codec=aac --audio-bitrate=192k --concurrency=4 --log=error)
      mv "$OUT/$ID.tmp.mp4" "$OUT/$ID.mp4"
    done
  done
  python3 tools/v2_srt.py "$F" "$OUT/$F-Master.srt"
  mkdir -p "$OUT/stems/$F"; cp audio/out/v2/$F/*.wav audio/out/v2/$F/report.json "$OUT/stems/$F/"
done
