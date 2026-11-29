#!/bin/bash
# Run once at the start of every session: cd diik-videos && bash tools/setup.sh
cd "$(dirname "$0")/.."
mkdir -p audio videos
[ -s audio/music.mp3 ] && echo "music ok (original track, in repo)" || echo "WARNING: audio/music.mp3 missing - render will be voice-only; restore it from git history"
ls /opt/pw-browsers/chromium-*/chrome-linux64/chrome >/dev/null 2>&1 && echo "chrome ok" || echo "WARNING: chrome not found"
[ -d /opt/npm-tools/node_modules/react ] && echo "react ok" || echo "WARNING: /opt/npm-tools react missing"
[ -d /opt/node22/lib/node_modules/playwright ] && echo "playwright ok" || echo "WARNING: playwright missing"
command -v ffmpeg >/dev/null && echo "ffmpeg ok"
fc-list | grep -qi "Inter" && echo "Inter font ok" || echo "WARNING: Inter font missing"
