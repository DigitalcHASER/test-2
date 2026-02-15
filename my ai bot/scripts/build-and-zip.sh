#!/bin/bash
set -euo pipefail
ROOT_DIR=$(pwd)
ZIP_NAME="ai-coder-starter.zip"

# Create a clean zip from the repo contents (excluding .git, node_modules, etc.)
zip -r "$ZIP_NAME" . -x "*.git/*" "node_modules/*" "*.DS_Store" "infra/docker/*" "scripts/*.sh" "*.pyc" >/dev/null

echo "Created $ZIP_NAME in $ROOT_DIR"
