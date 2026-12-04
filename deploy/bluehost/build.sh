#!/usr/bin/env bash
# Builds a fully static copy of the site for Bluehost at avgcstudios.com/faithservices/
# Output: dist-bluehost/faithservices/  (upload its CONTENTS into public_html/faithservices/)
#         dist-bluehost/faithservices.zip (same thing, zipped — upload + "Extract" in cPanel)
set -euo pipefail
cd "$(dirname "$0")/../.."

rm -rf dist dist-bluehost
DEPLOY_TARGET=bluehost VITE_SITE_ORIGIN="https://avgcstudios.com" npx vite build

mkdir -p dist-bluehost/faithservices
cp -R dist/client/. dist-bluehost/faithservices/
cp deploy/bluehost/.htaccess dist-bluehost/faithservices/.htaccess

(cd dist-bluehost/faithservices && zip -qr ../faithservices.zip . )
echo
echo "Done. Upload the contents of dist-bluehost/faithservices/ to public_html/faithservices/"
echo "      (or upload dist-bluehost/faithservices.zip there and Extract it in cPanel File Manager)."
