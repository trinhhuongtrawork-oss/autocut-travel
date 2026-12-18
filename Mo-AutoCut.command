#!/bin/bash
cd "$(dirname "$0")"
if ! command -v node >/dev/null 2>&1; then
  echo "Cần cài Node.js (https://nodejs.org) để chạy app trên máy tính."; read -r; exit 1
fi
node server.mjs
