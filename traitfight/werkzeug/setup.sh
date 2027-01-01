#!/bin/bash
# Richtet alles ein (gratis, laeuft lokal)
set -e
cd "$(dirname "$0")"
[ -d node_modules/@fontsource/lilita-one ] || npm i
pip install --break-system-packages -q kokoro-onnx soundfile numpy scipy playwright 2>&1 | grep -i error || true
M=${KOKORO:-$HOME/tts}; mkdir -p "$M"
for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s "$M/$f" ] || curl -sSfL --retry 3 -o "$M/$f" https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f; done
which ffmpeg google-chrome chromium 2>/dev/null || true
echo bereit
