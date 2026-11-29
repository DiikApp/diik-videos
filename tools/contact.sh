#!/bin/bash
# usage: tools/contact.sh <name>  -> /tmp/contact_<name>.jpg  (tile of /tmp/preview_<name>_*.jpg, sorted by time)
n=$1
files=$(ls /tmp/preview_${n}_*.jpg | sort -t_ -k3 -n)
args=""; cnt=0
for f in $files; do args="$args -i $f"; cnt=$((cnt+1)); done
ffmpeg -loglevel error -y $args -filter_complex "$(for i in $(seq 0 $((cnt-1))); do printf "[$i:v]scale=360:640[s$i];"; done)$(for i in $(seq 0 $((cnt-1))); do printf "[s$i]"; done)hstack=inputs=$cnt" -frames:v 1 /tmp/contact_${n}.jpg
echo /tmp/contact_${n}.jpg
