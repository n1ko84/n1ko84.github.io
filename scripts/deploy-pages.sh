#!/usr/bin/env bash
set -euo pipefail

# Build production site and publish dist/ to the gh-pages branch
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
cd "$ROOT_DIR"

if [ ! -d dist ]; then
  npm run build
fi

TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

cp -r dist/. "$TMP_DIR/"
touch "$TMP_DIR/.nojekyll"

REMOTE_URL="$(git remote get-url origin)"
git -C "$TMP_DIR" init -q -b gh-pages
git -C "$TMP_DIR" add -A
git -C "$TMP_DIR" commit -q -m "Deploy NIKO_OS 2000 to GitHub Pages ($(date -u '+%Y-%m-%d %H:%M UTC'))"
git -C "$TMP_DIR" push -f "$REMOTE_URL" gh-pages:gh-pages
echo "Published dist/ to gh-pages -> https://n1ko84.github.io/"
