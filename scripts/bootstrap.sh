#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"
mkdir -p .tools

HUGO_VERSION="0.171.0"
SASS_VERSION="1.108.2"

if [[ ! -x .tools/hugo ]]; then
  os="$(uname -s)"
  arch="$(uname -m)"
  tmp="$(mktemp -d)"
  if [[ "$os" == "Darwin" ]]; then
    echo "Downloading Hugo ${HUGO_VERSION} (macOS universal)..."
    curl -L --fail --retry 2 -o "$tmp/hugo.pkg" \
      "https://github.com/gohugoio/hugo/releases/download/v${HUGO_VERSION}/hugo_${HUGO_VERSION}_darwin-universal.pkg"
    pkgutil --expand-full "$tmp/hugo.pkg" "$tmp/hugo-pkg"
    cp "$tmp/hugo-pkg/Payload/hugo" .tools/hugo
  elif [[ "$os" == "Linux" ]]; then
    case "$arch" in
      x86_64|amd64) asset="hugo_extended_${HUGO_VERSION}_linux-amd64.tar.gz" ;;
      aarch64|arm64) asset="hugo_extended_${HUGO_VERSION}_linux-arm64.tar.gz" ;;
      *) echo "Unsupported Linux arch: $arch"; exit 1 ;;
    esac
    echo "Downloading Hugo ${HUGO_VERSION} (${asset})..."
    curl -L --fail --retry 2 -o "$tmp/hugo.tar.gz" \
      "https://github.com/gohugoio/hugo/releases/download/v${HUGO_VERSION}/${asset}"
    tar -xzf "$tmp/hugo.tar.gz" -C "$tmp"
    cp "$tmp/hugo" .tools/hugo
  else
    echo "Unsupported OS: $os"; exit 1
  fi
  chmod +x .tools/hugo
  echo "Hugo installed: $(.tools/hugo version)"
fi

if [[ ! -x .tools/dart-sass/sass ]]; then
  os="$(uname -s)"
  arch="$(uname -m)"
  tmp="$(mktemp -d)"
  case "$os/$arch" in
    Darwin/arm64) asset="dart-sass-${SASS_VERSION}-macos-arm64.tar.gz" ;;
    Darwin/x86_64) asset="dart-sass-${SASS_VERSION}-macos-x64.tar.gz" ;;
    Linux/x86_64|Linux/amd64) asset="dart-sass-${SASS_VERSION}-linux-x64.tar.gz" ;;
    Linux/aarch64|Linux/arm64) asset="dart-sass-${SASS_VERSION}-linux-arm64.tar.gz" ;;
    *) echo "Unsupported platform for Dart Sass: $os/$arch"; exit 1 ;;
  esac
  echo "Downloading Dart Sass ${SASS_VERSION} (${asset})..."
  curl -L --fail --retry 2 -o "$tmp/sass.tar.gz" \
    "https://github.com/sass/dart-sass/releases/download/${SASS_VERSION}/${asset}"
  tar -xzf "$tmp/sass.tar.gz" -C .tools
  echo "Dart Sass installed: $(.tools/dart-sass/sass --version)"
fi

if [[ -f package.json ]]; then
  npm install
fi
echo "Bootstrap complete. Run: npm run dev"
