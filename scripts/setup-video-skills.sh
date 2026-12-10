#!/usr/bin/env bash
# Ставит 8 видео-репозиториев с GitHub (версии зафиксированы по коммиту) и единый скилл video-studio.
# Запуск: bash scripts/setup-video-skills.sh [--deps]   (--deps ставит тяжёлое для shorts: whisper, torch, mediapipe)
# Повторный запуск безопасен.
set -eu
log() { echo "[video-skills] $*" >&2; }
S="$HOME/.claude/skills"; T="$HOME/video-tools"; W="$(mktemp -d)"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
mkdir -p "$S" "$T"
trap 'rm -rf "$W"' EXIT

fetch() { # owner/repo sha dir
  git clone -q --filter=blob:none "https://github.com/$1" "$W/$3" && git -C "$W/$3" checkout -q "$2" || { log "fail: $1"; return 1; }
}
copy() { # src dest [exclude...]
  local src=$1 dest=$2; shift 2; local ex=(); for e in "$@"; do ex+=(--exclude="$e"); done
  mkdir -p "$dest"; tar -C "$src" "${ex[@]}" -cf - . | tar -C "$dest" -xf -
}

fetch kajisho5/ffmpeg-skill c6a196e4e23287596123f225500a5a9c78422d31 ffmpeg-skill &&
  copy "$W/ffmpeg-skill" "$S/ffmpeg-skill" .git tests site demos docs benchmarks fuzz brand evals .claude changelog.d assets

fetch AgriciDaniel/claude-shorts a369fad9d84287edbb8fa3ab515f268e770f683b claude-shorts &&
  { copy "$W/claude-shorts" "$S/shorts" .git claude-shorts-header.jpeg node_modules; chmod +x "$S/shorts/scripts/"* 2>/dev/null || true; }

fetch kurbaitaev/ghost-editor 68584c7f4eb73690bb9f5b63c4039149222f16fc ghost-editor &&
  copy "$W/ghost-editor" "$S/ghost-editor" .git tests

fetch iart-ai/motion-skills eaa73411fc299ef205c89ada88f0d74f018378d1 motion-skills &&
  for d in "$W"/motion-skills/skills/*/; do copy "$d" "$S/motion-$(basename "$d")"; done

fetch CloudAI-X/threejs-skills 0e181866f095b5f06d005133876e926515390d95 threejs-skills &&
  for d in "$W"/threejs-skills/skills/*/; do copy "$d" "$S/$(basename "$d")"; done

fetch zhuyansen/awesome-claude-video-skills 4244ef42ebe2a8e0c876eb2f80e19c7728665f12 awesome &&
  copy "$W/awesome" "$T/awesome-claude-video-skills" .git assets

fetch LPengYang/MotionClone 8b3d937f005a90c2950c2ec96332fa5c34190c70 MotionClone &&
  copy "$W/MotionClone" "$T/MotionClone" .git generated_videos reference_videos __assets__ condition_images

fetch heygen-com/hyperframes 0582d14217dd18dde02a66a3194a6649e0997f99 hyperframes &&
  for d in "$W"/hyperframes/skills/*/; do copy "$d" "$S/$(basename "$d")"; done

# единый скилл
copy "$HERE/.claude/skills/video-studio" "$S/video-studio"

if [ "${1:-}" = "--deps" ]; then
  log "ставлю зависимости shorts (долго, много места)"
  (cd "$S/shorts" 2>/dev/null && ls setup.sh >/dev/null 2>&1) || bash "$W/claude-shorts/setup.sh" || log "fail: shorts deps"
  (cd "$S/shorts/remotion" && npm install --silent) || log "fail: remotion npm"
fi
command -v ffmpeg >/dev/null || log "нет ffmpeg: apt install ffmpeg / brew install ffmpeg / winget install ffmpeg"
log "ok. Скилл: /video-studio"
