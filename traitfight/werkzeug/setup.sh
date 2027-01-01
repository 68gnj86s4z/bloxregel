#!/bin/bash
# Richtet alles ein (gratis, laeuft lokal)
set -e
cd "$(dirname "$0")"
[ -d node_modules/@fontsource/lilita-one ] || npm i
pip install --break-system-packages -q sherpa-onnx librosa soundfile numpy scipy playwright 2>&1 | grep -i error || true
M=${TTS:-$HOME/tts}; mkdir -p "$M"; cd "$M"; B=https://github.com/k2-fsa/sherpa-onnx/releases/download
[ -d sherpa-onnx-supertonic-3-tts-int8-2026-05-11 ] || curl -sSfL --retry 3 $B/tts-models/sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2 | tar xj
[ -d sherpa-onnx-whisper-base.en ] || curl -sSfL --retry 3 $B/asr-models/sherpa-onnx-whisper-base.en.tar.bz2 | tar xj
echo bereit
