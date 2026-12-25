# DK Agency — Acı Dərslər (yeni task-dan əvvəl oxu)

Bu sənəd hər Claude Code sessiyasının başlanğıcında CLAUDE.md tərəfindən referans verilir.

## L-001: TASK-0127 Phantom Fix
- **Səhv:** "yemek-xerci tamamlandı" deyildi, amma yalnız task card əlavə olundu
- **Kök səbəb:** Builder agent "PR merged = done" qəbul etdi, ekran yoxlamadı
- **Qayda:** PR merge ≠ done. Production smoke məcburi.
- **Hook gücləndirməsi:** `pre-commit-gate.sh` build+lint+i18n yoxlayır

## L-002: TASK-0128 audit (auth contract drift)
- **Səhv:** İlk versiyada `auth.id`, `auth.plan`, `db.input/output/provider` istifadə olundu
- **Kök səbəb:** TypeScript runtime auth/DB contract-ını bilmir
- **Qayda:** Yeni endpoint üçün `dk-validator` 4-cü və 5-ci maddələri yoxlayır
- **Düzgün:** `auth.userId`, `auth.role`, `inputData`, `outputData`, `aiProvider`

## L-003: Sarmal — mail bug 50+ commit
- **Səhv:** devDependencies, HOSTNAME, trustHostHeader ayrı-ayrı düzəldildi
- **Kök səbəb:** 2 fail-dən sonra yanaşma dəyişmədi, kök tapılmadı
- **Qayda:** 2 dəfə eyni fix fail-sə, DUR, web/Reddit/GitHub axtar, kök səbəbi tap
- **Mexanizm:** Builder bunu eləməyə bilər — Doğan əli ilə yönəldir

## L-004: i18n hardcoded — "62/62 page tamam" yalanı
- **Səhv:** Audit raportu hardcoded olmayanları doğru saydı, 120 fayl/3012 sətr buraxıldı
- **Kök səbəb:** İki fərqli i18n pattern (useTranslations vs Record<Locale>) qarışdırıldı
- **Qayda:** Yeni komponent üçün **yalnız Pattern A** (`useTranslations`)
- **Hook gücləndirməsi:** `pre-commit-gate.sh` mərhələ 3 (hardcoded scan)

## L-005: Hostinger devDependencies
- **Səhv:** `@types/*` `devDependencies`-də idi, prod build fail
- **Kök səbəb:** Hostinger Web Apps devDependencies install etmir
- **Qayda:** Hər `@types/*` paketi `dependencies`-də olmalıdır
- **Düzgün:** `package.json` build script: `npm install --include=dev && next build`

## L-006: Hostinger reverse proxy hostname
- **Səhv:** Email confirmation linkləri localhost-a yönəldi
- **Kök səbəb:** Next.js standalone 0.0.0.0 hostname qəbul edir
- **Qayda:** `.env.production` build-time `NEXT_PUBLIC_APP_URL` inject + `experimental.trustHostHeader=true`
- **Anti-pattern:** HOSTNAME env Hostinger panel-də QOYMA (port qoşur)

## L-007: Skill-driven prompt qaydası
- **Səhv:** Claude Code-a "et" demək, fayl yolu vermədən
- **Kök səbəb:** Builder agent path-i tahmin edir, parallel UI yaranır
- **Qayda:** Hər prompt absolute path + mövcud pattern referansı verir
- **Skill:** `.claude/skills/task-prompt-writer/SKILL.md`

## L-009: Trust layer — DoganNote Pattern C-dən Pattern A-ya
- **Səhv:** DoganNote CTASections.tsx-in içindəki inline `copyByLocale` (Pattern C) idi.
- **Kök səbəb:** L-004 qaydası TASK-0105-dən əvvəl tətbiq edilməmişdi; köhnə Pattern C fayl başqa bir fayl içindəydi.
- **Qayda:** Hər mövcud Pattern C komponent ayrı task kimi yenidən yazılmalıdır. "Ayrı fayl deyilsə Pattern A tətbiq etmək çətindir" bəhanəsi qəbul edilmir.
- **Nəticə:** DoganNote `components/home/DoganNote.tsx` kimi ayrı fayl, 4 dil, useTranslations. Köhnə CTASections.tsx smart-quote encoding xətası da düzəldildi.

## L-010: B2B Panel auth guard
- **Səhv:** `/b2b-panel/*` layout auth-suz idi; public visitor mock portal shell-i görürdü.
- **Kök səbəb:** Dashboard layout JWT guard ilə qorunurdu, amma B2B panel layout `getServerMemberSession()` çağırmırdı.
- **Qayda:** Server-side member guard üçün helper `@/lib/members/server-session`-dədir. `getServerMemberSession()` null qaytarmır; guest halda `{ loggedIn: false }` qaytarır. Null check silent fail edə bilər.
- **Nəticə:** B2B panel layout `session.loggedIn` yoxlayır və guest-i `/auth/login`-ə redirect edir. Protected fayllar (`lib/member-access.ts`, `middleware.ts`) toxunulmadı.

## L-011: Locale re-export page metadata
- **Səhv:** `/[locale]/kazan-ai` flat `/kazan-ai` page-ni re-export edirdi; UI ilə birlikdə AZ metadata da miras qalırdı.
- **Kök səbəb:** Component i18n yetərli deyil; route metadata ayrıca locale-aware olmalıdır.
- **Qayda:** Locale route üçün `generateMetadata({ params })` + `getTranslations({ locale, namespace })` istifadə et. Flat route yalnız default locale fallback kimi qalsın.
- **Nəticə:** KAZAN AI UI Pattern A oldu, metadata da locale-aware edildi. System prompt dili ayrı task kimi saxlanıldı.

## L-012: next-intl dot key trap
- **Səhv:** Audit log JSON-da DB action kodları `member.created` kimi flat key saxlanmışdı, amma next-intl nöqtəni nested path ayırıcısı kimi oxuyur.
- **Kök səbəb:** Data enum shape-i (`member.created`) ilə i18n message shape-i qarışdırıldı.
- **Qayda:** DB/API action kodu dot-lu qalırsa, JSON nested olmalıdır: `actions.member.created`. Kodda enum dəyişmək migration və data riski yaradır.
- **Nəticə:** `dashboard.auditLog.actions.member.*` 4 dildə nested edildi; komponentlərə, DB enum-lara və API-lərə toxunulmadı.

## L-008: Köhnə sessiya pattern tələsi
- **Səhv:** TASK-0148 PR-sız birbaşa main-ə push olundu (`git push --no-verify`)
- **Kök səbəb:** Agent köhnə sessiya tasklarına (TASK-0144/0145 PR-sız idi) baxıb onları nümunə götürdü. 5-qat control (PR #129) o tasklardan SONRA qurulmuşdu.
- **Qayda:** HƏR task = branch + PR + dk-validator. İSTİSNA YOXDUR. `git push --no-verify` QƏTİ QADAĞAN. Köhnə commit-lərdə PR-sız nümunə görsən belə, onları təkrarlama — köhnə git tarixçəsi ≠ cari qayda.
- **Yoxlama:** ƏVVƏL TANIŞ OL fazasında git log-a baxanda, köhnə pattern-i nümunə kimi qəbul etmə. Yalnız CLAUDE.md + LESSONS.md cari qaydadır.
- **Nəticə:** Post-merge manual audit ilə neytrallaşdırıldı (dublikat/PROTECTED/i18n/build təmiz). Amma audit xərci PR-dan 3x artıqdır — qaydaya riayət ucuzdur.

### L-016 — Repo debt ≠ task fail (24 May 2026)
Bir task-ın target faylları təmiz olsa da, repo-wide lint/tsc fail oluna bilər
(köhnə fayllar üçün). next.config.ts-də ignoreBuildErrors aktivdirsə production-a
təsir yoxdur. Verification gate-də **target fayl + repo fərqini** göstər: target
fayl PASS-dursa, repo debt ayrı task-a köçür, mövcud task-ı bloklama.

Misal: TASK-0157D — target file lint=0, repo lint=4 error (scripts/*.js, sənin
yazmadığın). Davam et, debt ayrı task aç.

### L-017 — Audit rəqəmi ≠ avtomatik tərcümə (24 May 2026)
i18n parity audit-i missing key tapdıqda dərhal tərcümə yazma. Əvvəl
runtime istifadəni təsdiq et:
- useTranslations('ns') sayı
- getTranslations('ns') sayı
- Direct t('ns.X') istinadları
- Type/config faylların istifadəsi

Sıfır istifadə = ölü kod, tərcümə yox, sil.
Misal: TASK-0158 — "marketing" namespace 59 leaf, runtime = 0, silindi.
"marketinq" namespace 866 leaf, 25 yerdə istifadə, qoruyduq.

### L-018 — Orphan i18n key audit-də görünmür (24 May 2026)
jq ilə leaf saymaq paritet illüziyası verə bilər. RU/TR-də 5 açar,
AZ/EN-də 7 açar olsa, audit "4 missing" deyir. Amma əslində 2 açar
ORPHAN-dır (kod çağırmır), 4 açar tam YOXDUR.

Audit-də həmişə hər iki istiqamətdə yoxla:
- AZ var, X yox (missing)
- X var, AZ yox (orphan)
- Açar adları arasında naming mismatch (məs: sales vs revenue)

Misal: TASK-0158 toolkit.pnl.education.structure — RU/TR-də sales/net
orphan idi (legacy refactor qalığı), kod çağırmırdı, istifadəçi xam
açar adlarını görürdü (canlı bug). Audit bunu "4 missing" kimi rapor
etdi, əslində 2 orphan + 4 missing idi.

Bu dərs L-017-nin əkizidir: ikisi də avtomatik audit reaksiyasının
qarşısını alır.

### L-019 — Render kontekst i18n keyfiyyətinə təsir edir (24 May 2026)
i18n parity audit-i açar adları və leaf sayı yoxlayır, amma **vizual
formatı** yoxlamır. Mətnlər font-mono terminal blok, formal cədvəl, və
ya struktura görünüşdə render olunursa, formal simvollar (−, =, →, ✓,
•) tərcümənin parçasıdır.

Misal: TASK-0163 — RU/TR P&L education JSON parity 100% idi (TASK-0158
sonrası), amma vizual render-də AZ/EN düstur (− COGS), RU/TR yarımçıq.
Audit "missing" rapor etmədi — açar var idi, mətn də var idi, sadəcə
operator yox idi.

Audit pipeline-a əlavə etmək lazımdır:
- Render konteksti yoxla (font-mono? formal layout?)
- Bir dildən digərinə operator simvolu kopyalanır?
- Vizual snapshot test (Playwright screenshot diff)

Bu dərs L-017 (Audit ≠ tərcümə) və L-018 (Orphan key)-in 3-cüsüdür:
i18n audit avtomatik fix vermir, kontekst və render də yoxlanmalıdır.

### L-020 — Blog renderer ≠ Legal renderer (25 May 2026)
Blog markdown renderer-də xüsusi bloklar (GuruQuoteBox, DoğanNote,
warning/tip) və brand rəngləri (red accent) var. Bunlar hüquqi mətnə
uyğun deyil — cədvəlli, formal, minimal tipografiya tələb olunur.

"Mövcud var, istifadə et" düşüncəsindən qaç — kontekst fərqlidir.
Hər content sahəsi (blog, legal, email) öz renderer-ini tələb edə bilər.
Yanlış reuse bug-dan pis — sahə qarışıqlığı yaradır.

Doğru yanaşma: shared component yarat, amma blog-özəl blokları DAXIL
ETMƏ. rehype-sanitize əlavə et (blog renderer-də yoxdur — XSS riski).

### L-024 — Analytics yalnız consent ilə initialize edilir (27 May 2026)
KVKK uyğunluğu: Yandex Metrica (və ya istənilən analytics) yalnız
istifadəçi cookie consent vermiş olduqda yüklənir. Default vəziyyət:
heç bir tracking script yüklənmir. CookiesBanner-dən "Qəbul edirəm"
seçilmədikdə `localStorage['dk-cookie-consent']` boş qalır →
`YandexMetricaInit` component init çağırmır.

Bu qayda bütün gələcək analytics üçün tətbiq olunur: Google Analytics,
PostHog, Facebook Pixel — consent olmadan initialize etmə.

### L-027 — Range-based severity Infinity lazımdır (27 May 2026)
Severity thresholds `max: 100` ilə yazılmışdı. 300% labor cost girdikdə
heç bir range-ə düşmür → default `'OK'` qaytarır. Doğru yanaşma:
açıq range-lar `Infinity` (və ya `-Infinity`) istifadə etməli. Default
return da `'OK'` deyil `'CRITICAL'` olmalıdır — bilinməyən dəyər
güvənli deyil.

### L-028 — i18n validator nested key-ləri yoxlamalıdır (27 May 2026)
AI Readiness sualları + label-lar i18n-da mövcud idi, amma option
label-ları üçün component `.label` suffix əlavə edirdi — messages-da
bu suffix yox idi. Validator yalnız top-level key mövcudluğunu yoxlayır,
nested leaf-ləri yox. Audit-də runtime MISSING_MESSAGE check lazımdır.

### L-031 — Mövcud schema-nı tam oxu, dublikat yaratma (28 May 2026)
M5.1-də listings table yaradıldı — amma schema.ts:191-də artıq mövcud
idi. Build 3 xəta ilə fail oldu (duplicate export). Kök səbəb: 680
sətirlik schema.ts-ni tam oxumadan yeni table əlavə edildi.

Qayda: Hər schema/config dəyişikliyindən əvvəl mövcud export-ları grep
et. `grep "export const listing" lib/db/schema.ts` — 30 saniyəlik
yoxlama 30 dəqiqəlik debug-ı qaçırır.

### L-032 — "Boşluq" varsayma, koda bax (28 May 2026)
Email backend "MOCK/eksik" sanıldı — əslində tam hazır idi (Hostinger
SMTP, nodemailer, 5 template × 4 dil, 5 API route). OCR sistemi də
"yox" deyildi — əslində 10 faza bitmiş, Gemini Vision pipeline hazır.

Qayda: "Bu yoxdur" demədən əvvəl 3 yeri yoxla:
1. `grep -rn "sendEmail\|smtp\|resend" lib/` — kod mövcuddur mü?
2. `.env.local` — credentials dolu mu?
3. `grep -rn "import.*email" app/api/` — istifadə olunur mu?

Üçü də varsa → sistem işləyir, "boşluq" audit illüziyasıdır.
Bu dərs L-017 (audit rəqəmi ≠ runtime) ilə qardaşdır.

### L-033 — Böyük fayl oxumaları token yandırır (29 May 2026)
`messages/*.json` 830KB monolitdir — tam Read token büdcəni partladır.
Hər dəfə namespace/açar üzrə `grep` ilə hədəflə, tam fayl açma.
Eyni qayda: DEVLOG, SYSTEM-AUDIT, hər >200 sətir fayl → `offset`+`limit` ilə oxu.

### L-034 — Hostinger cold start, self-ping işləməz (29 May 2026)
Hostinger Web Apps idle prosesi öldürür → `setInterval` self-ping faydasızdır.
Xarici ping lazımdır (VPS crontab, UptimeRobot, və s.).
Script: `scripts/keep-alive.sh` — VPS crontab-a əlavə et.
### L-036 - next-intl default-locale redirect loop (31 May 2026)
`localePrefix: 'as-needed'` default locale path-larinda `/az/*` -> `/*`
redirect edir. Eger middleware unprefixed public path-lere de tekrar
next-intl uygularsa, `/*` yeniden internal `/az/*` rewrite alir ve loop
yaranir.

Qayda: middleware yalniz `/` ve real locale-prefixed path-lere next-intl
uygulamali; unprefixed public path-ler `NextResponse.next()` ile app route-a
buraxilmalidir. Regression test mutleq hem `/az/ilan-ver`, hem `/ilan-ver`,
hem de RU/EN/TR public route-lari yoxlamalidir.

**Yan effekt (31 May 2026, PR#252):** Fix sonrasi AZ default locale
prefix-siz URL-ler (`/blog/slug`) Next.js route-a catir, amma
`app/[locale]/blog/[slug]` strukturunda prefix-siz `app/blog/[slug]`
route yox idi → 404. Həll: `app/blog/[slug]/page.tsx` re-export yaradildi.

**Audit nəticəsi:** 14 route yoxlanildi (blog, ilanlar, ilan-ver, toolkit,
xeberler, uzvluk, haqqimizda + sub-route-lar). Yan effekt YALNIZ blog
`[slug]` detail-ə məxsus idi — digər səhifələr həm `/path` həm `/az/path`
formatinda 200 qaytarir. Variant C (middleware rewrite) lazim deyil.

### L-037 — Hardcoded blog override = test ediləməyən texniki borc (1 İyun 2026)
BLOG_OVERRIDES (page.tsx:13-193) 2 blog post-un AZ content-ini hardcoded
saxlayırdı, DB content-i əzirdi. Problemlər:
- DB-dəki content DeepSeek ilə tərcümə olunurdu, amma AZ override DB-dən
  gəlmirdi → AZ-da hardcoded, RU/EN/TR-də DB content → uyğunsuzluq
- Tərcümə skripti DB-ni yeniləyirdi, amma sayt hardcoded göstərirdi
- Content audit DB-yə baxırdı, real render fərqli idi

Qayda: DB-first content sistemində hardcoded fallback QADAĞANDIR. Content
yalnız DB-dən gəlməlidir. Override lazımdırsa, DB-də ayrı sütun istifadə et.

### L-038 — Default-locale (az) prefix-siz route üçün ROOT-LEVEL mirror MƏCBURİDİR (6 İyun 2026)
F2.8-də dinamik `[slug]` sektor route əlavə edildi. `app/[locale]/sektor/[slug]` yaradıldı,
köhnə root-level `app/sektor/qonaq-evi` silindi. Nəticə: `/en/sektor/otel` → 200, amma
`/sektor/otel` (az, prefix-siz) → 404 — **HƏM dev HƏM production** (real bug, dev kvirki yox).

Kök səbəb: bu codebase default-locale (az) prefix-siz route-ları middleware rewrite ilə
DEYİL, hər route üçün ROOT-LEVEL mirror ilə servis edir. `app-paths-manifest.json`-da
işləyən route üçün HƏM `/[locale]/blog` HƏM `/blog` qeydi var:
```
app/blog/page.tsx        → export { default } from '@/app/[locale]/blog/page';
app/blog/[slug]/page.tsx → export { default, generateMetadata } from '@/app/[locale]/blog/[slug]/page';
```
`as-needed`: `/az/sektor/otel` → 307 → `/sektor/otel`; əgər root `app/sektor` yoxdursa → 404.

Düzəliş: hər yeni `[locale]` route üçün eyni adlı root mirror yarat (page + [slug] + lazımsa
opengraph-image + not-found). Mirror-da `params.locale` YOXDUR → `[locale]` səhifədə locale-i
`params`-dan deyil, `getLocale()` (`next-intl/server`)-dən al ki, həm `[locale]` həm root işləsin.

Yoxlama qaydası: yeni route-u HƏMİŞƏ prefix-siz default-locale URL ilə test et
(`/sektor/otel`, `/blog`), təkcə `/en/...` ilə yox. Diaqnostika: `next build` + `next start`
+ `app-paths-manifest.json`-da `/X` (locale-siz) qeydinin varlığını yoxla.

Qeyd: bu mühitdə `next build` üçün `NEXT_TURBOPACK_EXPERIMENTAL_USE_SYSTEM_TLS_CERTS=1`
lazımdır (Google Fonts TLS fetch), yoxsa font-da fail edir — bu env kod problemi deyil.

### L-039 — Brend logolarini icazesiz HOST ETME (8 İyun 2026, F-RADAR-01)
Franchise Radar kataloqu ucun rekabet/brend markalari (Five Guys, Wendy's, ...)
gosterilir. Brend ADI + faktiki melumat (investisiya araligi, mense, tesis ili)
ACIQ FAKTDIR — problem deyil. Amma brend LOGOLARINI host etmek ticaret nisani
huququ riski yaradir.

Qayda: logo evezine sektor IKONU (lucide) + brend adi (metn). Hemise
"DK Agency bu markalarin resmi numayendesi deyil. Melumatlar aciq menbelerden
toplanib, deyise biler" disclaimer-i goster. Her brend uchun sourceNote saxla
(audit izi). Investisiya datasinda menbe (FDD / aciq menbe) qeyd et.

Texniki: toolSource enum-dur (franchiseToolSourceEnum) ve schema.ts PROTECTED-dir
— yeni enum deyeri elave etme. Movcud deyeri ('consulting') isit + real menbeni
score jsonb-de saxla: score: { source: 'franchise_radar', brandSlug } (ota-guide
route patterni ile eyni).

## L-013: Skorlar datadır, UI etiketi deyil (SSOT)
- **Səhv:** Test/checklist skor cədvəlləri və status etiketləri UI komponentinin içində, tərcümə mətni ilə qarışıq yazılırdı; eyni məntiq bir neçə yerdə təkrarlanırdı.
- **Kök səbəb:** «Görünən mətn» ilə «hesablanan dəyər» eyni yerdə saxlanılırdı — biri dəyişəndə digəri sürüşürdü.
- **Qayda:** Skor, hədd və status dəyərləri `lib/data/*` SSOT faylında yaşayır (`franchiseReadiness.ts`, `franchiseBuyer.ts`); UI yalnız `getStatusLabel()` kimi helper ilə etiketi i18n-dən alır. Data faylında tərcümə mətni olmaz, komponentdə skor cədvəli olmaz.
- **Nəticə:** TASK-0157D — `statusLabel` obyekti helper-ə çevrildi; franchise test/checklist skorları data faylına köçdü.

## L-023: Fakt / şərh / hipotez ayrımı — məzmun kod oxumasına əsaslanır
- **Səhv:** Alət təsvirləri və audit tapıntıları «belədir» deyə yazılırdı, amma qaynağı təxmin idi; sonra kod başqa şey edirdi.
- **Kök səbəb:** Fakt (kodda var), şərh (mənim yozumum) və hipotez (yoxlanmayıb) eyni tonda yazılırdı.
- **Qayda:** Məzmun yazmazdan əvvəl mənbə kodu oxu və GERÇƏK input/output-a əsaslan (TASK-0178A). Raportda hər iddianı işarələ: fakt (fayl:sətir), şərh, hipotez. Agent hesabatını olduğu kimi qəbul etmə — kritik iddiaları özün yenidən yoxla.
- **Nəticə:** TASK-0178A alət təsvirləri; 2026-09-13 auditlərində hər agent tapıntısı təkrar yoxlandı (bəziləri yanlış çıxdı: «13 dərs itib» → əslində 2).

## L-040: Xəta yolu keçdi ≠ uğur yolu keçdi
- **Səhv:** `scripts/migrate.mjs` sandbox-da yalnız «DATABASE_URL yoxdur → təmiz mesaj» yolu ilə sınandı; canlıda ardıcıl 3 baq çıxdı (`*/` şərh, `.env.local` oxunmur, çox-ifadəli sorğu).
- **Kök səbəb:** Uğur yolunu icra edə bilmədiyim halda «sintaksis keçir, xəta mesajı düzgündür»ü sübut saydım.
- **Qayda:** Uğur yolu sınanmayıbsa «hazırdır» demə — «yoxlanmayıb» yaz. Sandbox-da real Postgres qaldırmaq mümkündür (`/usr/lib/postgresql/16/bin`, `postgres` useri ilə `initdb`): DB toxunan hər skript orada uçdan-uca işlədilməlidir.
- **Nəticə:** TASK-0440/0441/0442 — üçüncü PR-da lokal Postgres-də 100 ifadə × 2 keçid sınandı.

## L-041: Neon-http — prepared statement tək ifadə qəbul edir; ayrı BEGIN/COMMIT transaksiya deyil
- **Səhv:** Miqrasiya faylı bütöv göndərildi → `cannot insert multiple commands into a prepared statement`. `BEGIN`/`COMMIT` ayrı `sql.query()` ilə gedirdi — hər çağırış müstəqil HTTP sorğusudur, transaksiya yaranmır.
- **Qayda:** SQL-i ifadələrə böl (`$$…$$`, `'…'`, `--`, blok şərhi nəzərə alınmaqla) və `sql.transaction([...])` ilə bir sorğuda göndər; izləmə qeydini eyni massivə qoş.
- **Nəticə:** TASK-0442 — `splitStatements()` + `sql.transaction`; canlıda 16/16 OK.

## L-042: Naxışlı `pkill/pgrep -f` öz shell-ini vurur; canlı dev serverin altında `.next`-ə toxunma
- **Səhv:** `pkill -f "next dev"` / `pgrep -f "…next dev"` mənim öz bash əmrimin mətninə uyğun gəldi → shell exit 144, build başlamadı (3 dəfə). `rm -rf .next/dev` işləyən serverin build qovluğunu sildi → hər sorğu 500; `ss -ltnp` pid-i göstərmədi, «port boşdur» sandım.
- **Qayda:** Prosesi `pgrep -x next-server` (dəqiq ad) ilə tap; port boşalana qədər gözlə; **yalnız sonra** `.next/dev` sil. Uzunmüddətli serveri tool-un arxa plan rejimi ilə qaldır.
- **Nəticə:** TASK-0443/0444 — smoke test təmiz serverdə 7/7.

## L-043: Köhnə `.next` artefaktları yalançı tsc xətası verir; ümumi saya yox, main ilə fərqə bax
- **Səhv:** tsc 482 (`.next/dev/types/routes.d.ts`) və 66 (`.next/types/validator.ts`, silinən route-lara istinad) — heç biri mənbə deyildi.
- **Qayda:** Saymazdan əvvəl `rm -rf .next/dev .next/types`. Baza ilə fərq üçün `origin/main`-i müvəqqəti worktree-də (`node_modules` symlink) tsc-dən keçirib `comm` ilə tutuşdur — «36 vs 35» yalnız fərq siyahısı ilə mənalıdır.
- **Nəticə:** TASK-0444 — 5 «yeni» xəta bazada da vardı; tək gerçək xəta tapılıb düzəldildi.

## L-044: Playwright — Tailwind v4 rəngi `lab()` verir; error.tsx mətni raw HTML-də həmişə var
- **Səhv:** `color === 'rgb(71,85,105)'` düzgün rəngdə FAIL verdi (`lab(35.56 …)` qayıdır). Raw HTML-də «Xəta baş verdi» axtaran regex 20/20 səhifədə «error boundary» dedi — mətn fallback kimi həmişə mövcuddur.
- **Qayda:** Rəngi canvas ilə rgb-yə çevir, ±3 tolerantlıq. Xəta boundary-ni `getByText(...).isVisible()` + səhifəyə məxsus element (sidebar) ilə yoxla. Test FAIL verəndə əvvəl testi şübhə altına al, işləyən kodu «düzəltmə».
- **Nəticə:** TASK-0443/0444 — hər iki test düzəldildi, kod dəyişmədi.

## L-045: Grid uşağı `min-width:auto` `overflow-x-auto`-nu ləğv edir; çip zolağı `flex-wrap` istəyir
- **Səhv:** deal-flow-da cədvəl düzgün `overflow-x-auto` içində idi, amma səhifə 426px-ə daşırdı. 4 səhifədə filtr çipləri `flex gap-2`-də sarılmırdı (525px).
- **Qayda:** `overflow-x-auto` sarğısı grid/flex uşağındadırsa uşağa `min-w-0` ver. Çip/düymə sıraları `flex flex-wrap`. KPI şəbəkələri prefikssiz `grid-cols-N` olmasın. 390px-də `scrollWidth == clientWidth` yoxlaması məcburidir.
- **Nəticə:** TASK-0443 — 8 səhifə 390px-də təmiz.

## L-046: «Route-a auth əlavə et» tövsiyəsindən əvvəl çağıranları izlə
- **Səhv (az qala):** Audit `/api/food-cost`-a admin qoymağı dedi; `type=lookup` açıq `/toolkit/food-cost` alətindən çağırılırdı — kor guard pulsuz aləti sındırardı.
- **Qayda:** `grep -rn "api/<route>"` ilə bütün çağıranları tap; qorunma lazımdırsa **əməliyyat səviyyəsində** ayır. Kopyalanan yoxlama əvəzinə `lib/api/guards.ts`. `middleware` `/api/*`-ı tutmur — hər route özü qorunmalıdır.
- **Nəticə:** TASK-0439 — lookup açıq (IP limit), qalan növlər admin.

## L-047: JSDoc içində `*/` şərhi bağlayır
- **Səhv:** Şərhdə `drizzle-orm/*/migrator` yazıldı → şərh erkən bağlandı, `SyntaxError`.
- **Qayda:** Blok şərhində yol/glob yazarkən `*/` ardıcıllığından qaç; `node --check` ilə yoxla.
- **Nəticə:** TASK-0440.

## L-048: Qaydası olmayan class səssiz no-op-dur — simptomu yox, kökü düzəlt
- **Səhv:** `DashboardLayout` `className="dashboard-scope"` yazırdı, CSS-də qayda yox idi; `body{color:#eaeaea}` qaranlıq landing üçündür → dashboard-da rəngsiz mətn ağ üstündə ağ. 200 `text-slate-400` yamağı bu simptomu örtmək üçün yığılmışdı.
- **Qayda:** Görünməz mətn görəndə yerinə boz yapışdırma; `grep -rn <class>` ilə qaydanın mövcudluğunu yoxla və kökü düzəlt. Dashboard kök rəngi `.dashboard-scope{color:var(--dk-ink)}`. `text-slate-400` əsas mətn üçün QADAĞAN (2.56:1).
- **Nəticə:** TASK-0443 — bir sətir + 200 istifadə → 600.

## L-049: Miqrasiya — əl ilə yazılan idempotent, drizzle-kit-inki redaktəsiz, runner journal-ı atlayır
- **Səhv:** 25 SQL faylı, journal-da 9; `db:migrate` yox idi. Eyni nömrəli fayllar (`0007_*` ×2) əlifba sırası ilə toqquşurdu. `0013`-də `CREATE INDEX` `IF NOT EXISTS`-siz idi.
- **Qayda:** Əl ilə yazılan hər miqrasiya `IF NOT EXISTS`/`DO $$ … EXCEPTION` ilə təkrar icraya davamlı olsun. Drizzle-in generasiya etdiyi faylları idempotent etmə. Runner `_journal.json`-dakıları atlayır. Canlıda `npm run db:migrate`; `db:migrate:bootstrap` yalnız sıfırdan baza. `drizzle-kit push` canlıda QADAĞAN.
- **Nəticə:** TASK-0440–0442; RUNBOOK §6.


## L-050: `node --env-file` fayl yoxdursa sərt dayanır — cron 3 ay səssiz sındı
- **Səhv:** `fetch:news` script-i `node --env-file=.env.local …` idi. CI-da `.env.local` heç vaxt olmur (sirlər `env:` ilə gəlir) → Node exit 9 «not found». «Daily News Fetch» cron-u son 100 icrada 100 dəfə FAIL etdi (2026-06-06-dan), heç kim baxmadı — pendingNews 3 ay yenilənmədi.
- **Kök səbəb:** (1) `--env-file` opsional deyil, məcburidir; opsional forması `--env-file-if-exists`-dir (`--env-file-if-missing` mövcud deyil). (2) Scheduled workflow-ların nəticəsi PR-da görünmür; qırmızı cron heç kimin axınına düşmür.
- **Qayda:** npm script-lərində env faylı həmişə `--env-file-if-exists=` ilə (və ya skript içində `loadEnvFiles()` — L-040). Workflow Node versiyası `engines`-ə uyğun olmalıdır. Sessiya başlanğıcında `Actions` səhifəsində scheduled workflow-ların son nəticəsinə bax — HANDOFF checklist-inə əlavə.
- **Nəticə:** TASK-0446 — 4 script `--env-file-if-exists`, workflow Node 22.

## L-051: Prettier PostToolUse hook 2 sətirlik düzəlişi 160 sətirlik diff-ə çevirir
- **Səhv:** TASK-0447-də `Edit` ilə `blog`/`food-cost`/`adminContent`-də 1–2 sətir dəyişdim; hook bütün faylı formatladı — 27 / 160 / 314 sətir kollateral. Reviewer 2 sətirlik fix-i 500 sətirin içində axtarmalı olardı.
- **Kök səbəb:** Repo faylları prettier ilə formatlanmayıb; hook isə hər `Edit`-dən sonra tam faylı formatlayır. Yalnız formatlanmamış fayllarda baş verir (`e2e/*.spec.ts` kimi yeni fayllarda problem yoxdur).
- **Qayda:** `Edit`-dən sonra `git diff --stat` — dəyişən sətir sayı gözləniləndən böyükdürsə `git checkout -- <fayl>` + `perl -0pi` / `sed` ilə minimal tətbiq. Diff yalnız nəyi düzəltdiyini göstərməlidir. Formatlama ayrıca «chore(format)» PR-ıdır.
- **Nəticə:** TASK-0447 diff: blog 6, food-cost 4, adminContent −21 sətir.

## L-052: Node skripti «Done» deyib çıxmırsa, CI onu 6 saat saxlayır — açıq `process.exit(0)` + `timeout-minutes`
- **Səhv:** `fetch-news.mjs` `main()` bitəndən sonra proses sağ qalırdı (rss-parser/fetch açıq soketləri). GitHub Actions job default 360 dəq gözləyib «cancelled» edir: 2 icra (#179, #183) hər biri 6 saat yedi, o günün xəbəri commit olunmadı. Sandbox-da 2026-09-13-də eyni ilişmə görülmüşdü, «CI-da yoxlanacaq» yazılıb buraxılmışdı — 12 gün sonra CI-da 2 dəfə təkrarlandı.
- **Kök səbəb:** (1) Bir-dəfəlik skriptlərdə event loop-u kimin saxladığı təxmin edilə bilməz; iş bitəndə açıq `process.exit(0)` yeganə etibarlı çıxışdır (fayl sinxron yazılırsa). (2) Workflow-da `timeout-minutes` yox idi — default 6 saatdır. (3) Xarici API `fetch`-ində `AbortSignal.timeout` yox idi.
- **Qayda:** Hər cron/CI skripti: `main().then(() => process.exit(0))`; hər job `timeout-minutes` normal müddətin ~3 misli; hər xarici `fetch` `AbortSignal.timeout`. Sandbox-da görülən «çıxmadı» simptomu «proxy-dir yəqin» deyə buraxılmaz — L-023 (fakt/hipotez): hipotez yazılırsa yoxlama tarixi ilə yazılır.
- **Nəticə:** TASK-0448.

## L-053: Açıq səhifə e2e testində iki gizli yarış — dil detektoru və hidrasiyadan əvvəlki klik
- **Səhv:** TASK-0450 smoke testi təsadüfi düşdü: səhifə gah azərbaycanca, gah ingiliscə; «Gediş sayı ilə» klikindən sonra sahə görünmürdü. TASK-0449 checklist testi eyni riski daşıyırdı, sadəcə şansla keçmişdi.
- **Kök səbəb:** (1) `components/DeviceLanguageDetector.tsx` (`PublicChrome` içində, yalnız açıq səhifələr) `navigator.language`-ə görə hidrasiyadan sonra `router.replace` edir; Playwright Chromium `en-US` → `/toolkit/…` `/en/toolkit/…`-ə, `/ru/…` də `/en/…`-ə keçir. Server düzgün `az` verir (curl ilə `<html lang>` yoxlandı) — problem brauzerdədir. (2) Dev rejimində hidrasiya gec bitir; ondan əvvəlki klik React vəziyyətini dəyişmir, SSR mətn isə artıq göründüyü üçün «səhifə hazırdır» sanılır.
- **Qayda:** Açıq səhifə spec-lərində `test.beforeEach(() => page.addInitScript(() => localStorage.setItem('dk_user_language_set', 'e2e')))`. Vəziyyət dəyişən idempotent kliklər `expect(async () => { click; expect(effekt) }).toPass()` ilə. Yeni spec ən azı `--repeat-each=3` ilə icra olunur — bir dəfə keçmək sübut deyil.
- **Nəticə:** TASK-0450 spec 24/24 (8 × 3); TASK-0449 spec-inə eyni düzəliş.

## L-054: `docs/STATE.md`-ni PR-da dəyişmə — main-də bot onu özü yazır, hər dəfə konflikt yaranır
- **Səhv:** TASK-0449 PR-ı (#450) iki dəfə «This branch has conflicts» verdi. Birinci dəfə #451 merge olunmuşdu; həll edib push etdim. Bir neçə dəqiqə sonra yenə konflikt — bu dəfə yalnız `docs/STATE.md`.
- **Kök səbəb:** `.github/workflows` quality-gates main-ə hər push-dan sonra `npm run snapshot:state` işlədib `TASK-0001 chore: auto-update STATE snapshot` commit edir. PR da `STATE.md`-ni dəyişirsə, hər merge-dən sonra gələn bot commit-i həmin sətirlərlə toqquşur. CLAUDE.md «hər PR-da STATE.md yenilənməlidir» deyir, amma bu iş artıq avtomatikdir.
- **Qayda:** PR-da `docs/STATE.md`-ni main-dəki kimi saxla (`git checkout origin/main -- docs/STATE.md`); merge-dən sonra bot yeniləyir. Konflikt həll edəndə «push etdim = bitdi» sayma — `git merge-tree --write-tree origin/main <branch>` ilə təmizliyi yoxla, bot commit-i gələ bilər.
- **Nəticə:** #450-də STATE.md main ilə eyni; PR diff-i STATE-siz. Sahib qaydanı dəyişdi (2026-09-26, TASK-0451): CLAUDE.md və PR şablonu — «STATE.md-yə toxunma».

## L-055: Səlahiyyəti brauzerin dediyinə görə vermə — yalnız imzalı token
- **Səhv:** Login səhifəsi `plan: isAdmin ? 'admin' : 'member'`-i brauzerdə təyin edib `POST /api/member/session`-a göndərirdi; route bədəni yoxlamadan imzasız base64 cookie-yə (`dk_member_session`) yazırdı; 26 API route səlahiyyəti bu cookie-dən oxuyurdu. İstənilən şəxs bir sorğu ilə admin olurdu (TASK-0457, lokal dev-də təsdiqləndi). Əlavə: `app/dashboard/layout.tsx` yalnız JWT-nin **varlığını** yoxlayırdı — qeydiyyatdan keçən üzv lead səhifələrini (müştəri əlaqə məlumatı) aça bilirdi.
- **Kök səbəb:** İki paralel sessiya sistemi (TD-004): imzalı JWT (`dk_auth_token`, httpOnly) və imzasız «member» cookie. İkincisi UI sinxronu üçün yaradılıb, sonra səlahiyyət mənbəyinə çevrilib. «Giriş var» ≠ «admin» fərqi layout-da itib.
- **Qayda:** `loggedIn`/`plan`/`role` yalnız server tərəfindən imzalanmış tokendən oxunur; brauzerdən gələn bədən və imzasız cookie yalnız göstərmə məlumatıdır (ad). Yeni dashboard səhifəsi DB-ni birbaşa oxuyursa ilk sətir `await requireAdminPage()`; API — `requireApiAdmin()`. Təhlükəsizlik testi əvvəl köhnə kodla işə salınır (açığı tutduğunu sübut), sonra yenisi ilə.
- **Nəticə:** `getServerMemberSession` JWT-dən; `POST /api/member/session` bədəndən yalnız ad götürür; 7 dashboard səhifəsinə `requireAdminPage()`. `e2e/auth-session-security.spec.ts` köhnə kodda 4/4 FAIL, yeni kodda PASS.

## L-056: Route mirror-ı iki istiqamətli olmaz — kök `[locale]`-i re-export edirsə, `[locale]` kökü import etməməlidir
- **Səhv:** `/toolkit/personel-planlayici` və `/toolkit/metbex-istasyon` PR #435-dən (2026-09-13) bəri 500 verirdi. Kök `app/toolkit/X/page.tsx` `export { default } from '@/app/[locale]/toolkit/X/page'` idi, `[locale]` səhifə isə `import Page from '@/app/toolkit/X/page'` edib `<Page />` render edirdi — sonsuz rekursiya, `Maximum call stack size exceeded`. Build keçir, tsc susur; yalnız səhifəni açanda görünür. TASK-0459-da Marketinq Ocağı kartının yönləndirməsini yoxlayanda tapıldı.
- **Kök səbəb:** L-038 mirror qaydası istiqaməti demirdi; iki fayl eyni PR-da yazılıb, hər biri «o biri əsl səhifədir» fərz edib.
- **Qayda:** Əsl səhifə bir yerdədir (adətən `[locale]`) və **komponenti** (`components/...`) render edir; digəri yalnız re-export edir. Heç bir `page.tsx` digər `page.tsx`-i render etmir. Yeni mirror yazanda: `grep "@/app/" app/<route>/page.tsx app/[locale]/<route>/page.tsx` — iki tərəfli istinad = dövrə. Mirror əlavə edən PR route-u həqiqətən açır (HEAD 200), «build keçdi» kifayət deyil.
- **Nəticə:** iki `[locale]` səhifə komponenti birbaşa import edir; bütün `[locale]`/kök cütləri skript ilə yoxlandı — başqa dövrə yoxdur; `e2e/marketinq-hub.spec.ts` kök + locale 200 yoxlayır.

## L-057: Chrome ICU-da `az` yoxdur — client komponentində `Intl`/`toLocale*` ilə AZ format etmə
- **Səhv:** Toolkit alətlərində «Hydration failed because the server rendered text didn't match the client» (9 səhifə). Addım Xərci: server `3.744 ₼`, brauzer `3,744 ₼`. Tarix: server `29 sentyabr 2026`, brauzer `2026 M09 29`.
- **Kök səbəb:** Node tam ICU ilə `az-AZ`-ı düzgün formatlayır; Chrome/Chromium-un ICU paketində `az` məlumatı yoxdur, amma `Intl.NumberFormat.supportedLocalesOf(['az-AZ'])` onu «dəstəklənən» qaytarır → kök locale formatı. Client komponentləri serverdə də render olunduğu üçün mətn uyğun gəlmir; React ağacı brauzerdə yenidən qurur və istifadəçi səhv formatı görür (yalnız dev xəbərdarlığı deyil).
- **Qayda:** Client komponentində AZ rəqəm/tarix yalnız `lib/i18n/format.ts` ilə: `formatNumber`/`numberLocale`/`AZ_NUMBER_LOCALE`, `formatAzDate`, `formatAzDateTime`. `toLocaleString('az-AZ')`, `new Intl.NumberFormat(locale)` (locale = `'az'`), `toLocaleDateString('az-AZ')` client faylında yazılmır. Server komponentində Node düzgündür, amma eyni helper-i işlətmək daha təhlükəsizdir.
- **Nəticə:** 40 client faylı keçirildi; `e2e/az-format.test.ts` helper-i Node `az-AZ` ilə tutuşdurur (247/247); `e2e/az-hydration.spec.ts` 9 səhifədə hydration 0 (köhnə kodda 9 xəta).

## L-058: Hostinger build-i düşəndə əvvəl kodu yox, mühiti ölç — Turbopack loader-ləri ayrıca Node prosesində işləyir
- **Səhv:** 2026-09-29-dan bəri Hostinger-də bütün deploy-lar «Derleme başarısız» (bot STATE/RSS commit-ləri də). Log: «child node process exited prematurely … evaluating webpack loaders». Hostinger AI-nın təklifi — `middleware.ts`-i proxy-yə çevir, Sentry-ni yenilə, xəbərdarlıq açarlarını sil — xəta ilə bağlı deyildi.
- **Kök səbəb:** Next 16 Turbopack webpack loader-lərini (Tailwind/PostCSS, Sentry) default `childProcesses` ilə ayrıca Node proseslərində işlədir, statik generasiya da CPU − 1 worker açır. Proses sayı serverin CPU sayı ilə artır; paylaşımlı planın proses/yaddaş limiti prosesi öldürür. Kod dəyişmədən də düşə bilər (server/limit dəyişəndə).
- **Qayda:** Hostinger build-i düşəndə: (1) `main`-i lokal təmiz build et, vaxt + yaddaş + Node proses sayını ölç, deploy işləyən köhnə commit ilə tutuşdur; (2) bot commit-ləri də düşürsə — mühitdir, koda əl atma; (3) `next.config.ts`-də `turbopackPluginRuntimeStrategy: 'workerThreads'` və `cpus: 2` saxlanır — silmə. `--webpack`-ə keçmə: 2× yaddaş (6 GB).
- **Nəticə:** TASK-0463 — eyni yaddaş (3,0 GB), Node prosesləri 6 → 3.

## L-059: Bot-un `main`-ə hər commit-i Hostinger-də ayrıca deploy-dur
- **Səhv:** STATE snapshot botu hər merge-dən sonra `main`-ə commit edirdi (iyundan 166 dəfə), RSS botu hər gün. Hostinger hər push-u build edir → bir merge = iki deploy; 4 GB limitdə build-lər düşürdü (TASK-0463 qeydi: "bot commit-ləri də düşür").
- **Qayda:** `main`-ə yazan hər avtomatlaşdırma deploy sayılır. Bot nəticəsi ya DB-yə, ya PR-a (məzmun PR-ı → auto-merge), ya da artifact-a getsin; birbaşa `main` push-u yox.
- **Nəticə:** TASK-0464 — STATE həftəlik; `main` ruleset ilə qorunur (PR + `quality-gates`). RSS botu növbəti task-da PR axınına keçir.

## L-060: Sahibin siyahısı bitdi ≠ iş bitdi — sistem xəritəsi və denetim agentləri hər turda
- **Səhv:** Doğan «bu kadar işi neden ben buluyorum?» — ROI kalkulyatoru xəritədə «köhnə» idi, `/qiymet` səhv şəxs adı və səhv WhatsApp nömrəsi ilə canlıda idi, `/tanitim` heç yerdən keçidsiz idi; hamısını o tapdı və ya o göstərəndən sonra tapıldı.
- **Qayda:** hər tur başında `SYSTEM-MAP.md` («köhnə» dizayn, AZ sabit mətn) + 3 denetim agenti (hesab məntiqi, AZ mətn/termin/vəd, köhnə səhifə sırası) — tapıntılar Doğan-ın siyahısından əvvəl düzəlir. Mesajda Doğan-ın hər sualı ayrıca cavablanır («X-ə baxdınmı?» cavabsız qalmır).
- **Nəticə:** TASK-0534–0536.

## L-061: Toplu regex dəyişikliyi açar adlarına da toxunur
- **Səhv:** «franchise» → «françayz» əvəzlənməsi `Header.tsx` AZ sətrində `franchise:'Franchise'` açarını da `françayz:` etdi — menyuda xam açar «franchise» göründü. Əvvəl də Python heredoc-da `\"` faylda ters slash qaldı.
- **Qayda:** mətn əvəzlənməsində yalnız dəyərə toxun (JSON: dəyərlər üzrə gəz; TS obyekt sətri: `key:'…'` regex-i ilə dəyəri seç). Sonra: AZ/EN/RU/TR açar dəstlərini tutuşdur, dəyişən faylda lint, brauzerdə menyuya bax.

## L-062: Route segment config (`dynamic`) re-export olunmur
- **Səhv:** `export { GET, dynamic } from '…'` → build «route-segment-config» xətası ilə düşdü.
- **Qayda:** `export const dynamic = '…'` hər route/page faylında literal yazılır; yalnız `GET`/`default`/`metadata` re-export olunur.

## L-063: Ümumi naviqasiya elementi səhifənin öz elementini görməlidir
- **Səhv:** TASK-0530-da panel layout-una qoyulan «Geri» alət səhifələrinin öz «Bütün alətlər» düyməsi ilə ikiqat oldu (Doğan ekran şəkli ilə tapdı).
- **Qayda:** layout səviyyəsində əlavə olunan ümumi idarə (geri, CTA) səhifədə eyni rolda element varsa gizlənir (`data-back-button` işarəsi). Yeni ümumi element əlavə edəndə ən azı 3 fərqli səhifə tipində ekran şəkli.

## L-064: L-057 oxunmamışdı — tarix formatı yenə `toLocaleDateString`
- **Səhv:** `/pricing` kampaniya tarixi client komponentində `toLocaleDateString('az-AZ')` ilə — server «2026 M12 31» yazdı, hydration #418.
- **Qayda:** tarix/rəqəm formatından əvvəl `lib/i18n/format.ts`-ə bax (L-057). Yeni format helper-i yazmazdan əvvəl mövcudu yoxla.

## L-065: İkili fayl repoya girmir — pre-commit kodlama yoxlaması
- **Səhv:** `.xlsx` şablonları `verify-encoding` tərəfindən «mojibake» kimi rədd edildi (zip baytları mətn kimi oxunur).
- **Qayda:** hook-a toxunma (DEC-012). İkili məzmun base64 TS moduluna (generator yazır) və ya public/ şəkil kimi; yerli nüsxə `.gitignore`-da.

## L-066: GUI ixracı iki dəfə səssiz uğursuz → dayan, saxta şəkil yox
- **Səhv:** Excel şablon önizləməsi üçün Microsoft Excel PDF ixracı 2 dəfə heç nə yazmadı, Numbers ixracı asıldı, pəncərə ekran şəkli alınmadı — dördüncü cəhd sarmal idi.
- **Qayda:** eyni GUI addımı 2 dəfə uğursuzdursa dayan (sarmal qadağası). Önizləmə yoxdursa uydurma/şəkil generasiyası yox — həqiqi məlumatdan (sütun başlıqları) yer tutucu; açıq maddə HANDOFF-a.

## L-067: React compiler — props-dan törənən dəyərlər hook-lardan sonra
- **Səhv:** `FranchiseQuiz`-də `displayScore` bloku `useCallback`/`useEffect`-dən əvvəl yazıldı → lint «Existing memoization could not be preserved» (`react-hooks/preserve-manual-memoization`).
- **Qayda:** render-də hesablanan törəmə dəyərləri (yalnız JSX-də istifadə olunan) bütün hook-lardan sonra yerləşdir; hook asılılıqlarına yeni dəyər qatma, ehtiyac yoxdursa.

## L-068: 'use client' faylından funksiya server komponentində çağırılmır
- **Səhv:** `isMiniCalcTool()` `MiniCalc.tsx` ('use client') içində idi; server səhifə onu çağıranda bütün bloq yazıları 500 verdi. Lint və tsc keçdi — yalnız brauzer testi tutdu.
- **Qayda:** client komponent faylından yalnız komponent idxal et; köməkçi funksiya/sabit server-təhlükəsiz ayrıca faylda (`lib/...`). Yeni client komponenti olan səhifəni production build-də ən azı bir dəfə aç.

## L-069: Qatsız qlobal CSS Tailwind sinfini həmişə üstələyir
- **Səhv:** `MarkdownRenderer`-də Tailwind sinifləri dəyişdirildi, amma `globals.css` (PROTECTED, qatsız) `.blog-content p:first-of-type`, `em`, `code`, `hr` qaydaları qalib gəldi — hər parçanın ilk abzası böyüdü, `hr` 2.5rem saxladı. Doğan «kutular ayrı kafadan çalışıyor» dedi.
- **Qayda:** üslub dəyişəndə brauzerdə `getComputedStyle` ilə ölç (sinfə baxmaq kifayət deyil). Qorunan qlobal qaydadan qaçmaq üçün sinif adını dəyiş və ya inline stil; `globals.css`-ə toxunma.

## L-070: Klik bildirişi mesaj deyil — əlaqə mətnini saytda topla
- **Səhv:** WhatsApp düymələri hər klikdə sahibə Telegram bildirişi göndərirdi; sahib bunu «mesaj gəlir» kimi oxuyurdu, amma mesaj gəlmirdi (TASK-0511 → 0529 ref kodu → 0540 «hələ göndərilməyib» mətni — üç dəfə izah, həll yox).
- **Kök səbəb:** `wa.me` linki yalnız ziyarətçinin WhatsApp-ını hazır mətnlə açır; göndərmə ziyarətçinin əlindədir və biz onu görə bilmirik. Bildirişin mətnini dəyişmək davranışı dəyişmir.
- **Qayda:** Sahibə «müraciət» çatmalıdırsa, mətn saytda toplanır və serverdən çatdırılır (`/api/leads/message`: Telegram + mail + panel). Kanal düyməsi (WhatsApp/Telegram) yalnız alternativdir. Ziyarətçiyə «çatdı» yalnız real çatdırma (baza və ya Telegram) uğurlu olanda deyilir.
- **Nəticə:** TASK-0558 — `MessageFormModal` saytdakı bütün `/api/leads/whatsapp` linklərini tutur.

## L-071: Hər PR-ın yazdığı ortaq fayl = daimi konflikt
- **Səhv:** #602 və #609 eyni iki faylda konflikt verdi: `docs/ARCHITECTURE/SYSTEM-MAP.md` və `docs/DEVLOG.md`. Hər dəfə əl ilə həll edilib yenidən push edildi.
- **Kök səbəb:** Qaydalar hər PR-dan xəritəni commit etməyi (başlıqda tarix · branch · sha) və jurnalın ilk sətrinə yazmağı tələb edirdi. İki paralel PR eyni sətri dəyişir. `.gitattributes merge=union` GitHub-da işləmir. L-054 eyni dərsi yalnız STATE.md üçün çıxarmışdı.
- **Qayda:** PR qeydi yalnız öz kartına (`docs/tasks/TASK-XXXX.md`) yazır. Avtomatik yaranan sənədləri yalnız main-dəki bot yeniləyir. Yeni ortaq jurnal açma.
- **Nəticə:** TASK-0606 — `scripts/verify-shared-docs.mjs` pre-commit-də və CI-da bu faylları PR-da rədd edir.
