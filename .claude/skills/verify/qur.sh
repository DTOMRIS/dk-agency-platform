#!/usr/bin/env bash
# Asılılıqları qurur. Adi halda `npm ci`; cdn.sheetjs.com bağlı olan mühitdə (bulud sandbox-u) package.json-a TOXUNMADAN
# eyni kilidli versiyaları repodan kənarda qurub köçürür, `xlsx` yerinə npm-dəki 0.18.5-i qoyur (yalnız lokal yoxlama üçün).
set -euo pipefail
KOK="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../.." && pwd)"; cd "$KOK"
[ -d node_modules/next ] && { echo "✓ node_modules var"; exit 0; }
curl -fsSI -m 15 -o /dev/null https://cdn.sheetjs.com/xlsx-0.20.3/xlsx-0.20.3.tgz 2>/dev/null && exec npm ci --no-audit --no-fund
echo "• cdn.sheetjs.com açılmır — xlsx 0.18.5 ilə qurulur (yalnız bu mühitdə)"
TMP="$(mktemp -d "$KOK/../.dk-asili-XXXXXX")"; trap 'rm -rf "$TMP"' EXIT
node -e '
  const fs = require("fs"), [tmp] = process.argv.slice(1)
  const p = JSON.parse(fs.readFileSync("package.json")), l = JSON.parse(fs.readFileSync("package-lock.json"))
  delete p.dependencies.xlsx; delete l.packages[""].dependencies.xlsx; delete l.packages["node_modules/xlsx"]
  fs.writeFileSync(tmp + "/package.json", JSON.stringify(p)); fs.writeFileSync(tmp + "/package-lock.json", JSON.stringify(l))' "$TMP"
(cd "$TMP" && npm ci --no-audit --no-fund && mkdir x && cd x && npm pack xlsx@0.18.5 --silent >/dev/null && tar xzf xlsx-*.tgz && mv package ../node_modules/xlsx)
rm -rf node_modules; mv "$TMP/node_modules" node_modules
echo "✓ quruldu"
