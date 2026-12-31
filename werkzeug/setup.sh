#!/bin/bash
# Richtet die Umgebung ein (gratis Modelle, laufen lokal)
set -e
cd "$(dirname "$0")"
npm i three@0.160.0
pip install --break-system-packages -q sherpa-onnx soundfile numpy scipy playwright pillow 2>&1 | grep -i error || true
mkdir -p tts && cd tts
B=https://github.com/k2-fsa/sherpa-onnx/releases/download
curl -sSfL --retry 3 $B/tts-models/sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2 | tar xj
curl -sSfL --retry 3 $B/asr-models/sherpa-onnx-whisper-base.tar.bz2 | tar xj
