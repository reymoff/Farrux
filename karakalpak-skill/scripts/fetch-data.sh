#!/bin/sh
# Скачивает словарные данные из исходного репозитория (один раз).
set -e
DIR="$(cd "$(dirname "$0")/.." && pwd)"
TMP="$(mktemp -d)"
git clone -q https://github.com/git-hub-alibek/qaraqalpaq-tili "$TMP/r"
git -C "$TMP/r" checkout -q 8c0afc4
for f in heads corpus-words words lexicon; do cp "$TMP/r/skills/qaraqalpaq-tili/data/$f.txt" "$DIR/data/"; done
rm -rf "$TMP"
echo OK
