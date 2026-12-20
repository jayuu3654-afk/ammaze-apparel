#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="/home/jayu/Pictures/zipa-extracted/zipa/ammaze-apparel"
VIDEO_DIR="/home/jayu/Pictures/vidoe"
OUT_BASE="$PROJECT_DIR/public/frames"

mkdir -p "$OUT_BASE/hero" "$OUT_BASE/fabric" "$OUT_BASE/weave"

HERO_VID="$VIDEO_DIR/From Klickpin.com- Steal these clever new year goals tips to make your next project easier and prettier with practical inspiration you can use rig.mp4"
FABRIC_VID="$VIDEO_DIR/From Klickpin.com- Explore Must-save packing list ideas for a polished look people will notice with simple details that elevate the final look-pin.mp4"
WEAVE_VID="$VIDEO_DIR/From Klickpin.com- Explore Simple packing list ideas for your next inspiration board with enough variety to inspire your next creative step-pin-id.mp4"

echo "Extracting hero frames..."
ffmpeg -y -i "$HERO_VID" -vf "fps=15,scale=1280:-2" -c:v libwebp -quality 80 "$OUT_BASE/hero/frame_%03d.webp" -loglevel error

echo "Extracting fabric frames..."
ffmpeg -y -i "$FABRIC_VID" -vf "fps=15,scale=1280:-2" -c:v libwebp -quality 80 "$OUT_BASE/fabric/frame_%03d.webp" -loglevel error

echo "Extracting weave frames..."
ffmpeg -y -i "$WEAVE_VID" -vf "fps=15,scale=1280:-2" -c:v libwebp -quality 80 "$OUT_BASE/weave/frame_%03d.webp" -loglevel error

echo "Done!"
echo "Hero:   $(ls "$OUT_BASE/hero" | wc -l) frames"
echo "Fabric: $(ls "$OUT_BASE/fabric" | wc -l) frames"
echo "Weave:  $(ls "$OUT_BASE/weave" | wc -l) frames"
