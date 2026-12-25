# 🧠 CLAUDE BRAIN — hər session başında avtomatik yüklənir

> Bu fayl `scripts/session-brain.mjs` ilə SessionStart-da kontekstə inject olunur.
> Məqsəd: hər yeni session SIFIRDAN deyil, **bütün kritik bilik ilə** başlasın.
> Qısa və yüksək-siqnal saxla. Tam detal → `docs/LESSONS.md`, `docs/STATE.md`, `docs/DECISIONS.md`.

## 0) NƏ İŞ GÖRÜRÜK
DK Agency — Azərbaycanın AI-dəstəkli HoReCa B2B platforması (consulting + digital tools + AI).
Stack: Next.js 16 (App Router) · next-intl (AZ/RU/EN/TR, default **az**, `localePrefix: 'as-needed'`) ·
Drizzle + Neon Postgres · Tailwind · AI router: **DeepSeek (primary) + Claude (fallback)**.
Deploy: **Hostinger Web Apps, `main`-dən auto-deploy.**

## 1) DƏYİŞMƏZ QAYDALAR (pozma)
- HƏR task = branch + PR + dk-validator. `git push --no-verify` QADAĞAN.
- PROTECTED (icazəsiz toxunma): `lib/member-access.ts`, `lib/listingFieldConfig.ts`,
  `lib/marketing-tools-config.ts`, `middleware.ts`, `Header.tsx`, `Footer.tsx`,
  `app/layout.tsx`, `next.config.ts`, `package.json`, `tailwind.config.ts`. `.env*`-ə yazma (Hostinger panel).
- `any` yox → `unknown`. Production-da `console.log` yox. UI default dili **AZ**.
- i18n yalnız **Pattern A** (`useTranslations`) — inline `copyByLocale`/Record yox (L-004, L-009).
- Kontrast: işıqlı fonda `text-white` QADAĞAN; interaktiv element həmişə `text-slate-700/900` (WCAG AA).
- AQTA SST (dəyişdirmə): «AQTA qeydiyyatı üçün müraciət ASAN/KOBİA vasitəsilə verilir. Dövlət rüsumu yoxdur, müraciət pulsuzdur.»

## 2) ARXİTEKTURA İNVARİANTLARI (səhv etmə)
- **L-038 ROOT-MIRROR**: default-locale (az) prefix-siz route-lar middleware rewrite ilə YOX,
  hər route üçün ROOT-LEVEL mirror ilə işləyir. Yeni `app/[locale]/X` yaradanda HƏMİŞƏ
  `app/X/page.tsx` → `export { default } from '@/app/[locale]/X/page';` mirror-u da yarat.
  Yoxlamanı HƏMİŞƏ prefix-siz URL ilə et (`/sektor/otel`, `/marketinq/menyu-analitik`), təkcə `/en/...` yox.
- `[locale]` səhifədə locale-i `params`-dan yox, lazım gəldikdə `getLocale()` (next-intl/server)-dən al ki, mirror da işləsin.
- **AI insight**: yeni alət üçün YENİ API route açma. `app/actions/toolkit-insight.ts`-də
  `TOOL_PROMPTS` reyestrinə prompt əlavə et + `getToolkitInsight` çağır (L-009 DRY, rate-limit + fallback hazır).
- AI router yalnız 2 provayder: `lib/ai-router.ts` (`deepseek` | `claude`). Yeni provayder = ayrı task.
- Böyük faylları (`messages/*.json` ~830KB, DEVLOG, SYSTEM-AUDIT) TAM oxuma → `grep`/offset+limit (L-033).

## 3) DEPLOY REALLIĞI (ən çox bura ilişirik)
- **merge ≠ canlı.** main-ə merge etmək kifayət deyil — Hostinger deploy + **Node restart** olmalı.
  Build yarımçıq/OOM olarsa köhnə `.next` qalır → 404/503. "Çıxmadı" deyəndə ƏVVƏL deploy/restart yoxla.
- **503 = resurs/OOM**: paylaşılan planda çox sayt + `next build` 4GB RAM çəkir → app öldürülür. Kod yox, infra.
- `next build` bu mühitdə `NEXT_TURBOPACK_EXPERIMENTAL_USE_SYSTEM_TLS_CERTS=1` istəyir (Google Fonts TLS), yoxsa font-da fail — kod problemi deyil.
- Hostinger idle prosesi öldürür → self-ping faydasız, xarici ping lazım (`scripts/keep-alive.sh`) (L-034).
- `@types/*` `dependencies`-də olmalı (Hostinger devDeps install etmir) (L-005).

## 4) TƏKRARLANAN TƏLƏLƏR (tam: docs/LESSONS.md)
- **L-001/L-008**: PR merge ≠ done. Production smoke məcburi. Köhnə PR-sız commit-ləri nümunə götürmə.
- **L-003 SARMAL**: eyni fix 2 dəfə fail-sə DUR, kök səbəbi araşdır (web/GitHub), 3-cünü kor-koranə yazma.
- **L-031/L-032**: "yoxdur/boşluq" demədən əvvəl grep et — çox vaxt onsuz da var. Schema-ya əl vurmadan mövcud export-ları yoxla.
- **L-016**: target fayl təmizdirsə, repo-wide köhnə lint debt task-ı bloklamamalı — ayrı task aç.
- **L-017/L-018/L-028**: i18n audit rəqəmi ≠ avtomatik tərcümə; orphan + missing + nested leaf ayrıca yoxla.

## 5) İŞ AXINI
- Plan əvvəl, kod sonra. Hər PR-da diff oxunur. Atomic commit: `[TASK-XXXX] type(scope): mesaj`.
- DoD (Stop hook 5/8 avtomatik): build 0 error, lint 0 yeni, verify:staged, smoke, route 200/307, API 401 gating, hardcoded 0, qeyd `docs/tasks/TASK-XXXX.md` kartında (CHANGELOG/DEVLOG arxivdir, L-071).
- Builder TASK bitirəndə: `Use the dk-validator subagent` / `npm run dk:validate`.
- Vizual dəyişiklik: əvvəl branch-da qur → Doğan lokalda baxır (`git pull` + `npm run dev`) → sonra merge. Görünməyən dəyişiklik = dəyişiklik deyil.

## 6) HARADA NƏ VAR
- Acı dərslər: `docs/LESSONS.md` · State: `docs/STATE.md` · Qərarlar: `docs/DECISIONS.md` · Handoff: `docs/HANDOFF.md`
- Listing SST: `lib/listingFieldConfig.ts` · Marketing tools: `lib/marketing-tools-config.ts` · Member access: `lib/member-access.ts`
- Skill matrisi: `docs/SKILL-MATRIX.md` · Agent: `.claude/agents/` · Skills: `.claude/skills/`
## 7) RECENT MEMORY - 2026-06-27
- **TASK-0416 route mirror:** `/dashboard/X` root route live-da ishlese de `/tr/dashboard/X` 404 ola biler. Dashboard alt route elave/audit edende hem root, hem locale mirror cutunu yoxla: `app/dashboard/X` + `app/[locale]/dashboard/X`. Smoke gozlenen: root 307 auth, locale 307 auth; 404 yox.
- **TASK-0417 news preview:** Manual xeber editorunda preview URL-ni DB yazisi olmadan acma. `Onizle` evvel `/api/news/admin` POST/PATCH ile draft-i saxlamali, API-nin qaytardigi real `slug` ile `/haberler/{slug}?preview=true` acmalidir. 404 gorsen evvel `news_articles.slug` DB-de varmi yoxla.

## 9) 2026-09-13 SESSİYA İNVARİANTLARI (0439–0445)
- **API auth:** `middleware` `/api/*`-ı TUTMUR — hər route `lib/api/guards.ts` (`requireApiAdmin`/`requireApiMember`) ilə özü qorunur. Kopyalanan yoxlama yazma. Route-a guard qoymazdan əvvəl çağıranları grep et (L-046: food-cost `lookup` açıq alətdir).
- **Miqrasiya:** `npm run db:migrate:status` → `npm run db:migrate` → Node restart. `drizzle-kit push` canlıda QADAĞAN; `db:migrate:bootstrap` yalnız sıfırdan baza. Yeni sütun = `schema.ts` + idempotent `drizzle/00XX_*.sql` (`IF NOT EXISTS`) — journal-a toxunma (L-049). Neon-http: tək ifadə/prepared statement, `sql.transaction([...])` (L-041).
- **Dashboard:** 19 route, sidebar 6 bölmə (`navSections`, `DashboardSidebar.tsx`). Kök rəng `.dashboard-scope{color:var(--dk-ink)}`; `text-slate-400` əsas mətn üçün QADAĞAN (L-048). Kart primitivi `.dk-card`. Saxta səhifə/«Saxla» yaratma — silindi, geri gətirmə.
- **Mobil (390px məcburi):** `scrollWidth == clientWidth`; grid uşağına `min-w-0`, çip sırasına `flex-wrap`, KPI `grid-cols-2 lg:grid-cols-N` (L-045).
- **Test dürüstlüyü:** uğur yolu sınanmayıbsa «hazırdır» demə (L-040). Sandbox-da lokal Postgres 16 var (`postgres` useri, `initdb`) — DB skriptini orada işlət. tsc-dən əvvəl `rm -rf .next/dev .next/types`; baza ilə fərqi worktree+`comm` ilə çıxar (L-043). Playwright: Tailwind rəngi `lab()`, error.tsx mətni həmişə HTML-dədir → görünürlük yoxla (L-044).
- **Proses:** `pgrep -x next-server` (naxışlı `-f` öz shell-ini vurur, exit 144); canlı dev serverin altında `.next`-ə toxunma (L-042). Serveri tool-un arxa plan rejimi ilə qaldır.
- **Sənəd:** `scripts/verify-lessons.mjs` — kodda istinad edilən hər `L-0XX` LESSONS.md-də olmalıdır (dk-validate 5b). Task kartı `docs/tasks/TASK-XXXX.md` məcburidir. Növbəti task ID: **0559** (0558 = sayt mesaj formu — WhatsApp-dan əvvəl, Telegram + mail + panel; 0455 = bloq tərcüməsi, 0456 = bloq siyahıları + mobil cədvəl daşması; 0457 = saxta admin sessiyası + dashboard lead səhifələri — təhlükəsizlik; 0458 = dashboard yalnız admin, Marketinq Ocağı → b2b-panel; 0459 = Marketinq Ocağı kartları + toolkit import dövrəsi; 0460 = bloq şəkli birbaşa Cloudinary + CSP blob-suz sıxışdırma; 0461 = CSP img-src/media-src blob:; 0462 = hydration — Chrome ICU az yoxdur, lib/i18n/format.ts; 0463 = Hostinger build — Turbopack loader workerThreads + cpus 2).
- **Sahib qərarları:** brend qırmızısı `#E94560` qalır · saxta dashboard səhifələri silinib (geri yox) · `/news` placeholder hələlik qalır.
- **Açıq borc:** TD-004 (iki auth sistemi; layout rol yoxlamır — kor fix ETMƏ), TD-005 hero saxta Saxla, TD-006 ilanlar mock fallback, TD-007 [locale] dashboard layout, TD-008 dk-card/page-header rollout, TD-009 push qadağası gate-siz.

