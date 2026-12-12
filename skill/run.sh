#!/bin/sh
# Skill: video-design — Einstieg ist find.py, dieses Skript ist nur die Kurzform.
set -e
HERE=$(dirname "$0")
if [ -z "$1" ]; then
  python3 "$HERE/scripts/find.py" --stats
else
  python3 "$HERE/scripts/find.py" "$@"
fi
