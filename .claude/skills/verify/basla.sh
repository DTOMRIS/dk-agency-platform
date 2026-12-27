#!/usr/bin/env bash
# DK Agency-ni lokal, nümunə data ilə qaldırır (canlı bazaya, AI-yə, Telegram-a, poçta, Cloudinary-yə toxunmur).
#   bash .claude/skills/verify/basla.sh          # dev server (kodu dəyişəndə özü yenilənir)
#   bash .claude/skills/verify/basla.sh build    # istehsal yığımı + start (PR-dan əvvəl)
#   bash .claude/skills/verify/basla.sh dayan    # yalnız bu skriptin açdığı prosesləri bağlayır
set -euo pipefail
QOVLUQ="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; KOK="$(cd "$QOVLUQ/../../.." && pwd)"
export VERIFY_ASILI="${VERIFY_ASILI:-/tmp/dk-verify}" VERIFY_BAZA_PORT="${VERIFY_BAZA_PORT:-5456}"
PORT="${PORT:-3000}"; REJIM="${1:-dev}"
case "$REJIM" in dev|build|dayan) ;; *) echo "✗ naməlum rejim «$REJIM»: dev | build | dayan"; exit 2 ;; esac
mkdir -p "$VERIFY_ASILI"; cd "$KOK"

dayan() {
  for ad in app baza; do
    f="$VERIFY_ASILI/$ad.pid"; [ -f "$f" ] || continue
    # PID başqa proqrama keçibsə toxunma: yalnız öz əmrimizdirsə bağla (L-042)
    pid="$(cat "$f")"
    if ps -o command= -p "$pid" 2>/dev/null | grep -Eq 'lokal-baza\.mjs|next'; then kill -- "-$pid" 2>/dev/null || true; fi
    rm -f "$f"
  done
  rm -f "$VERIFY_ASILI/port"
}
dayan
[ "$REJIM" = dayan ] && { echo "✓ dayandırıldı"; exit 0; }

# Port tutulubsa DAYAN: orada canlı baza ilə açılmış başqa server ola bilər və sınaq ora yazılar
for p in "$PORT" "$VERIFY_BAZA_PORT"; do
  for _ in 1 2 3 4 5; do (exec 3<>"/dev/tcp/127.0.0.1/$p") 2>/dev/null || break; sleep 1; done
  if (exec 3<>"/dev/tcp/127.0.0.1/$p") 2>/dev/null; then echo "✗ $p portu tutulub (başqa server?). Onu bağla və ya PORT=3100 / VERIFY_BAZA_PORT=5457 ver."; exit 1; fi
done

[ -d node_modules/next ] || { echo "✗ node_modules yoxdur — əvvəl: bash .claude/skills/verify/qur.sh"; exit 1; }
# PGlite repodan KƏNARDA qalır — package.json dəyişmir
[ -d "$VERIFY_ASILI/node_modules/@electric-sql/pglite" ] ||
  (cd "$VERIFY_ASILI" && { [ -f package.json ] || npm init -y >/dev/null; } && npm i --no-audit --no-fund @electric-sql/pglite@0.6 >/dev/null)

# Mühit SIFIRDAN qurulur: terminalda export edilmiş canlı açar tətbiqə keçmir. Next `.env*` fayllarını özü oxuyur, amma mövcud
# dəyişəni (boş olsa da) əvəz etmir — ona görə həmin fayllardakı VƏ kodun oxuduğu bütün adlar aşağıda boş dəyərlə örtülür.
SIFRE=Lokal-Yoxlama-1
MUHIT=(env -i "PATH=$PATH" "HOME=$HOME" "LANG=${LANG:-C.UTF-8}" "PORT=$PORT" "VERIFY_BAZA_PORT=$VERIFY_BAZA_PORT" NEXT_TELEMETRY_DISABLED=1
  DATABASE_URL=postgres://u:p@db.lokal.test/dk JWT_SECRET=lokal-yoxlama-ucun-saxta-acar IP_HASH_SALT=lokal
  "NEXT_PUBLIC_APP_URL=http://localhost:$PORT" "ADMIN_SEED_PASSWORD=$SIFRE" "MEMBER_SEED_PASSWORD=$SIFRE"
  "DK_NEXT_CACHE_DIR=$VERIFY_ASILI/next-cache" "NODE_OPTIONS=--require \"$QOVLUQ/neon-yonlendir.cjs\"")
for v in HTTPS_PROXY https_proxy NODE_EXTRA_CA_CERTS SSL_CERT_FILE; do [ -n "${!v:-}" ] && MUHIT+=("$v=${!v}"); done
while IFS= read -r ad; do
  case "$ad" in DATABASE_URL|JWT_SECRET|IP_HASH_SALT|NEXT_PUBLIC_APP_URL|ADMIN_SEED_PASSWORD|MEMBER_SEED_PASSWORD|DK_NEXT_CACHE_DIR|NODE_ENV|NODE_OPTIONS|NEXT_RUNTIME|PATH|HOME|LANG|PORT) ;; *) MUHIT+=("$ad=") ;; esac
done < <({ cat .env* 2>/dev/null | sed -nE 's/^[[:space:]]*(export[[:space:]]+)?([A-Za-z_][A-Za-z0-9_]*)[[:space:]]*=.*/\2/p'
  grep -rhoE "process\.env(\.|\[['\"])[A-Za-z_][A-Za-z0-9_]*" app lib components i18n *.ts | sed -E "s/.*(\.|['\"])//"; } | sort -u)

gozle() { # ad, əmr, saniyə
  for _ in $(seq 1 "$3"); do sleep 1; kill -0 "$(cat "$VERIFY_ASILI/$1.pid")" 2>/dev/null || break; eval "$2" >/dev/null 2>&1 && return 0; done
  echo "✗ $1 qalxmadı — $VERIFY_ASILI/$1.log:"; tail -n 20 "$VERIFY_ASILI/$1.log" | cut -c1-300; dayan; exit 1
}
# `next dev` AGENTS.md-ə özü blok yazır; əvvəl dəyişməmişdisə sonda geri qaytarılır ki, commit-ə düşməsin
AGENTS_TEMIZ=0; git diff --quiet HEAD -- AGENTS.md 2>/dev/null && AGENTS_TEMIZ=1
set -m   # hər arxa plan işi öz proses qrupunda (setsid macOS-da yoxdur)
export VERIFY_SXEM="$VERIFY_ASILI/sxem.sql"
"${MUHIT[@]}" npx drizzle-kit export --sql >"$VERIFY_SXEM" 2>"$VERIFY_ASILI/sxem.log" || { echo "✗ lib/db/schema.ts oxunmadı:"; tail -n 20 "$VERIFY_ASILI/sxem.log"; exit 1; }
node "$QOVLUQ/lokal-baza.mjs" >"$VERIFY_ASILI/baza.log" 2>&1 & echo $! >"$VERIFY_ASILI/baza.pid"
gozle baza "grep -q 'lokal baza hazırdır' '$VERIFY_ASILI/baza.log'" 60
cat "$VERIFY_ASILI/baza.log"
"${MUHIT[@]}" npx tsx lib/db/seed.ts >"$VERIFY_ASILI/seed.log" 2>&1 || { echo "✗ seed:"; tail -n 20 "$VERIFY_ASILI/seed.log" | cut -c1-300; dayan; exit 1; }

if [ "$REJIM" = build ]; then
  rm -rf "$VERIFY_ASILI/next-cache"
  "${MUHIT[@]}" node --max-old-space-size=4096 node_modules/next/dist/bin/next build >"$VERIFY_ASILI/build.log" 2>&1 || { tail -n 30 "$VERIFY_ASILI/build.log"; dayan; exit 1; }
  ISLET=start
else ISLET=dev; fi
"${MUHIT[@]}" npx next "$ISLET" -p "$PORT" >"$VERIFY_ASILI/app.log" 2>&1 & echo $! >"$VERIFY_ASILI/app.pid"
gozle app "curl -fsS -o /dev/null http://localhost:$PORT/auth/login" 120
echo "$PORT" >"$VERIFY_ASILI/port"   # axin.mjs yalnız bu serverə yazır
[ "$AGENTS_TEMIZ" = 1 ] && git checkout -q HEAD -- AGENTS.md
echo "✓ DK Agency açıqdır: http://localhost:$PORT · loglar: $VERIFY_ASILI/{app,baza}.log"
echo "  admin@dkagency.com.tr · test@test.com (üzv) · şifrə: $SIFRE"
