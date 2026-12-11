#!/usr/bin/env bash
# Arma el video de presentación con Lemo-Opuscar y lo entrega.
# Uso (Git Bash, desde cualquier carpeta):  bash "<carpeta-video>/construir.sh"
# El proyecto Opuscar vive en <carpeta-video>/proyecto/ y trae su propio build.sh (ver $LIB/DIRECTOR.md §11).
set -euo pipefail

SLUG="web-hl"   # la skill lo reemplaza al copiar la plantilla
AQUI="$(cd "$(dirname "$0")" && pwd)"
SKILL="$HOME/.claude/skills/video-proyecto"
LIB="${LIB:-$HOME/lemo-opuscar}"

for d in "/c/Program Files/nodejs" "${LOCALAPPDATA:-}"/Microsoft/WinGet/Packages/Gyan.FFmpeg_*/ffmpeg-*/bin; do
  [ -d "$d" ] && PATH="$PATH:$d"
done
[ -f "$LIB/AGENTS.md" ] || { echo "Falta la librería de Opuscar en $LIB (se instala con el setup.sh de la skill lemo-opuscar)" >&2; exit 1; }
[ -f "$AQUI/proyecto/build.sh" ] || { echo "Falta $AQUI/proyecto/build.sh" >&2; exit 1; }

mkdir -p "$AQUI/salida"
echo "== 1/2 Render con Opuscar"
( cd "$AQUI/proyecto" && LIB="$LIB" bash build.sh )
# build.sh deja <nombre>.mp4 en la carpeta del proyecto: se toma el más reciente.
MP4=$(ls -t "$AQUI/proyecto"/*.mp4 2>/dev/null | head -1)
[ -n "$MP4" ] || { echo "build.sh no dejó ningún MP4 en $AQUI/proyecto" >&2; exit 1; }
cp "$MP4" "$AQUI/salida/sin-logo.mp4"
echo "== 2/2 Entrega"
bash "$SKILL/scripts/entregar.sh" "$AQUI/salida/sin-logo.mp4" "$AQUI" "$SLUG" --insignia-hasta 37.4 "$@"
