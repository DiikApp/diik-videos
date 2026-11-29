#!/bin/bash
# Run once at the start of every session: cd diik-videos && bash tools/setup.sh
set -e
cd "$(dirname "$0")/.."
mkdir -p audio videos
if [ ! -s audio/music.mp3 ]; then
  curl -sSL -m 60 -o audio/music.mp3 "https://assets.cardboard.ai/music/uppbeat/floating-in-space-danijel-zambo-main-version-41609-03-12.mp3" || true
  if [ ! -s audio/music.mp3 ] || [ $(stat -c%s audio/music.mp3) -lt 100000 ]; then rm -f audio/music.mp3; echo "WARNING: music download failed - render will be voice-only (note it in STATUS.md)"; fi
fi
ls /opt/pw-browsers/chromium-*/chrome-linux64/chrome >/dev/null 2>&1 && echo "chrome ok" || echo "WARNING: chrome not found"
[ -d /opt/npm-tools/node_modules/react ] && echo "react ok" || echo "WARNING: /opt/npm-tools react missing"
[ -d /opt/node22/lib/node_modules/playwright ] && echo "playwright ok" || echo "WARNING: playwright missing"
command -v ffmpeg >/dev/null && echo "ffmpeg ok"
fc-list | grep -qi "Inter" && echo "Inter font ok" || echo "WARNING: Inter font missing"
[ -s audio/music.mp3 ] && echo "music ok"
