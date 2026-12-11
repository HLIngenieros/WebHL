#!/bin/sh
# Rearma «Web HL» desde cero (modo skill de Opuscar). Lo llama ../construir.sh; también corre solo: sh build.sh
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
LIB=${LIB:-$HOME/lemo-opuscar}
export LIB
[ -f "$LIB/core/render/video.mjs" ] || { echo "set LIB to the library folder"; exit 1; }
PY="$LIB/.venv/Scripts/python.exe"; [ -x "$PY" ] || PY="$LIB/.venv/bin/python"
cd "$LIB"
node core/render/events.mjs "$HERE"                                          # DUR + EV → events.json
node core/render/video.mjs "$HERE" --fps 30 --workers 3 --out "$HERE/out/video.mp4"
"$PY" "$HERE/mix.py"                                                         # pista + efectos → out/mix.wav
LEMO_COLOR=bt709 sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/web-hl.mp4" 30 0
