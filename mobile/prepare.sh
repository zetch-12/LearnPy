#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
test -f ../frontend/course/index.html
test -f ../frontend/course/service-worker.js
rm -rf www
mkdir -p www/course
cp -a ../frontend/course/. www/course/
cat > www/index.html <<'HTML'
<!doctype html><html lang="en"><meta charset="utf-8"><title>LearnPy</title><script>location.replace('/course/'+location.hash);</script><a href="/course/">Open LearnPy</a></html>
HTML
