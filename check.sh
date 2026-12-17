#!/usr/bin/env bash
# Pre-launch check. Run from the site folder:  bash check.sh
# Fails if any [[PLACEHOLDER]] is left, or any image the page uses is missing.
cd "$(dirname "$0")" || exit 1
fail=0

echo "== Placeholders still to fill in =="
if grep -rn --include=*.html --include=*.js --include=*.xml --include=*.txt '\[\[' . | grep -v 'check.sh'; then
  fail=1
else
  echo "none"
fi

echo
echo "== Details Tommy still has to confirm (TODO-CONFIRM comments) =="
if grep -rn --include=*.html "TODO-CONFIRM" . ; then fail=1; else echo "none"; fi

echo
echo "== Images the pages use =="
for f in $(grep -oh 'assets/images/[A-Za-z0-9._/-]*' index.html privacy.html work/index.html work/*/index.html areas/index.html areas/*/index.html | sort -u); do
  if [ -f "$f" ]; then echo "ok       $f"; else echo "MISSING  $f"; fail=1; fi
done

echo
if [ $fail -eq 0 ]; then echo "READY TO LAUNCH"; else echo "NOT READY: fix the items above"; fi
exit $fail
