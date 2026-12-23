## 2026-12-23 — TASK-0605: Dependency security updates

- next 16.5.3, next-intl 4.17.5, nodemailer 10.6.11, Sentry 10.78.2 and patched transitive packages after the Hostinger warning. npm audit (production + dev): 0 critical, 0 high; 5 moderate remain in a Sentry build-time tool (needs a major upgrade).

## 2026-12-22 — TASK-0604: Book story card on the home page

- Small closable card after half the page leads to a true story from a TQTA book; once per session, 14 days off after closing, after the cookie bar. Replaces the KAZAN bubble on the home page only. 4 languages; view/click/close counted with the existing event endpoint.

## 2026-12-15 — TASK-0590: News detail cache by article (Neon)

- News detail and related sidebars no longer expire by time; each article has its own cache tag, so approving one story no longer drops the whole news cache (~3000 entries, ~7 times a day). Lists, showcase, headline and stats: 1 h.
- Unknown slugs answer 404 from a cached published-slug list (1 h) without a DB query. Draft writes (collection, AI drafts, translation of drafts) no longer clear public caches. A first article visit runs the detail query once instead of twice.
- Measured on a Neon test branch: repeated detail / 404 requests 0 queries; edit, reject and approve show on the next request. No protected files, APIs, dependencies or production writes. Details: docs/tasks/TASK-0590.md.

## 2026-12-12 — TASK-0589: Franchise subpage audit and studio

- Rebuilt Radar, readiness, buyer checklist, ROI and Françbuk in a shared mobile product frame; main franchise design retained.
- Radar now exposes official sources, check dates and verified US references, with Azerbaijan rights unconfirmed. ROI suppresses invalid/stale results and separates annual ROI from monthly-average profit.
- Assessments explain self-reported limits and unresolved risks. Manual intake safely resumes, preserves data across failures/locks, retries saves and exports localized Markdown; saving edits does not imply review approval.
- Full findings and source table: docs/reports/2026-12-12-franchise-subpage-audit.md. No protected files, new APIs, dependencies or production writes.

## 2026-12-12 — TASK-0588: Tanıtım and OCAQ Studio

- Replaced standalone AZ-only HTML with four-language /tanitim pages using shared site navigation and the existing message form. Legacy HTML URL redirects; existing OCAQ/module anchors remain.
- Added restaurant-photo opening, live cost-gap calculation with editable target, real staff-cost Excel previews, interactive local-only shift examples and clear setup/demo boundaries. No fabricated live data or guaranteed savings.
- No protected files, new APIs, dependencies, environment or production data writes. Full verification recorded in docs/tasks/TASK-0588.md.

## 2026-12-12 — TASK-0587: Toolkit product stories

- Removed the rejected circular KPI and added alternating working P&L and delivery product workspaces before the tool directory. Layered backplates, shadows, direct actions and reduced-motion-aware entrances follow the approved franchise design.
- Shared scenario arithmetic with the actual calculators; all existing search/filter/book/Excel routes preserved. No protected files, APIs or production writes.

## 2026-12-12 — TASK-0586: Franchise book and Toolkit Studio

- Added the verified TQTA book Markanı çoxalt (52 chapters, 99 AZN, original cover and live sample) to the shared catalog, franchise resource feature and topic recommendations.
- Rebuilt /toolkit with an interactive canonical food-cost example, search-first result directory and real Excel previews, preserving four-language routes and existing tool links.
- Mapped official HubSpot/Restaurant365 reference pages for /tanitim, OCAQ, pricing and KAZAN; see docs/reports/2026-12-12-product-page-reference-map.md. No protected files, new APIs or production writes.

## 2026-12-12 — TASK-0585: Franchise Studio

- Rebuilt franchise landing around representative restaurant photography and a working royalty/profit panel with a computed chart.
- Added alternating layered assessment, Françbuk and food-cost product chapters, native controls and reduced-motion-aware entrances; preserved real news/books and existing consultation flows.
- Shared canonical food-cost example and readiness scaling without changing business formulas. Four locales; no protected files, new APIs, dependencies or production data changes.
- Verification and generated-image provenance: docs/tasks/TASK-0585.md and docs/reports/2026-12-12-franchise-studio-design.md.

# Changelog - DK Agency Platform

## [Unreleased]

- `TASK-0603` fix(seo): hər toolkit aləti Google-a öz ünvanını göstərir — TASK-0597-dən sonra 72 səhifə (18 alət × 4 dil) `canonical` olaraq `/toolkit`-i göstərirdi. Başlıq və təsvirlər 4 dildə, insanların axtardığı sözlərlə (`lib/seo/page-meta.ts`); RU/EN/TR alət, bloq, marketinq və əlaqə səhifələrində ana səhifənin başlığı qalmışdı. `pnl-simulator` → `pnl`. Qoruyucu test: `e2e/page-meta.test.ts`.

- `TASK-0592` perf(cache): xəbər keşi deploy-dan sağ çıxır — `unstable_cache` qeydləri build qovluğundan kənarda (`~/dk-next-cache/v1`, sxem versiyası qovluq adında, 200 MB limit, yazıla bilmirsə standart keş); tag silmə (admin redaktə/təsdiq/silmə) diskdə də saxlanır, restart/deploy köhnə məlumatı qaytarmır. «Digər xəbərlər» ayrıca sorğu/keş olmadan yayımlanmış xəbər indeksindən seçilir; yalnız yayımlanmış xəbərlər (əvvəl 404 verən `translated` da gəlirdi).

- `TASK-0591` fix(leads): WhatsApp yönləndirməsi yalnız saytımızdakı real klikləri sayır (`Sec-Fetch-Site: same-origin`, köhnə brauzerdə öz Referer-imiz); adi brauzer UA-sı ilə gələn botlar (30 gündə 1934 «klik», 635-i gecə) artıq `leads`-ə yazılmır və DB-ni oyatmır, yönləndirmə hamı üçün eynidir. Bot UA siyahısı genişləndi (headless, preview…). WhatsApp linkləri `rel="nofollow noopener"`.

- `TASK-0584` design(franchise): Astra3 baxışına əsasən restoran səhnəsi və real test nümunəsi ilə açılış; işləyən royalti ssenarisi seçimi tam hesablayıcıya daşıyır. Mobil elan qiyməti erkən görünür, aylıq göstəricilər sabit sıralanır, şəkilsiz və boş vitrin dürüst göstərilir. Alıcı testində yanlış Françbuk keçidi aradan qaldırıldı; birbaşa test başlanğıcı saxlanmış cavabları qoruyur. Kitab vitrini bir əsas kitab və iki qısa seçimlə yeniləndi.

- `TASK-0583` design(franchise): üç istifadəçi yolu, real alət nəticələri və giriş şərtləri ilə SaaS təqdimatı; interaktiv iş axını nümunələri, əməliyyat alətləri və ayrıca OCAQ demo müraciəti. Dörd dil, mobil oxunaqlılıq, mövcud xəbərlər/bloq/kitablar saxlanıldı; françayz axınında örtüşən qar/üzən düymələr çıxarıldı. İlk yüklənmədə əlaqə formasından yayınan keçid hidrasiyaya hazır düymələrlə düzəldildi.

- `TASK-0582` design(marketplace): elanlar əvvəl gəlir — kompakt başlıq, masaüstü filtr sütunu və real satıcı məlumatlı siyahı kartları; böyük devir cədvəli üçaddımlı dialoqa çevrildi. Kitablar ana səhifədə və elan başlığında görünür. İlan/form axınında qar və ümumi üzən düymələr göstərilmir; təsdiqlənməmiş «DK təsdiqli» nişanı çıxarıldı.

- `TASK-0581` feat(content): xəbər arxivində françayz filtri və françayz səhifəsində təsdiqlənmiş son xəbərlər; TQTA kitab kataloqu beş kitaba, real üzlüklərə və nümunə fəsillərə yeniləndi. Bloq və uyğun alətlərdən mövzuya görə kitab keçidləri. Qar canlıda mobil/masaüstü yoxlanıldı.

- `TASK-0580` feat(contact): elan sahibi üçün qeydiyyatlı hesab e-poçtuna müraciət və qərar bildirişləri, axtarış/filtrli real müraciət qutusu, tək əlaqə kartı və mobil mesaj/zəng/WhatsApp çubuğu. Boş mesaj ekranı real qutuya keçir; göndərmə və bildiriş nəticələri qarışdırılmır.

- `TASK-0580` feat(devir): iki elan yolu — şəkil + sərbəst mətnlə AI qaralaması və addım-addım forma; şəkil yüklənməsə saxlama dayanır. elanlar səhifəsində altı risk üzrə ilkin yoxlama, devir/sıfırdan açılış büdcəsi müqayisəsi və könüllü AI şərhi (AZ/RU/EN/TR). Köhnə redaktə formasında uydurma qiymət/skor və köhnəlmiş AI nəticəsi aradan qaldırıldı; baza yoxdursa elan saxta uğur qaytarmır.

- `TASK-0579` fix(brand): **qar artıq boz deyil** — sahib: «kar gri». Mavi-boz kontur ağ nüvə ilə birlikdə boz görünürdü; indi ağ nüvə + nazik buz-mavisi kənar və yumşaq mavi parıltı. Dənələr bir az şəffaflaşdı (0,8–1,0 → 0,55–0,79), mətnin üstündən keçəndə oxunuş pozulmur.

- `TASK-0578` feat(brand): **saytda qış qarı** — 28 noyabr – 7 yanvar (Bakı vaxtı) ictimai səhifələrdə altıqollu kristal qar dənələri (dairəvi nöqtə yox). Tək `canvas`, telefonda 22, kompüterdə 45 dənə; kod səhifə boş qalanda yüklənir (1,3 KB gzip), gizli tabda dayanır, «hərəkəti azalt» seçimində qar yoxdur. Panel (`/dashboard`) qarsızdır. Eyni tarixlərdə başlıqda **Yeni il loqosu** (sahibin «2027 dk logo»-sundan Codex ilə sadələşdirilib: qarlı DK, Şaxta baba papağı, şam budağı; kiçik ölçüdə oxunmayan «2027 / MUTLU YILLAR» yazısı çıxarıldı).

- `TASK-0577` fix(blog): **taslaq yazılar artıq ictimai deyil** — `/blog/<slug>` və `/api/blog/<slug>` statusa baxmırdı: panelə əlavə olunan taslaq (sahibin baxışı üçün) linki bilən hər kəsə açılırdı. İndi yalnız `published`; panel taslaqları `getBlogPostRaw` ilə oxuyur, dəyişmədi. Canlıda 43 yazının hamısı `published` — heç biri itmir.

- `TASK-0576` feat(marketing): **həftəlik e-poçt bülleteni işə düşür + footer-də sosial hesablar** — `/api/cron/weekly-digest` heç vaxt planlaşdırılmamışdı; indi Hostinger cron (`scripts/cron/weekly-digest.mjs`, bazar ertəsi 10:00 Bakı). Bülletenə həftənin ən vacib 5 təsdiqlənmiş xəbəri əlavə olundu (abunə qutusu bunu vəd edir), başlıq/xülasə HTML-escape olunur, boş həftədə e-poçt getmir. Footer-də Instagram, Telegram, LinkedIn, Facebook ikonları və «TQTA kitabları» linki (/kitablar) (sahib icazəsi 2026-12-06, qorunan fayl).

- `TASK-0575` feat(marketing): **abunəçi toplama, Kitablar, düzgün sosial hesablar** — hər xəbər və blog yazısının içində «Sektor Nəbzi» qutusu: Telegram kanalına qoşulma (t.me/dkagenc, hər təsdiqlənmiş xəbər oraya gedir) + həftəlik e-poçt bülleteni (əvvəl yalnız footer-də idi: 1 abunəçi, kanalda ~5 nəfər). Yeni `/kitablar` (4 dil): TQTA-nın 4 kitabı (Növbə liderliyi, Restoran idarəetməsi, Barista, Ofisiant), 59 AZN, «WhatsApp ilə sifariş», ödəniş nağd və ya kartdan karta; blog yan panelində kitab kartı. Structured data `sameAs`: təxmini `/dkagency` hesabları (Instagram-dakı başqasınındır) əvəzinə @dkagencybaku, LinkedIn company/dkagency, Facebook səhifəsi; Twitter/YouTube çıxarıldı.

- `TASK-0574` perf(db): **ictimai məlumat keşi 10 dəq → 24 saat, GoogleOther bağlandı** — Neon 03–06.12 hər saat 900 CU-s (0,25 CU fasiləsiz) işləyib, gecə də yatmayıb: botlar (gündə ~8,6k sorğu, gecə-gündüz; GoogleOther 1,1k, bir Oracle Cloud IP ~90 s-dən bir) 10 dəqiqəlik keşdən sonra demək olar hər ziyarətdə DB-ni oxuyurdu. Hər yazma (xəbər təsdiqi, reklam, elan) keşi teqlə dərhal sıfırladığı üçün 24 saat köhnə məzmun göstərmir. `robots.txt`: GoogleOther (Google Axtarış deyil) `Disallow: /`; Googlebot, ChatGPT/Claude/Perplexity açıq qalır.

- `TASK-0573` fix(news): **vacib sektor hadisəsi növbədə itmirdi** — Michelin Türkiyə 2027 bələdçisi (286 restoran, 19 ulduz; 03.12, 5 mənbə) 5–7 bal alıb 409 siqnalın arxasında qalmışdı və heç bir tura düşmədi. İndi: (1) başlıqda Michelin / Bib Gourmand / World's 50 Best / Gault&Millau +6…+10 bal (yalnız başlıq — xülasədə «Michelin ulduzlu aşpaz» adi otel xəbərini qaldırmır); (2) eyni hadisəni verən hər əlavə mənbə +3 (maks. +9); (3) növbədəki köhnə siqnallar sıralamada bugünkü lüğətlə yenidən ballanır (DB yazılmır). Canlı havuzda quru sıralama: Michelin xəbərləri 396-cı yerdən 3, 4, 7, 10-cu yerə.

- `TASK-0572` fix(news): **yazma turu 10 əvəzinə 4 qaralamada dayanırdı** — 05.12 18:00 ilk canlı tur: 1-ci çağırış ~2,5 dəq çəkdi (klaster ~40 s + 90 s büdcə aşıldı), cron cavab ala bilmədi və 2–4-cü çağırışlar olmadı → 10 əvəzinə 4 qaralama. Çağırış büdcəsi 90 → 50 s; 502/503/504 (proxy səbri bitdi, iş yox) turu bitirmir — 60 s gözləyib növbəti çağırış. Cron çıxışı `~/logs/news-synthesize.log`-a da yazılır (hPanel yalnız son run-ı göstərir). Hostinger-də dəyişiklik lazım deyil.

- `TASK-0571` fix(news): **xəbər yazma turları vaxtında** — GitHub cədvəli turları 7–9 saat gecikdirirdi (18:00 turu gecə 01:45-də) və 01.12-dən gündə 1 tur qalmışdı (sahibə 24–28 əvəzinə 7–15 qaralama). Turlar Hostinger cron-a köçdü: Bakı 09:00 / 13:00 / 18:00, hər turda ≤ 10 qaralama (gündə 30). **Eyni hadisə = bir qaralama:** yazmadan əvvəl DeepSeek başlıqları (bütün dillər) hadisəyə görə qruplaşdırır — La Quzu yanğını 4 qaralama əvəzinə 1, artıq təsdiqlənmiş hadisənin yeni xəbəri yenidən göndərilmir. 30 günlük replay: sahibin «Təkrar» rəddlərinin 5/6-sı tutulur. Actions: −2 run/gün. **Hostinger-də saatlıq cron əlavə edilməlidir** (docs/tasks/TASK-0571.md).

- `TASK-0570` fix(security): girişsiz `GET /api/listings?status=submitted` (və istənilən başqa status) təsdiqlənməmiş elanları sahibin telefonu və e-poçtu ilə qaytarırdı — indi 403; ictimai vitrin siyahısında e-poçt, maraqlanan alıcılar (leads) və rəy qeydləri yoxdur (detal səhifəsi ilə eyni qayda, telefon WhatsApp düyməsi üçün qalır). `/haberler/[slug]?preview=true` qaralamanı yalnız admin-ə göstərir, başqaları üçün parametr nəzərə alınmır.

- `TASK-0569` perf(db): ictimai xəbər, elan və reklam oxunuşları 10 dəqiqəlik server keşindədir (`unstable_cache`, teq: `public-news` / `public-listings` / `public-ads`); admin dəyişikliyi (təsdiq, redaktə, reklam söndürmə, elan statusu) teqi dərhal sıfırlayır. Eyni xəbər səhifəsi: 1-ci açılış 6 sorğu, sonrakılar 0. Önizləmə, admin və owner oxunuşları keşə girmir. Məqsəd: Neon compute gecə yatsın (~19 $ → 3–5 $/ay). Layout/middleware dəyişməyib.

- `TASK-0568` design(news): kompakt Sektor Nəbzi başlığı, manşet + dörd son xəbər, təkrarsız kiçik şəkilli axın və 12-lik «Daha çox xəbər yüklə»; uzun səhifə düymələri və təkrarlanan trend zolağı çıxarıldı. Xəbərlərdə avtomatik KAZAN sualı açılmır. Dörd dil; tarix sırası və arxiv keçidləri saxlanılır.

- `TASK-0561` feat(news): Sektor Nəbzi sahibin qərarlarından öyrənir. Son 30 gündə Telegram-a gələn qaralamaların 43%-i rədd edilib; əsas səbəb eyni hadisənin ertəsi gün başqa mənbədən/dildə yenidən gəlməsi idi (rədd edilən xəbərlər təkrar yoxlamasına daxil deyildi). İndi: bu həftə göndərilən başlıqlarla eyni hadisə göndərilmir (AZ başlıq üzrə yoxlama + redaktor), redaktor sahibin son 25 təsdiq / 25 rədd başlığını görür, ❌-dan sonra istəyə görə səbəb düyməsi (Təkrar / Reklam / Uzaq / Maraqsız). Real 30 günlük məlumatla yoxlanılıb. **0025 migration** (əlavə sütun) tələb olunur. Actions xərci dəyişmir.

- `TASK-0562` fix(deps): Next.js 16.4.3 → 16.4.6. Köhnə versiyada bilinən təhlükəsizlik boşluğu (moderate) var idi və `next build` sonda `SecurityFatalError` ilə dayanırdı — Hostinger deploy-u da eyni build-i işlədir. Kod dəyişikliyi yoxdur; build 212/212 səhifə, smoke OK.

- `TASK-0560` feat(sales): mövcud KAZAN Leads ekranı satış izləməsinə genişləndi: məsul, növbəti addım/gün, təklif mərhələsi və məbləği, faktiki tahsilat, vaxt və itirilmə səbəbi. Bütün baza üzrə göstəricilər, gecikmiş/plansız növbə, 25-lik səhifələmə, 4 dildə görüş/WhatsApp layihələri; admin WhatsApp cavabı DK xəttinə deyil müştəriyə açılır. Köhnə private PATCH bağlandı, versiyalı atomik saxla. Yeni əlavə cədvəl üçün **0024 migration tələb olunur**, production-da tətbiq edilməyib.

- `TASK-0559` feat(contact): mobil KAZAN səhifəsi və widget mövcud mesaj formu ilə könüllü geri dönüş istəyini qəbul edir; ad/telefon, biznes məlumatı və son iki danışıq mesajı panelə/bildirişə ötürülür. Üçüncü sual bloklanmır. Anonim kliklər üçün fərdi Telegram/e-poçt dayandırılıb; gündəlik xülasədə kliklər əlaqə məlumatlı müraciət qeydlərindən ayrı göstərilir. Köhnə klik tarixçəsi saxlanılır; mənbə hesabatında lead sayılmır.

- `TASK-0558` feat(contact): saytdakı WhatsApp düymələri əvvəl «Bizə yazın» formunu açır (ad, telefon, mesaj) — mətn birbaşa sahibin Telegram-ına (tam mətn + «WhatsApp-da yaz» düyməsi), `ADMIN_EMAIL`-ə və `/dashboard/kazan-leads`-ə çatır. Əvvəl yalnız «düyməyə basıldı» bildirişi gəlirdi, ziyarətçi WhatsApp-da «Göndər»ə basmayanda mesaj itirdi. `POST /api/leads/message` (honeypot, 5/saat), «çatdı» yalnız baza və ya Telegram uğurlu olanda; WhatsApp seçimi formun altında qalır. 4 dil. `e2e/message-form.spec.ts` 5/5 (köhnə kodla 5/5 FAIL).

- `TASK-0557` fix(news): xəbərlər 6 saatda bir yox, 2 saatda bir toplanır (Report.az/APA/Oxu.az RSS yalnız son 3–4 saatı saxlayır — əksər xəbər görünmürdü); vergi/güzəşt/ƏDV və sağlamlıq-termal turizm, AHTTSA/Ceyhun Aşurov xəbərləri yüksək bal alır, vergi xəbərləri hər yazımda önə keçir; yeni mənbələr Oxu.az, Metbuat, Banker, Xəzər Xəbər, AFN.az (xarab XML düzəldilir), Turizmplus; gündəlik yazım 12 → 30 (15/icra, bir mənbəyə ən çox 5). Miqrasiya 0023 tələb olunur; Actions xərci dəyişmir.

- `TASK-0556` design(brand): bayram zolağı saten bayraq kurdeleleri ilə — masaüstü və mobil üçün ayrı yüngül fon, ortada oxunaqlı HTML mətn; mövcud DK loqosu və tarixlər saxlanılır.

- `TASK-0555` feat(brand): bayraqlı DK loqosu bütün ortaq sayt nişanlarında; 5–9 noyabr üçün dörd dildə bayram zolağı, Bakı vaxtı ilə avtomatik keçid və bitmə, azaldılmış hərəkət dəstəyi.

- `TASK-0554` feat(news): AQTA, Dövlət Turizm Agentliyi, Turizm Bürosu, KOBİA və Vergi Xidmətinin rəsmi press səhifələri gündəlik toplanır; tarixsiz, köhnə və yetərli mətni olmayan siqnallar yazdırılmır. Mənbə xətaları GitHub xəbərdarlıqlarında görünür; mənbə ekranı həqiqi siyahı və 4 dilli izahla yenilənib. AI/Telegram hədləri və təsdiq axını saxlanılır.

- `TASK-0553` fix(news): mənbələr hadisə üzrə AI-dan əvvəl birləşdirilir; statistik ziddiyyətlər panel yoxlamasına yönəlir və yayın bloklanır; Telegram çatdırılması qeyd edilir, qeyri-müəyyən nəticə kor təkrarlanmır; yazım 6/icra və 12/Bakı günü ilə məhduddur. Toplama 4 dəfə, yazım 09:00/18:00. Miqrasiya 0022 tələb olunur; hələ deploy edilməyib.

- `TASK-0552` fix(security): şəkil optimizatoru artıq açıq proxy deyil — `hostname: '**'` silindi, yalnız öz mənbələrimiz (Cloudinary, Unsplash və s.) optimizasiya olunur; RSS xəbər şəkilləri birbaşa mənbədən yüklənir (`unoptimized`). Kənar şəxs `/_next/image` ilə istənilən şəkli bizim serverdə kiçildə bilirdi.
- `TASK-0551` feat(analytics): ziyarətçi statistikası — Cloudflare Web Analytics (çərəzsiz, pulsuz): neçə nəfər, hansı ölkədən, hansı səhifəyə, haradan gəlib; admin panel sayılmır. Saytın təhlükəsizlik siyasəti (CSP) skripti bloklayırdı — icazə əlavə olundu.
- `TASK-0550` fix(security): Next.js 16.4.3 (şəkil optimizatorunda kritik RCE və Server Actions DoS açıqları bağlandı), Sentry, DOMPurify, Zod, Nodemailer, fast-uri yeniləndi — `npm audit` 6 açıqdan 0-a; validator-un təsadüfi «Build FAIL»-ı da bu idi (Next.js köhnə versiyada build-i dayandırırdı).
- `TASK-0549` fix(news): eyni xəbər fərqli mənbələrdən təkrar gəlmir, bir mənbə növbəni doldurmur (dövrdə ən çox 3), press-release-lər çıxdı; admin «Xəbər mənbələri» həqiqi mənbələri və son 7 günün rəqəmlərini göstərir.
- `TASK-0548` design: admin və üzv (B2B) panelləri yeni dizaynda — 35 səhifə, menyu, üst panel və qrafiklər; bütün sayt artıq bir dizayndadır (105/105).
- `TASK-0547` fix(translate): içində AZ xüsusi adı olan bloq yazılarının tərcüməsi artıq rədd edilmir (tək «ə» hərfi «tərcümə olunmayıb» sayılırdı) — qalan 5 yazı tərcümə oluna bilər.
- `TASK-0546` fix/design: qiymət, iş elanları, Şedd rozeti, e-poçt ayarları, ayarlar, WhatsApp şablonları, «Tezliklə» və elan vermə səhifələri yeni dizaynda; bloqda türkcə kalkalar və yazı xətaları (SQL — Doğan işlədir); tərcümə statusu artıq düzgün tərcümələri «tərcümə olunmayıb» saymır (38 → 6); footer şüarı «rəqəmsalın şəddi».
- `TASK-0545` fix(blog): köhnə yazıların auditi — 30 uydurma sitat, mövcud olmayan alət və xidmət iddiaları, mənbəsiz rəqəmlər, səhv linklər, «12 il» → «40 il», «françayz»; DB düzəlişi SQL faylındadır (Doğan işlədir), anekdotlar ayrıca faylda — yalnız Doğan qərar verir.
- `TASK-0544` fix(blog): hər bloq yazısı eyni bitir — Ustadan qeyd → Növbəti addım → «DK Agency necə kömək edir?» → KAZAN (əvvəl məlumata görə 19 fərqli kombinasiya); səhv «published» mərhələ etiketi görünmür.
- `TASK-0543` fix(blog): bloq yazılarında bir oxu ritmi — eyni şrift və sətir aralığı, başlıqlardan əvvəl 150 px boşluq yox, «Faydalı məlumat» / «Doğan notu» mətni qutunun içində, bütün qutular bir formada, düstur krem kartda, ikon təkrarı yox, müəllif kartında həqiqi foto.
- `TASK-0542` feat(blog,news): bloq yazısında canlı mini kalkulyator (food cost, başabaş, çatdırılma, P&L), yuxarıda «Qısaca», ortada «Ustadan qeyd», sonda mərhələyə görə «Növbəti addım» və bir CTA; KAZAN yazıdan sualla açılır; xəbərdə «Restoranınız üçün nə deməkdir» kartı, DK baxışı fikir kimi ayrıca, alətlər mətnin içində. Araşdırma: NerdWallet, Toast, Nory, Owner.com, Skift, Semafor.
- `TASK-0541` feat(analytics): hər müraciətin mənbəyi yazılır (reklam linki/UTM, Google, Instagram, Telegram, ChatGPT …) — Telegram bildirişində «Mənbə» sətri, admin «Bütün müraciətlər»-də «haradan gəlir» bölməsi; françayz formu və elan müraciəti artıq Telegram-a da gəlir.
- `TASK-0540` fix(contact): Telegram-dakı «WhatsApp kliki» bildirişi artıq «mesaj hələ göndərilməyib» deyir (klik ≠ mesaj); e-poçtların altında səhv WhatsApp nömrəsi və Instagram düzəldi; bütün WhatsApp linkləri bir nömrədən; WhatsApp avtomatlaşdırması araşdırması.
- `TASK-0539` feat(news): şəkli olmayan xəbərlərdə Doğan-ın hazırladığı kateqoriya şəkli (Maliyyə, Əməliyyat, Böyümə, Bazar, Texnologiya) — kartlarda, xəbər səhifəsində, paylaşım önizləməsində və Telegram kanalında; RSS şəkli açılmayanda da.
- `TASK-0538` fix/feat/design: başabaşda vergi rejimi seçimi (sadələşdirilmiş vergi dövriyyənin 8% / 4%-i və ya mənfəətin 20%-i; əvvəl hər halda 20% idi), fiziki şəxsdən icarədə vergi düzgün hesablanır, nümunə rəqəmləri bir-biri ilə uyğun; test nəticələri 0–100% (əvvəl ən pis cavab 25% görünürdü); lokasiya analizində «davamlı» həddi 40%, çatdırılmada öz kuryer sifariş başına ₼, sezon əmsalları redaktə olunur və nümunə kimi göstərilir, sosial metriklərin mənbəyi ekranda; otel və qonaq evi səhifələrində mənbəsiz rəqəmlər DSK və AirDNA rəqəmləri ilə əvəzləndi; 3 yeni Excel şablonu (nəzəri və faktiki istifadə, qaimə qiymət izləyicisi, saxlama yerinə görə sayım); /kazan-ai, /haqqimizda, françayz səhifələri, /ilanlar və P&L yeni dizaynda; elan müraciəti göndərilməyəndə artıq «göndərildi» yazmır.
- `TASK-0537` fix(toolkit): işçi planlayıcı və mətbəx stansiyaları bütün növbələri hesablayır (əvvəl bir növbə — xərc 2–3 dəfə az görünürdü), nəticədə lazım olan işçi sayı; bütün hədlər bir yerdə (prime cost, icarə, geri-qaytarma, işəgötürən haqları); «40 il» düzəldi, canlı bloq üçün SQL hazırdır.
- `TASK-0536` feat: KAZAN AI proaktiv sual balonu (səhifəyə görə bir sual, cavab paneli açır); Françayz və Resurslar menyularında ikon + izah; Owner.com, Nory, MarginEdge araşdırması.
- `TASK-0535` fix: /marketinq alətlərindən geri artıq /marketinq-ə aparır, bir səhifədə bir geri düyməsi; üst bar həqiqi sessiyanı göstərir, paneldə saxta «PREMIUM» yoxdur; footer «Məsləhət» və «Xüsusi xidmət» tanıtım səhifəsinə; AZ mətnlərdə «françayz»; otel ulduzu «AHA sertifikatı» yox, dövlətin ulduz təsnifatı; «Müştəri portreti».
- `TASK-0534` fix: /qiymet səhifəsində səhv şəxs adı və səhv WhatsApp nömrəsi düzəldi (4 dil yenidən yazıldı); /pricing kampaniya tarixi koddan; reklam ROI, başabaş (dövriyyə pulu iki dəfə sayılırdı, gizli vurucu), qonaq evi və P&L hesab xətaları; mənbəsiz rəqəmlər çıxdı; əmək haqqı, ümumi mənfəət, elan kimi düzgün AZ terminləri.
- `TASK-0533` feat/perf: hər pulsuz alətin nəticəsində uyğun məhsul (OCAQ, Marketinq Ocağı və ya xüsusi xidmət); menyuda «Modullar» → «Həllər» (yalnız DK həlləri, pulsuz alətlər «Alətlər»-də); bütün saytda bir şrift — Inter (səhifədə şrift faylı 6 → 3).
- `TASK-0532` feat(toolkit): üzvlər üçün 5 DK Excel şablonu — 12 aylıq mənfəət və zərər, anbar və maya dəyəri, əmək haqqı xərcləri, büdcə və faktiki, balans; formullu, logolu, Azərbaycan dilində düzgün mühasibat terminləri ilə (məs. «sığorta haqları (işəgötürən payı)»); /toolkit/excel-sablonlar, yükləmə üzvlərə.
- `TASK-0531` perf/design/fix: KAZAN-ın markdown kitabxanası yalnız lazım olanda yüklənir (hər səhifədə −45 KB JS); Franchise ROI kalkulyatoru yeni dizaynda və məntiq xətası düzəldi (sağlam = geri-qaytarma ≤ 36 ay); işçi saxlama aləti bir işçinin getməsini 5 hissədə hesablayır; Sektor Nəbzi başlığı aydın; «Xüsusi xidmət» zolağı diaqnostikanın ilk addım olduğunu deyir.
- `TASK-0530` fix(security/ux): pullu AI hesabatı, köhnə üzv girişi, klik sayğacları və analitika limitsiz idi — limit + bot filtri; uydurma xəbər verən API/RSS/bülletən və DB yoxdursa uydurma xəbər göstərən səhifələr həqiqi dataya bağlandı; e-poçt təsdiq səhifəsi və «Sessiya tarixi» indi həqiqi; hər səhifədə geri düyməsi (58 → 0, panellərdə bir ortaq düymə); sistem xəritəsi yanlış həyəcanlardan təmizləndi, API-lar da saxta davranış üçün yoxlanır.
- `TASK-0529` feat/fix: WhatsApp klikinə «Kod: DK-XXXX» — telefondakı söhbəti hansı səhifədən gəldiyi ilə eşləmək olur, panel «klik edənlə necə əlaqə saxlayım» deyir; alətlərdə İnteraktiv Bələdçi (ətraf blur, xanaları göstərir, «Keç») və daha görünən «Təmizlə»; həqiqi DK logosu; WhatsApp və «KAZAN AI» düymələri hər səhifədə eyni; Sektor Nəbzi-də xəbər axını (sağda) və trend xəbərlər zolağı.
- `TASK-0528` fix: «saxta davranış» süpürgəsi — B2B «Yeni elan» indi həqiqətən saxlayır (əvvəl heç nə göndərmirdi), bildiriş ayarları yadda qalır, admin panelində xətalar «0» kimi gizlənmir, zəng düyməsi müraciətləri göstərir; 72 ölü fayl silindi. Sistem xəritəsi artıq saxta davranışı, ölü düymələri və istifadəsiz komponentləri özü tapır.
- `TASK-0527` fix(deps): Hostinger-in 8 təhlükəsizlik xəbərdarlığı bağlandı — js-yaml 5.4.1, dompurify 3.4.16, protobufjs 7.6.5; canlı asılılıqlarda açıq qalmadı.
- `TASK-0526` fix(panels): admin və müştəri panelində saxta davranışlar düzəldi — xətada uydurma faktura / elan göstərilmir, «saxlanıldı» və «şifrə dəyişdirildi» yalnız həqiqətən olanda deyilir (şifrə dəyişmə indi işləyir), admin çıxışı düzgün işləyir, funnel addımları məntiqli, «gözləyən elan» hər yerdə eyni rəqəm, müştəri panelində təkliflər öz kartında, bilinməyən panel ünvanı 404.
- `TASK-0524` fix(security) + design: girişsiz açıq olan 3 yer bağlandı — `/api/listings?scope=admin` (bütün elanları sahibin telefonu, e-poçtu və daxili qeydlərlə verirdi), `/api/telegram/post` (hər kəs botla Telegram-a mesaj yaza bilirdi), faktura OCR/PDF (pullu AI). Dizayn: B2B panel və bütün Marketinq alətləri toolkit-in v2 dilində (eyni üst bar, krem fon, Inter, geri + yol, kateqoriya); giriş / qeydiyyat / şifrə səhifələri bir v2 çərçivədə, sol üstdə dönən DK logosu.
- `TASK-0525` docs(architecture): avtomatik sistem xəritəsi — hər səhifənin dizaynı, girişi, geri düyməsi, qorumasız API-lar, eyni işi görən səhifə qrupları, bütün sənəd və araşdırmalar (`node scripts/generate-system-map.mjs` → `docs/ARCHITECTURE/SYSTEM-MAP.md`); hər işdən əvvəl oxumaq qaydası.
- `TASK-0523` fix/feat(marketinq): Marketinq Ocağı audit düzəlişləri — aylıq AI limiti indi həqiqətən sayılır (7 alət yazmırdı); ROI və reklam ROI ciro yox, «satışdan qalan pay» üzrə (başabaş ROAS göstərilir); P&L başabaşı düzgün (işçi sabit xərcdir) və P&L simulyatoru pulsuz P&L-ə birləşdi (başabaş + «Əgər belə olsa?» + USTA-da AI şərhi); yemək xərci toolkit motoruna yönləndi; KST, şikayət sayları və menyu matrisi AI yox, kodla hesablanır (Kasavana & Smith; məlumat yoxdursa AI «təxmin etmir»); şikayət cavabı kompensasiyanı yalnız sahib seçəndə vəd edir; mənbəsiz «sənaye norması», «26 səssiz müştəri», «Əhilik sitatı», «−20% / +35% Ramazan» çıxdı; sezon əmsalları orta = 1, Ramazan ilə görə; AI promptları düzgün Azərbaycan hərfləri ilə; planlanan 4 alət «Tezliklə». Birləşdirmə: ROI, Sezon, Şikayət və Restoran yoxlaması — hər biri bir səhifə, sekmələrlə (köhnə ünvanlar öz sekməsini açır). OCAQ məntiqi: KST-yə «İnsan (komanda)» qrupu, yeni pulsuz «Qonaq anketi» aləti (anket hazırla + cavabları yoxla: bal, NPS, şübhəli cavablar). /marketinq/* alət səhifələrində görünməyən başlıq düzəldi.
- `TASK-0522` fix(deps): Hostinger-in təhlükəsizlik xəbərdarlığı üzrə asılılıqlar yeniləndi — Next.js 16.4.0 (kritik açıq bağlandı), nodemailer 10, sharp 0.35.5 və keçid paketləri; canlı asılılıqlarda kritik və yüksək açıq qalmadı (qalan 1 aşağı, 3 orta — ayrıca).
- `TASK-0522` fix(header): menyu 1024 px-dən görünür (əvvəl yalnız 1280+; dar noutbukda yalnız hamburger qalırdı) — 1024–1279 arasında «Pulsuz diaqnostika» yalnız ikon; WhatsApp düyməsi ilk ekran sürüşdürüləndən sonra çıxır (hero-dakı «Pulsuz diaqnostika» üstünə minmirdi). 4 dil × 7 en ölçüldü, daşma yoxdur.

- `TASK-0521` feat(dashboard,header): admin paneldə yeni **«Bütün müraciətlər»** səhifəsi — sayta gələn hər müraciət bir siyahıda: elan sorğuları (əvvəl yalnız e-poçtla gəlirdi, paneldə siyahısı yox idi), WhatsApp / Telegram klikləri, KAZAN leadləri, franchise, OTA bələdçisi və Franchise Radar müraciətləri, bülletən abunələri. Yuxarıda hər mənbənin sayı (karta basanda yalnız o mənbə qalır), dövr seçimi (son 7 / 30 / 90 gün), ad, telefon, e-poçt və ya mətnlə axtarış; hər sətirdən mövcud səhifəyə keçid (elan, KAZAN leadləri, franchise leadləri, əlaqə kanalları). Telefonda kart görünüşü. Menyuda «Satış və Leadlər» bölməsinin birincisidir, yanında son 7 günün sayı. Yalnız admin görür; heç nə dəyişdirmir, yalnız oxuyur. **Header**: kompüterdə «Daxil ol» artıq kiçik hesab düyməsidir (ikon + «Daxil ol» ▾) — açılanda «Daxil ol» və «Üzv ol»; giriş etmiş üzv üçün avatar menyusu eynidir. Telefon menyusunun altındakı «Pulsuz diaqnostika» düyməsi çıxdı, «Elan ver» qalır.

- `TASK-0520` feat(header): sahibin rəyi «üst kısmı unutuyorsun» — saytın **header-i** artıq təsdiqlənmiş `/tanitim` başlığı ilə eynidir, telefonda da, kompüterdə də: krem zolaq, tünd kvadrat «DK» nişanı + «DK Agency», Inter şrifti; linklər Modullar ▾, Alətlər, Resurslar ▾ (Bloq, Sektor Nəbzi, İş elanları), Franchise ▾, İlanlar, Haqqımızda; sağda dil seçimi «AZ ▾», «Daxil ol» (üzv üçün avatar menyusu: İdarə Paneli, Hesabım, Elanlarım, Çıxış), «Elan ver» və qırmızı «Pulsuz diaqnostika». Köhnə **tünd göy üst zolaq çıxdı**: KAZAN AI beta xəbəri Modullar menyusunda «Beta» nişanıdır, dil və giriş header-ə keçdi, «Üzv ol» menyu panelində və giriş səhifəsindədir. Telefonda header nişan + yazı + menyu düyməsidir, menyu paneli eyni yeni görünüşdə. **Üzən KAZAN düyməsi** telefonda və planşetdə gizləndi (alt menyunun ortasında KAZAN AI var; düymə «Pulsuz üzv ol»-u və xanaları örtürdü). **«Bəs sizin rəqəminiz?»**: telefonda seçimlər iki sütunda, «Françayz» artıq kəsilmir; kompüterdə rus/ingilis dilində sığmayanda ikinci sətrə keçir; çekin üstündəki tünd yarıq kağızla eyni endədir.

- `TASK-0519` fix(mobile): sahibin sualı «neden mobilde dizayn farklı?» — telefonda səhifə yeni idi, çərçivə köhnə. **Header** telefonda və planşetdə səhifə ilə eyni krem fonda (boz yox), incə alt xətt, böyük yuvarlaq menyu düyməsi; kompüterdə dəyişmədi. **Menyu** sağdan açılan yeni paneldir: «Gəlir artımı / Xərc nəzarəti» modulları (kompüterdəki «Modullar» menyusu ilə eyni), Alətlər, Franchise, İlanlar, İş elanları, Resurslar, Haqqımızda, dil seçimi, Daxil ol / Üzv ol (üzv üçün Hesabım, Elanlarım, Çıxış), altda «Pulsuz diaqnostika» və «Elan ver»; bütün düymələr barmaqla rahat basılır (≥ 44px), keçiddə, Esc-də və boş yerə toxunanda bağlanır, açıqkən səhifə sürüşmür. **Alt menyu** yeni görünüşdə: aktiv səhifə qırmızı, KAZAN AI ortada tünd dairə. **Çərəz zolağı** telefonda bir qısa sətir + bir sıra düymə (390 px-də 67 px, əvvəl ~91 px); seçim məntiqi eyni. **Üzən WhatsApp** telefonda gizləndi (alt menyu və KAZAN var), planşet və kompüterdə qalır. «Bəs sizin rəqəminiz?» **çeki** artıq boş kağız kimi görünmür — sətirlər dərhal görünür, «çap» qısa animasiyadır; aşağıdakı bölmələr ekrana çatmamış görünməyə başlayır (uzun boş yerlər qalmır).

- `TASK-0518` fix(toolkit): sahibin 09.10 qərarları. **Açılış siyahısı**: «Sanitariya-epidemioloji rəy (SES)» maddəsi 4 dildə silindi (AQTA qeydiyyatı siyahıda artıq var: «Müraciət ASAN/KOBİA vasitəsilə verilir. Dövlət rüsumu yoxdur, müraciət pulsuzdur.»); sənədlər bölməsində «Hüquqi tələbləri hüquqşünasla dəqiqləşdirin.» qeydi; siyahı 44 → 43 iş. Köhnə yadda saxlanmış işarələrdə artıq olmayan maddə varsa sayılmır (inşaat və AQTA siyahısında «63/62» kimi rəqəm çıxmır). **İnşaat büdcəsi**: «75–150 min ₼» kimi rəqəmlər artıq fakt kimi görünmür — hər sətirdə «Ən azı / Ən çoxu» xanası (köhnə rəqəmlər başlanğıc dəyərdir), cəm və hər sətrin payı yazdıqca dəyişir, «Bu rəqəmlər nümunədir; material, məkan və ölçüyə görə arta və ya azala bilər.» qeydi, öz «Təmizlə / Geri al / Nümunəni yüklə» düymələri; rəqəmləriniz bu brauzerdə qalır. **İşçi planlayıcısı və mətbəx stansiyaları**: maaş (450/600/… ₼, 380 ₼), maaşın üstünə əlavə xərc (22%, 15%), orta çek və işçi xərci hədəfi «Hesablamadakı nümunə rəqəmlər» qutusunda dəyişdirilə bilir, eyni «nümunədir» qeydi ilə; başlanğıc dəyərlər bir yerdə saxlanır. Hesablamaya girməyən «Mətbəx sahəsi (m²)» xanası çıxarıldı (m² → işçi sayı üçün mənbəli qayda yoxdur). **Telefonda** KAZAN AI düyməsi alətin «Nəticəni aç» panelini artıq örtmür: panelin üstündə durur, panel açılanda gizlənir (WhatsApp düyməsi də). **Rəqəmlər dilə görə**: addım xərci, işçi saxlama, başabaş, qonaq evi alətlərində az/ru/tr «66,7%», en «66.7%»; food cost-da vahidlər tərcümə olundu (ru кг/л/шт, en kg/l/pcs, tr kg/lt/adet), saxlanan dəyər dəyişmir. **Üzv alətlərində sadə dil**: «Prime Cost» → «Əsas xərc (ərzaq + işçi)», «Payback müddəti» → «Qoyduğun pulun qayıtma müddəti», «Trim loss» → «Təmizləmə itkisi» (ru/tr Restoran Audit-də ingiliscə qalmış 2 sual da tərcümə olundu). **Menyu mühəndisliyi yazısı** və KAZAN AI / alətlərin daxili bilgisi: BCG, «Ulduz, At, Puzzle, İt» əvəzinə «Qoru, Qiymətini düzəlt, Tanıt, Çıxar».

- `TASK-0517` fix(toolkit): sahibin 09.10 rəyi («Sıfırla işləmir», «At/İt/Puzzle, BCG, trim loss, CAPEX… anlamadım»). **17 pulsuz alətin hamısında eyni sıfırlama**: «Təmizlə» xanaları boşaldır (yoxlama siyahılarında işarələri götürür, testlərdə cavabları silib 1-ci suala qaytarır), ekranda «Təmizləndi» yazılır və 8 saniyə «Geri al» düyməsi əvvəlki dəyərləri qaytarır; «Nümunəni yüklə» nümunə rəqəmləri doldurur. Əvvəl sıfırlaması olmayan qonaq evi, açılış siyahısı, markalaşma, mətbəx stansiyası və növbə planında da var. **Menyu matrisi**: qruplar indi əmrdir — «Qoru», «Qiymətini düzəlt», «Tanıt», «Çıxar» (heyvan adı və BCG yoxdur); «Hər porsiyadan qalan qazanc (₼) = satış qiyməti − maya dəyəri»; telefonda «120» artıq kəsilmir; mənbəsiz «20% yemək satışın 80%-i» iddiası çıxdı. **Sadə dil**: hər alətin başında «Bu alət nə edir?» və Bakı nümunəsi ilə 3 addımlı «Necə işləyir»; ingiliscə terminlər azərbaycanca izah olunur (təmizləmə itkisi, açılış xərci, zərərsiz nöqtə, əsas xərc — ərzaq + işçi, pul neçə aya çatır, qoyduğun pulun qayıtma müddəti); mətnlər 4 dildə yeniləndi, mənbəsiz rəqəmlər çıxdı və ya «nümunə» kimi yazıldı. Düzəlişlər: WhatsApp şablonlarında açar adı görünürdü (indi «[qonağın adı]»), qonaq evində «7 7 ay», OTA/otel testində franchise kitabı reklamı, P&L-də işləməyən «Hesabla» düyməsi, Menyu analitikində manatla yazılan maya dəyəri faiz kimi gedirdi (indi faizə çevrilir), bloq yazısında WhatsApp düyməsi sayılmırdı (indi lead kimi qeydə alınır), bloq müəllif kartında «DT» yerinə Doğan bəyin fotosu.

- `TASK-0516` feat(home): ana səhifədə **qurucu bloku** — Doğan bəyin real fotosu, «Doğan Tomris · Qurucu», «1986 — ildən HoReCa sahəsində» və «40 il — HoReCa təcrübəsi», qısa qeyd və KAZAN / Toolkit düymələri; «Necə işləyir» addımlarından dərhal sonra gəlir (sahib qərarı: müştəri rəqəmi yazılmır, sübut fotodur və 1986-dan sahədəki iş). «Haqqımızda» səhifəsi eyni bloku yeni görünüşdə göstərir. Ana səhifədə **üzən WhatsApp düyməsi** (solda aşağıda; KAZAN AI sağdadır) — hər klik sayılır və sahibə Telegram-da bildiriş gedir; telefonda alt menyunun, açıq olanda çərəz zolağının üstündə durur, KAZAN düyməsi də çərəz zolağını artıq örtmür. Admin paneldə seçilən **reklam yuvaları** işləyir: «home-mid» ana səhifədə xəbərlər və Bazar blokundan sonra, «blog-inline» bloq yazısının ortasında (alət kartının yanında yox); aktiv reklam yoxdursa heç nə görünmür. **Marketinq Ocağı**-nın 5 formu (KST yoxlayıcı, Marka kompası, Menyu analitiki, Müştəri persona, Şikayət analitiki) 4 dildə tam tərcümə olundu — 30 KST sualı daxil; əvvəl bəzi yazılar yalnız azərbaycanca idi; düymələr tünd qırmızıya keçdi. **Xəbər şəkilləri** artıq ölçüyə uyğun kiçildilir: `/haberler` səhifəsində şəkillər 2 450 KB → 183 KB (yerli ölçmə); şəkil açılmasa kateqoriya örtüyü göstərilir.

- `TASK-0515` fix(toolkit,mobile): 09.10 auditinin düzəlişləri və sahib qərarları. **Menyu matrisi** Kasavana & Smith qaydası ilə: populyarlıq həddi orta satışın 70%-i, marja həddi satışla çəkili orta (nümunə 100/40/30/30-da 40 satan yemək artıq «populyar»); nəticə kartında ingiliscə ad yerinə 4 dildə izah; sarı mətn oxunaqlı. **Food Cost**: trim düzgün hesablanır — 1 kq, 15%, 10 ₼ = 11,76 ₼ (əvvəl 11,50); trim 100%, porsiya 0, hədəf 0 olanda xəbərdarlıq çıxır; status istifadəçinin öz hədəfinə görədir. **Onluq rəqəm** bütün alətlərdə: «12,5» və «12.5» eynidir (əvvəl 12540 / 125 olurdu). P&L-də satış 0 olanda faiz yerinə «—» və izah, mənfi məbləğ qəbul olunmur; işçi sayı 0 → «—» (1200% yox); qonaq evi doluluğu 0–100% arasında saxlanır; mətbəx istasyonunda çek 0 → «—» («ideal» yox); delivery-də hər platformanın öz komissiyası; AQTA «risk zonası» yoxlanmamış maddələrin sayını göstərir. Mənbəsiz rəqəmlər («dünya ortalaması 60–80%, Bakıda 100–150%») çıxdı, hədlər bir yerdən gəlir və «geniş yayılmış qayda» kimi yazılır. **Mobil**: telefonda inputlar 16px (iOS böyütmür), delivery cədvəli kart görünüşündə, kiçik düymələr böyüdü, solğun mətnlər tündləşdi. **Brend qırmızısı**: ağ yazılı qırmızı düymələr (sayt, admin, B2B panel) tünd ton #D63B54-ə keçdi, #E94560 bəzək üçün qalır. **Xəbərlər**: «Son ilanlar» qutusu real elanlarla qayıtdı (elan yoxdursa görünmür); admin «manşet» seçəndə xəbərlər səhifəsində manşet slayderi çıxır; admin «top» seçəndə kart önə keçir; admin reklamı xəbər siyahısında və xəbərin altında da göstərilir. `/tanitim` Inter şriftini öz serverindən yükləyir.

- `TASK-0514` feat(inner): iç səhifələr v2 dizaynına keçdi (Doğan-ın təsdiqlədiyi maket, 09.10.2026). **Alətlər** (`/toolkit`): axtarışlı hero, Xərc / Gəlir / Açılış / Kadr tabları, «Ən çox lazım olan 3 alət» (redaksiya seçimi: Food Cost, Delivery, P&L), 17 unikal alət SVG ikonlarla (P&L bir dəfə; Personel planlayıcı və Mətbəx istasyon siyahıya əlavə olundu). Bütün alət səhifələri yeni görünüşdə: geri düyməsi, başlıq, kompüterdə yapışqan nəticə sütunu, telefonda aşağıdan açılan nəticə paneli. **Food Cost**: «Nəticəni WhatsApp-a göndər», «PDF al» (çap görünüşü, yeni paket yoxdur), «Doğan bəylə müzakirə et»; məsləhət mətnindəki mənbəsiz «90%» iddiası 4 dildə çıxarıldı. **Sektor Nəbzi**: real DB sayğacları (son 7 gün, dərc olunmuş, aktiv mənbə), şəkilsiz xəbər üçün kateqoriya örtüyü, t.me/dkagenc zolağı, WhatsApp/Telegram paylaşımı, əlaqəli alət/bloq (yalnız xəbərdə varsa). **Bloq**: seçilmiş yazı, 8 kateqoriyanın 4 tabda qruplaşması, yapışqan mündəricat, oxu müddəti söz sayından, yazıya aid alət kartı (yalnız uyğun alət varsa), müəllif kartı, KAZAN AI qutusu. **Çərəz bildirişi** nazik alt zolaq oldu (razılıq məntiqi və açarı eyni). Alət sayı hər yerdə düzəldi: «35+ alət · 17-si pulsuz» (18 deyil — P&L iki dəfə sayılırdı). Mətnlər 4 dildə.

- `TASK-0513` feat(seo): sayt linki WhatsApp/Telegram/Facebook-da yeni önizləmə ilə çıxır — krem fon, böyük «**Biz itkini tapırıq.** Siz restoranı idarə edirsiniz.» başlığı, halqalar içində real DK loqosu, «Siqnal · food cost 45% → 38% · Plan hazırdır» nümunə kartı (üstündə «Nümunə» yazılır) və alt zolaq «dkagency.com.tr · Food cost · P&L · OCAQ · KAZAN AI». Rus, ingilis və türk linkləri öz dilində şəkil göstərir; ana səhifə başlığı və açıqlaması 4 dildə yeni mesaja keçdi; `/tanitim` da eyni şəkli göstərir. AI axtarışı üçün: `llms.txt` cari məhsulu təsvir edir (modullar və statusları, 18 alət, OCAQ, KAZAN AI beta, Sektor Nəbzi 40+ lent / 6 saatdan bir / Telegram təsdiqi, t.me/dkagenc, əlaqə), şirkət kartında sosial hesablar və WhatsApp, ana səhifədə xidmətlər siyahısı (yalnız səhifədəki mətnlərdən), `robots.txt` ChatGPT/Claude/Perplexity/Gemini botlarını açıq dəvət edir, sitemap-a `/tanitim` əlavə olundu. **Əlaqə səhifəsi** yeni görünüşdə: WhatsApp əsas kanal (tünd kart), KAZAN AI (beta), Telegram kanalı («Kanala abunə ol», t.me/dkagenc), təmiz ikonlar, iş saatları sətri; 4 dildə.

- `TASK-0511` feat(telegram): yeni açıq kanal **t.me/dkagenc** («DkAgency Sektör Nabzı») — Telegram-da təsdiqlənən hər xəbər avtomatik kanala da düşür (şəkil + qısa xülasə + link; toplu təsdiq kanalı doldurmasın deyə yalnız tək-tək təsdiqdə). Saytdakı bütün Telegram linkləri kanala çevrildi: köhnə `t.me/dkagency` bizə aid deyildi (yad kanal). Alt CTA-dakı vədlər düzəldi: «24/7», «eksklüziv investisiya», «limitsiz giriş», «ödənişsiz ilk konsultasiya» çıxdı; yerinə 18 pulsuz alət, KAZAN AI (beta), pulsuz diaqnostika, Sektor Nəbzi kanalı.

- `TASK-0512` feat(home): ana səhifə `/tanitim` v2 dizaynına keçdi — krem fon, «Biz itkini tapırıq. Siz restoranı idarə edirsiniz.» başlığı, telefonda «Sabahınız xeyir» təsdiq kartları, fakt zolağı (40 il · 18 alət · 10+ filial OCAQ · 4 dil), KAZAN AI mərkəzli ekosistem halqası, Xərc / Gəlir modul tabları (Food cost, Delivery komissiyası, OCAQ, Menyu matrisi — Canlı; KAZAN AI — Beta; hər birində «siqnal → addım» kartı və dayandırma düyməsi), «Tapırıq · Göstəririk · Qururuq · İzləyirik» addım xətti. Header-də «Modullar» mega menyusu (Gəlir artımı / Xərc nəzarəti; telefonda sadə siyahı). Xəbərlər, B2B elanlar, AI hazırlıq testi, alətlər, bloq və qalan bölmələr yerində qalır. Mətnlər 4 dildə; nümunə ekranlarda «Nümunə məlumat» yazılır; hərəkət azaldılması (reduced motion) dəstəklənir.
- `TASK-0512` (2) feat(home): sahibin yeni bölmə ardıcıllığı — telefon hero → **«Bəs sizin rəqəminiz?»** (çek + öz rəqəm kalkulyatoru v2 görünüşündə: krem/ağ kartlar, perforasiyalı kağız çek, «Qalan» böyük yaşıl/qırmızı rəqəm və sayma animasiyası, «Kim sən?» seçimi pill tablarda) → faktlar → xəbərlər + B2B elanlar → ekosistem → modullar → addımlar (konsaltinq şəkli başlığın yanında) → alətlər → AI testi → mərhələ → reklam → yeni **sürətli keçid** zolağı (KAZAN AI beta · Toolkit 18 alət · OCAQ WhatsApp) → qoşul. Köhnə «Necə işləyir» bloku çıxarıldı (StepsTimeline əvəz edir). Hero düymələri kiçildi (52px).
- `TASK-0512` (3) feat(home): sahib rəyi (08.10, «səhifə ekrana sığmır, köhnə bölmələr çox bəlli») — hero 1280×800-də header ilə birlikdə bir ekrana sığır (başlıq kiçildi, telefon 280×540), telefonda bütün kartlar təsdiqlənəndə «Hamısı təsdiqləndi» kartı. **Sektor Nəbzi** v2: aparıcı xəbər + 3 yan xəbər, şəkli olmayan xəbərə kateqoriya rəngli örtük (ikon + mənbə adı), bülleten zolağı. B2B elanlar → **Bazar** bloku (6 kateqoriya ikonlu kafel, «Bütün elanlar» + «Elan ver»). AI hazırlıq testi, Bloq (3 yazı, oxu müddəti) və Qoşul bölməsi (tünd kart) v2 görünüşündə. «Bəs sizin rəqəminiz?»: seçim pill-ləri bir sətirdə, başlanğıc alətləri ikon + «Nəticə» işarəsi ilə sol kartın içində, altında «Qeydiyyatsız hesablama · Rəqəmlər brauzerinizdə qalır» və WhatsApp. Ana səhifədən çıxarıldı (fayllar qalır): alətlər vitrini və «Sən hansı mərhələdəsən?» (təkrar idi), elan lövhəsi (dərc olunmuş elan yoxdur — boş görünürdü). Mətnlər 4 dildə; 1280-də səhifə 12 396 → 9 376 px.

- `TASK-0511` feat(telegram): sahibə Telegram bildirişləri — yeni lead (əlaqə/WhatsApp-Telegram klik, OTA bələdçisi, Franchise Radar, KAZAN AI), bülleten abunəsi və yeni üzv dərhal gəlir; «WhatsApp-da yaz» və «Paneldə aç» düymələri. `/api/leads/whatsapp` hər kliki sayır (yönləndirmə yenə dərhal). Yeni B2B elan ✅ Təsdiqlə / ❌ Rədd et düymələri ilə gəlir (admin paneldəki eyni status qaydası). Həftəlik xülasə endpoint-i `/api/cron/weekly-telegram` (CRON_SECRET) əlavə olundu; zamanlama xarici cron-dadır.

- `TASK-0509` feat(tanitim): satış üçün tanıtım səhifəsi — `dkagency.com.tr/tanitim`, Kutlerri.ai üslubunda yenidən quruldu: «Bu ay pul hara getdi?» başlığı, Xərc / Gəlir tabları (Food cost, Delivery komissiyası, OCAQ, Menyu matrisi — Canlı; KAZAN AI — Beta), hər modulda «siqnal → addım» canlı kartı, 3 addımlı iş axını, canlı food cost kalkulyatoru, pulsuz alətlər / xüsusi xidmət bölməsi, Qurucu bölməsi və WhatsApp ilə pulsuz diaqnostika. Bütün nümunə ekranlarda «Nümunə məlumat» yazılır; mənbəsiz rəqəm yoxdur. Ana səhifə dəyişmədi.

- `TASK-0508` fix(ci): avtomatik yoxlama (`dk:validate`) 29 sentyabrdan bəri brauzer testlərini əslində işlətmirdi və server yoxlamalarını başqa layihənin serverinə qarşı edə bilirdi — indi öz DK serverini qaldırır, 52 smoke testi həqiqətən işləyir (34 keçdi, 18 açar olmadığı üçün atlandı, 0 xəta); Node test skriptləri ayrıca yoxlanır; yoxlama artıq `package-lock.json`-u dəyişmir.

- `TASK-0510` fix(seo): sayt linki WhatsApp/Telegram-da paylaşılanda yeni önizləmə — real DK loqosu, düzgün yüklənən şriftlər (Playfair başlıq), «HoReCa İdarəetmə, KAZAN AI & Biznes Ekosistemi» başlığı və KAZAN AI · 18+ Alət · Ekspert Bloq · Sektor Nəbzi nişanları; başlıq və açıqlama 4 dildə yeniləndi.

- `TASK-0507` feat(b2b-panel): üzv portalında «Bu bölmə hazırlanır» yazan 3 səhifə işləyir — **Gələn təkliflər** (elanlarınıza maraq göstərənlər, zəng/WhatsApp/e-poçt düymələri), **Bildirişlər** (elan yayımlandı / rədd edildi və səbəbi / yoxlanılır, yeni təklif), **Dəstək** (WhatsApp, Telegram, KAZAN AI və tez-tez verilən suallar); 4 dildə.

- `TASK-0505` feat(marketinq-ocagi): «Yaxında» alət kartlarında «Hazır olanda xəbər ver» düyməsi — üzvün marağı qeydə alınır (bir üzv bir alət üçün bir dəfə sayılır), admin həmin kartda neçə üzvün gözlədiyini görür; 4 dildə.

- `TASK-0506` fix(b2b-panel): üzv portalı telefonda açılır — əvvəl sol menyu 390px ekranın 288px-ni həmişə tuturdu, məzmun ~100px zolağa sıxışırdı; indi telefonda menyu gizlidir, üst bardakı ☰ düyməsi ilə açılır, səhifə keçəndə və Esc ilə bağlanır. Masaüstü dəyişmədi.

- `TASK-0504` chore(ci): GitHub Actions dəqiqələrinə qənaət — eyni budağa yeni push gələndə köhnə yoxlama dayanır; yalnız sənəd/məzmun dəyişən PR-da build edilmir (yoxlama yenə yaşıl olur, avtomatik merge işləyir); hər işin vaxt limiti var (ilişib qalan iş 6 saat yemir).

- `TASK-0503` fix(ai): KAZAN AI-nin ehtiyat Claude modeli `claude-sonnet-5-5`-ə keçdi (əvvəl `claude-sonnet-4-6`); düşünmə rejimi söndürülür ki, qısa cavablar boş qayıtmasın; Claude sorğunu təhlükəsizlik səbəbi ilə rədd edəndə bu artıq boş cavab kimi yox, aydın xəta kimi qaytarılır; söhbət tarixçəsi `assistant` ilə başlaya/bitə bilmir (5.x-də 400 xətası). `claude-sonnet-4-5` (2026-11-30 bağlanır) siyahıdan çıxdı.

- `TASK-0502` feat(home): ana səhifədə işləməyən «Müraciət et» formu WhatsApp və Telegram düymələri ilə əvəz olundu (hər klik qeydə alınır, admin-ə e-poçt gedir); hero-da «Sualınız var? WhatsApp-a yazın» linki; OCAQ kartı real məhsulu təsvir edir (çoxfilialı əməliyyat paneli, 10+ filial) və admin girişinə deyil, WhatsApp-a aparır; alət sayı hər yerdə 18 (əvvəl 10/11); kart linkləri seçilmiş dildə qalır.

- `TASK-0501` feat(home): ana səhifədə "Sektordan ən son yeniliklər" (xəbərlər) və B2B elanlar bölməsi hero-dan dərhal sonra; qalan bölmələr eyni ardıcıllıqla aşağı.

- `TASK-0498` feat(supply): admin panelində yeni **Təchizatçılar** bölməsi — WhatsApp HoReCa qruplarının ixracından təchizatçı bazası və alıcı tələbləri ("kimdə var?"); son 1/3/6/12 ayı təhlil edib idxal etmək, kateqoriya/status/aktivlik filtrləri, telefonla zəng/kopyala, status və açıq kataloq razılığı, qeyd, CSV; hər tələbin yanında «Uyğun təchizatçılar». Məlumat şəxsidir — yalnız admin görür, xarici AI-ya göndərilmir. Canlıda işləməsi üçün `npm run db:migrate` lazımdır.

- `TASK-0500` fix(telegram): "WhatsApp-dan elan" səhifəsində "Botu qoş / yoxla" düyməsi; `/api/telegram/setup` artıq təkrar çağırışda "Too Many Requests" vermir (əvvəl yoxlayır, lazım olsa 1 dəfə yenidən cəhd edir) və botun mesajları dinlədiyini göstərir.

- `TASK-0499` fix(security): `GET /api/listings/[id]` artıq maraqlanan alıcıların ad/telefon/e-poçtunu (leads), rəy qeydlərini və qaralama elanları hamıya qaytarmır — tam məlumat yalnız admin və elan sahibinə; digərlərinə yalnız vitrindəki elan, şəxsi məlumatsız.

- `TASK-0497` feat(listings): «WhatsApp-dan əlavə et» — qruplardakı devir/franchise/icarə/ekipman elanlarını yapışdırın, AI qaralama hazırlayır, siz yoxlayıb təsdiqləyirsiniz (heç nə avtomatik yayımlanmır, elan sahibinin telefonu saytda görünmür); eyni mətni Telegram botuna forward etmək də qaralama yaradır; elan səhifəsində «WhatsApp-da paylaş» düyməsi 4 dildə.

- `TASK-0496` feat(header): menyuya "İş elanları" (RU Вакансии, EN Jobs, TR İş ilanları) əlavə edildi; masaüstü menyu artıq 1280px-dən başlayır (1024px-də RU/EN etiketləri iki sətrə düşürdü, indi hamburger menyu).

- `TASK-0495` feat(jobs): yeni «İş elanları» səhifəsi (`/is-elanlari`, AZ/RU/EN/TR) — HoReCa vakansiyaları tərəfdaş akademiya TQTA-dan avtomatik gəlir; sahə və şəhər filtri; «Müraciət et» TQTA-da elanın səhifəsini açır; işəgötürənlər üçün «İşçi lazımdır?» bloku (TQTA-da pulsuz elan); elanlar səhifəsindən link; KAZAN AI kadr sualında bu səhifəni və işəgötürən linkini göstərir.

- `TASK-0494` fix(news): Azərbaycan xəbərləri artıq keçir — 8 yeni AZ mənbə (Baku.ws, Media.az, Vesti.az, Day.Az, Qafqazinfo, Zerkalo, Haqqin, Minval), AZ xəbərləri üçün 14 günlük pəncərə, 30 yerdən 10-u AZ üçün ayrılıb, sintezdə AZ prioriteti, RU/AZ qastronomiya terminləri, kriminal başlıq filtri; "Agentliyi/agentlikləri" artıq səhvən bloklanmır; xəbər axını gündə 4 dəfə.

- `TASK-0493` fix(news-admin): toplu silmə dərc olunmuş (approved) xəbərləri artıq default olaraq ötürür — onları silmək üçün ayrıca təsdiq lazımdır (həm UI, həm server); seçim tab/səhifə dəyişəndə dərhal sıfırlanır, yüklənərkən checkbox-lar kilidlidir.

- `TASK-0490` feat(news-admin): xəbər idarə paneli sürətləndi (səhifədə 50 xəbər, 1.86 MB → 33 KB); çoxlu xəbəri bir dəfəyə seçib silmək/təsdiqləmək/rədd etmək; Manşet/Top/Gündəm/Foto/Video nişanları və "Vitrində" filtri; köhnə manşetlər artıq vitrində ilişib qalmır (7 gün qaydası); "Mənbə yoxdur" əvəzinə real mənbə; əməliyyat düymələri kəsilmir; tərcümə düyməsi 504 vermir (paralel tərcümə, 16.7 s → 2.5 s).

- `TASK-0491` feat(news): Azərbaycan xəbərləri artıq filtrdən keçir — "restoranlarında", "İCTİMAİ İAŞƏ", "şadlıq sarayları" kimi AZ/TR formaları tanınır; Trend turizm (AZ/RU/EN), AZERTAC iqtisadiyyat, Musavat, Modern.az, Turizm Gazetesi və başqa 11 lent qoşuldu; RSS xəbərləri şəkli ilə gəlir; şəkilsiz təsdiqli xəbərlər üçün og:image doldurma skripti.

- `TASK-0492` feat(news): Sektor Nəbzi xəbərləri artıq sabit 6 bölməli şablonla yox, jurnalist üslubunda yazılır; ikinci "redaktor" mərhələsi hər faktı mənbə ilə yoxlayır, dili düzəldir, köhnə və kənar xəbərləri rədd edir; redaktor qeydi Telegram təsdiq mesajında görünür; növbədə ən uyğun son 14 günlük xəbərlər birinci işlənir.

- `TASK-0489` feat(news): Instagram/Facebook üçün xəbər kartı — `/api/news/card/{id}` təsdiqlənmiş xəbərdən 1080×1350 PNG yaradır (ağ "B" dizaynı, DK loqosu, kateqoriya, başlıq, qısa xülasə; AZ/RU/EN/TR).

- `TASK-0488` fix(news): DeepSeek xəbər sintezində "[parse] Invalid JSON" xətaları — `deepseek-v4-flash` düşünmə (reasoning) token-ları bütün limiti yeyirdi; düşünmə söndürüldü: 8/8 etibarlı JSON, ~3 dəfə az token.

- `TASK-0487` feat(kazan-ai): KAZAN artıq saytın real məzmununu bilir — 37 bloq yazısı, 18 toolkit aləti və son 30 günün təsdiqlənmiş xəbərləri linkləri ilə; suala ən uyğun 2 yazının xülasəsi + mətn parçası cavaba qoşulur; uydurma başlıq/link qadağası; cavab artıq yarımçıq kəsilmir; ikiqat (uydurma) Əhilik sitatı aradan qaldırıldı.

- `TASK-0486` feat(dashboard): xəbərlər, elanlar, KAZAN/franchise leadləri, əlaqə izləmə, profil onayı və reklamlar səhifələri yeni OCAQ v2 üslubunda (yalnız görünüş; təsdiq/rədd axınları eyni).

- `TASK-0484` fix(dashboard): "Qərar gözləyir" yalnız son 14 günü göstərir (köhnə zibil və admin-in öz profili çıxdı, markdown təmizləndi); blog idarə səhifəsi yeni üslubda.

- `TASK-0483` feat(dashboard): OCAQ v2 — təmiz, açıq panel: "Qərar gözləyir" önə, real qrafiklər (müraciətlər, mənbələr, istifadəçilər, xəbərlər); istifadəçilər səhifəsi yeni dizaynda; dil menyusu artıq menyu və məzmunu eyni dildə göstərir.

- `TASK-0482` fix(news): DeepSeek dünya HoReCa/AI xəbərlərini artıq rədd etmir (aydın uyğunluq meyarı); hər analizə "Bu həftə 1 addım" bölməsi; cavab kəsilməsi və JSON xətaları düzəldi.

- `TASK-0481` fix(news): RSS addımı bitəndən sonra asılı qalıb xəbər axınını ləğv etdirirdi — düzəldi (açıq çıxış, job limiti 20 dəq).

- `TASK-0480` feat(news): 25 yoxlanmış ticarət və regional RSS mənbəyi (Skift AI, Restaurant/Hotel Dive, Hospitality Net, Restaurant/Hotel Technology News, Turizm Güncel, Report.az, Trend…) xəbər axınına qoşuldu — eyni filtr, DeepSeek analizi və Telegram təsdiqi; köhnə JSON botunun gündəlik cədvəli söndürüldü.

- `TASK-0479` chore(news): xəbər axınının log-unda filtrin qəbul və rədd etdiyi başlıqlar ballarla görünür (filtr tənzimi üçün).

- `TASK-0478` feat(news): xəbər kapsamı — kriket/OPEC/kripto/əmlak kimi mövzu xaricləri süzülür, AI və HoReCa texnologiya xəbərləri axtarılır və "Texnologiya"ya düşür, rus dili əlavə olundu; yeni xəbər ünvanlarında AZ/TR hərfləri itmir; xəbər schema-sında müəllif DK Agency.

- `TASK-0476` fix(news): DeepSeek xəbər sintezi ilişib qalırdı — zəif siqnallar artıq "unpublishable" işarələnir (hər run-da təkrarlanmır), `seo_description` 160 simvolu aşmır, təzə xəbərlər əvvəl emal olunur.

- `TASK-0475` feat(seo): şirkət (Organization + ProfessionalService: hüquqi ad, VÖEN, 2010, ünvan, e-poçt, iş saatları) və qurucu (Person) schema-sı; /haqqimizda AboutPage JSON-LD 4 dildə; "10+ il" → "40 il"; llms.txt-ə "Faktlar" bölməsi.

- `TASK-0473` chore(ci): həftəlik STATE snapshot artıq `main`-ə birbaşa push etmir (ruleset bağlayırdı) — `bot/state-*` PR açır, yalnız `docs/STATE.md` dəyişirsə avtomatik merge olur.

- `TASK-0477` feat(news): DeepSeek-in yazdığı xəbərlər Telegram-a ✅ Yayınla / ❌ Rədd et düymələri ilə gəlir; düymə saytda dərhal yayınlayır (tərcümə + alət uyğunlaşdırma daxil) və ya rədd edir.

- `TASK-0474` fix(seo): JSON-LD/canonical-da `/undefined/` URL-ləri düzəldi; RU/EN/TR bloq başlıqları tərcümədə; login/e-poçt/placeholder səhifələri `noindex`; robots.txt şəxsi bölmələri bağlayır; sitemap təmizləndi (+ addim-xerci, elan detalları); `/listings` `/xeberler` `/about` `/contact` `/news` daimi (308) redirect.

- `TASK-0472` fix(i18n): otel/OTA/qonaq evi alətləri RU/EN/TR-də tərcümə olundu; `/uzvluk`-dan ictimai dev qeydləri çıxarıldı (real üzvlük səhifəsi, 4 dil), `/docs/member-env-checklist` silindi; ana səhifə elan lövhəsi uydurma elanlar əvəzinə real elanları göstərir; Şədd Rozeti, e-poçt təsdiqi/seçimləri, "tezliklə" səhifəsi (forma real API-yə bağlandı) 4 dildə; `/news` → `/haberler`; razılıq mətnləri Azərbaycan «Fərdi məlumatlar haqqında» Qanununa əsaslanır (Türkiyədən müraciət üçün həmçinin KVKK).

- `TASK-0471` fix(ui): AZ sayt artıq cihaz dilinə görə rus/türk dilinə keçmir (dil yalnız menyudan); AZ-da `/privacy` `/terms` `/cookies` 404-ü və 8 başqa çatışmayan root mirror düzəldi; RU/EN/TR-də footer AZ çıxırdı; footer mobil (alt menü altında qalmır, 2 sütun, 4 dil); `/ru/about` locale-i saxlayır; food-cost/menu-matrix/delivery-calc mobil üfüqi scroll; KAZAN düyməsi alt menünü örtmür.

- `TASK-0470` chore(githooks): `githooks/*` faylları icra icazəli (`100755`) — pre-commit / commit-msg / pre-push artıq hər klon və worktree-də işləyir.

- `TASK-0469` feat(home): ana səhifənin yeni hero-su — "Siz kimsiniz?" seqment seçimi, çap olunan nümunə çek, canlı food cost hesablayıcısı (itki manatla) və seqmentə görə 3 başlanğıc aləti; 4 dil, mobil, `prefers-reduced-motion`.

- `TASK-0468` fix(i18n): `/haqqimizda` kurucu bölməsinin AZ başlığı "Quranımızdan" → "Qurucumuzdan" düzəldildi.

- `TASK-0467` feat(ui): kurucu fotosu — `/haqqimizda` kurucu bölməsində kitab ikonu və blog/xəbər/GuruBox-dakı "DT" placeholder-ları Doğan Tomris fotosu ilə əvəzləndi (ortaq `FounderAvatar`). Başqa müəllifdə öz baş hərfləri göstərilir.

- `TASK-0466` chore(news): RSS botu artıq `main`-ə push etmir, gündəlik PR açır; PR yalnız `lib/data/pendingNews.json`-u dəyişdiyi üçün CI yaşıl olanda avtomatik merge olur. `NEWS_BOT_TOKEN` secret lazımdır.

- `TASK-0465` docs: L-059 (bot-un `main` commit-i = ayrıca Hostinger deploy); auto-merge axınının ilk testi.

- `TASK-0464` chore(ci): PR axını — məzmun PR-ları (docs/content/decision-log/jurnallar) CI yaşıl olanda avtomatik merge (`auto-merge-content.yml`, Doğan "Allow auto-merge" açır); STATE snapshot hər main push-unda yox, həftədə bir (bot commit-i ikinci Hostinger deploy-u tetikləyirdi); CI və snapshot Node 20 → 22 (`.nvmrc`/`engines` ilə uyğun); CODEOWNERS `@dotom` → `@DTOMRIS`. Saytın koduna toxunulmayıb.

- SESSION 2026-07-16/17: onboarding dead-end + tool-link repair (0419), mobile onboarding polish (0420), member visibility fix + backfill (0421), blog crash fix + slug_redirects table (0422), blog mobile overflow (0423), mobile blog menu + 40% paywall off + carousel counter (0424), homepage real news (0425). All merged, CI-green; deploy build failure diagnosed as platform infra (not code) and resolved on retry.
- `TASK-0425` fix(home): homepage "Sektordan ən son yeniliklər" section now shows real approved news from GET /api/news and links each card to /haberler/<slug>, replacing hardcoded placeholder NEWS_ITEMS. Design unchanged.
- `TASK-0424` fix(ui): mobile menu top-level Blog link; 40% paywall disabled (everyone reads full blog+news, PAYWALL_ENABLED flag); MansetVitrin carousel counter no longer wraps on mobile.
- `TASK-0423` fix(blog): mobile horizontal overflow — blog article bodies scrolled sideways on phones; added overflow-wrap/word-break to .blog-content + break-words on p/a renderers. body overflow-x-hidden was only masking it (leaks on iOS Safari). 4-line diff.
- `TASK-0422` fix(blog): all blog detail pages crashed ("xəta baş verdi") because getSlugRedirect (slug_redirects) and the guru_boxes query lacked try/catch — a missing table (unrun migration) threw and crashed every post's detail page. Both wrapped defensively (ads-repo "never throw" pattern); operator applies migrations 0015/0016 on prod to restore redirects/boxes.
- `TASK-0421` fix(auth): registered members were invisible in admin panel (admin reads member_profiles, register only wrote users). Register now also creates a member_profiles row (onConflictDoNothing, non-blocking); confirm syncs member_profiles.email_verified. One-time Neon backfill SQL in task card for existing users. No schema change.
- `TASK-0420` fix(onboarding): modal mobile polish — responsive padding, ≥44px tap targets (min-h-11), WCAG contrast bumps on OnboardingModal; className-only, no design/logic change; selected-first reorder deliberately skipped.
- `TASK-0419` fix(onboarding): onboarding dead-end → in-modal Step 2 result screen; removed 5 route-less tool slugs from `PRIORITY_TOOL_MAP` (fixed live 404s in RecommendationWidget + nudge); recovered Complaint Analysis tool via `getToolRoute()` resolver (PROTECTED config untouched); gap priority coming-soon + notify card; 4-language `onboarding.result.*`.

## [TASK-0418] feat(ui): UX navigation restructuring, homepage streamlining & mobile bottom nav - 2026-06-28

### Added
- Added `MobileBottomNav` component providing an app-like bottom navigation bar on mobile viewports (`<lg`) with direct links to Home, Tools, KAZAN AI, Listings, and Profile.
- Added `DeviceLanguageDetector` client component to automatically detect browser/phone language (`az`, `tr`, `ru`, `en`) on first visit and direct users to their native locale.
- Added `DoganNote` (Kurucu Məktubu) and `AhilikValues` sections to the `/haqqimizda` (About Us) page.

### Changed
- Streamlined top navigation header (`Header.tsx`) into 4 macro hubs: Alətlər & Həllər ▾, İlanlar, Resurslar ▾ (Blog + News), and Haqqımızda.
- Dynamically hidden "İdarə Paneli" from top header for anonymous guest visitors.
- Removed `DoganNote` and `AhilikValues` from homepage (`page.tsx`) to focus on conversion and action, and improved section background visual rhythm.

### Fixed
- Raised muted `text-slate-400/300` labels on light backgrounds to `text-slate-600` across 19 tool files + the shared `LikertScale` (unselected star `slate-300→400`, question badge `slate-400→500`). Verified per-occurrence to skip dark surfaces (DK-advice cards, process boxes), icon-only lucide buttons, and `slate-500`+ which already passes AA.
- 88 lines, all pure 1:1 contrast-class swaps (no logic/number changes); build + lint pass.

## [TASK-0412] fix(toolkit): locale thousand separators in 4 more financial tools - 2026-06-19

### Fixed
- Applied the basabas number-format pass to the remaining tools flagged by a 3-agent audit: delivery-calc (monthly net), menu-matrix (avg sales), yemek-xerci (central `money()` helper → covers whole tool), menyu-analitigi (monthly profit). Locale-aware separators + finite guards; percentages untouched.
- Audit also surfaced ~16 contrast spots (LikertScale `text-slate-300`, muted stat labels) — tracked for a separate focused WCAG sweep, not in this PR.

## [TASK-0411] fix(finance): basabas number format + EBITDA band + runway - 2026-06-19

### Fixed
- All manat figures now render with locale-aware thousand separators via a `fmt0` helper (az `239.804`, ru `239 804`, en `239,804`, tr `239.804`) — 24 sites across the page and the downloadable HTML report; percentages untouched.
- EBITDA benchmark green band capped at 30, so a healthy ~49% margin fell through to `red` ("Zəif"). Raised green `max` 30→1000 → high margins now show green/"Güclü".
- `runwayMonths` could display negative months when budget < opening investment; floored at 0 to match `cashRunwayMonths`.

### Verification
- 0 TS / 0 lint errors; deterministic band + format checks pass; mobile layout (studio `lg:grid-cols`, input `sm:` grids) stacks without overflow.

## [TASK-0409] feat(finance): branch-opening financial engine on basabas - 2026-06-18

### Added
- New deterministic branch-opening engine layered onto the existing `/toolkit/basabas` tool (no parallel route): CAPEX build-up, Azerbaijan tax constants (simplified 8/4%, profit 20%, lease 14%, social 24.5%), ramp-up loss, working capital, funding gap, runway, payback, three scenarios (base/conservative/optimistic), and benchmark flags.
- Six format presets (fastFood/coffee/bar/cafe/lounge/fineDining) and four-language labels with full key parity.

### Fixed
- Profit tax was applied to revenue instead of profit (`netProfit` and both scenarios) — corrected to `max(0, EBITDA) × 20%`, which restores finite payback in thin-margin cases.
- EBITDA benchmark compared an absolute manat value against a percentage band (always flagged red) — now uses EBITDA margin %.
- `taxBurden` double-counted simplified turnover tax and general profit tax — now a single regime: profit tax + lease tax + social contribution.

### Verification
- New files: 0 TS errors, 0 lint errors; i18n key parity intact; deterministic numeric replay confirms sane figures. Route smoke deferred to the commit step (needs dev server).

## [TASK-0406] feat(finance): cross-sector viability and working-capital report - 2026-06-13

### Added
- Extended the existing `/toolkit/basabas` tool for cafe, restaurant, hotel, retail, and service planning without creating a parallel UI.
- Added deterministic budget, break-even, daily demand, working-capital, funding-gap, runway, payback, verdict, and sensitivity calculations.
- Added a downloadable mobile single-file HTML report and four-language labels.
- Reused the existing toolkit insight action with a grounded cross-sector financial prompt; all report numbers remain deterministic.

### Verification
- Production build, focused lint, and deterministic cafe/hotel/service smoke checks passed.
- Mobile E2E coverage was added; its final rerun after accessibility label fixes was deferred to avoid another heavy local browser run.

## [TASK-0319] fix(news): detail + listing UX — 4 fixes - 2026-06-13

### Fixed
- **Summary raw markdown**: `### Nə baş verdi` was shown as plain text in detail page summary. Added `stripMarkdown()` to clean summary display.
- **Synthesis headings**: Updated DeepSeek prompt to write flowing paragraphs instead of markdown headings (`###`). Existing articles cleaned via stripMarkdown at render time.
- **Empty related sidebar**: Related articles now include `translated` + `approved` status, filling the sidebar even when few articles are approved.
- **Slider missing on page 2+**: Vitrin slider (MansetVitrin) now shows on all pages via dedicated `getVitrinNewsArticles()` query instead of slicing from page results.

## [TASK-0305] fix(news): make detail query compatible with pending DB migration - 2026-06-12

### Fixed
- Public `/haberler/[slug]` pages no longer fail when production Neon lacks `related_toolkits` and `related_blog_slug`.
- The detail query now reads optional fields through `to_jsonb(news_articles)`, returning empty/null before migration and real values after migration.
- Added idempotent migration `drizzle/0017_add_news_related_columns.sql`.
- Added `/favicon.ico` redirect to the existing `/icon.png` asset.

### Root Cause Proof
- Live news list returned `200` while multiple live detail routes returned `500`.
- Production-shaped Neon schema inspection showed both optional columns were absent.
- The corrected repository query successfully loaded the affected Subway article and returned `relatedToolkits: []` against the same schema.
- Production build and DK validator both pass; validator verdict is 8/8.

## [TASK-0304] feat(news): shared full-page editor for existing articles - 2026-06-12

### Changed
- Replaced the incomplete news-list edit modal with `/dashboard/xeberler/[id]` and its locale mirror.
- Reused `NewsEditorForm` for create and edit; existing articles load all four locales, SEO, source, date, status flags, type, and cover data into the same editor.
- Added PATCH round-trip support for slug, publication date, source fields, news type, Telegram flag, and logo overlay.
- Added cover image add/replace/remove and article delete actions to the edit page.
- Applied the same admin-plan guard to the server-rendered edit page as the news admin API.
- Preserved manual-news source markers when an editor saves an empty visible source field.

### Verification
- `npm run lint`: PASS with pre-existing warnings only.
- Production build: PASS; root and locale `/dashboard/xeberler/[id]` routes registered.
- Local production smoke: root edit route `307` to login, locale route `307` to root mirror, and unauthenticated admin GET/PATCH/DELETE all `403`.
- DK validator: PASS 8/8 via Git Bash.

## [TASK-0257] fix(blog): robust slug lookup and capital 'İ' slugification fix (P0 404) — 2026-06-10

### Fixed
- Fixed 404 error on franchise blog details page by implementing robust slug queries in `lib/db/blog-repository.ts` (`getBlogPostDetail`, `getBlogPostRaw`, `updateBlogPostInDb`, `archiveBlogPostInDb`, `translateBlogPostBySlug`). If a query is made for either the canonical or legacy/un-slugified slug (such as with spaces/colons), the repository checks all variants and returns the correct post.
- Fixed the capital letter 'İ' lowercasing issue in `slugify` (in `BlogEditorForm.tsx`, `NewsEditorForm.tsx`, `rss-pipeline.ts`, and `fetch-news.mjs`) where "Süni İntellekt" was converted to "suni-i-ntellekt" (due to Combining Dot U+0307 above) instead of "suni-intellekt". The function now replaces `İ`/`I`/`ı` with `i` and strips U+0307 before lowercasing.
- Fixed potential undefined locale crash in `app/[locale]/blog/[slug]/page.tsx` (`generateMetadata` and `BlogDetailPage`) on prefix-less root routes.

## [TASK-0206] fix(marketinq): root mirrors for default-locale tool routes (P0 404) — 2026-06-07

### Fixed
- Bütün 11 Marketinq Aləti detal səhifəsi default-locale (az, prefix-siz) URL-də 404 verirdi (`/marketinq/menyu-analitik` və s.) — yalnız `/az/...` işləyirdi. Səbəb: `app/[locale]/marketinq/<slug>/` var idi, amma root mirror (`app/marketinq/<slug>/`) yox idi (L-038).
- 11 root mirror əlavə olundu (`app/marketinq/<slug>/page.tsx` → `@/app/[locale]/marketinq/<slug>/page` re-export): lokasyon-analiz, menyu-analitik, musteri-persona, pl-simulyatoru, reklam-roi, restoran-audit, roi-kalkulator, sezon-analitikasi, sikayat-analizi, sosial-metrik, trend-analiz.
- Doğrulama: prefix-siz route-lar artıq 307 (auth redirect) verir, 404 yox; naməlum slug hələ 404.

### Note
- Giriş etmiş üzv tool-a çatacaq; tier kifayət etmirsə "KALFA upgrade" paneli görünür (gating — ayrı məsələ, 404 deyil).

## [TASK-0205] content(blog): add blog-026, blog-027 and blog-028 — 2026-06-07

### Added
- Blog-026: "Servis Haqqı: Kimin Pulu və Necə Paylanmalıdır?" (`/blog/servis-haqqi-kimin-pulu-nece-paylanmalidir`) and cover image `/images/blog-26.png`.
- Blog-027: "Orta Çeki Necə Böyüdürsən? Satma — Sual Ver, Ehtiyacı Tap" (`/blog/orta-cek-acik-suallar-ehtiyac`) and cover image `/images/blog-27.png`.
- Blog-028: "Müştəri Həmişə Haqlıdır? Şikayət — Sistem Diaqnostikasıdır" (`/blog/musteri-her-zaman-haqli-sikayet`) and cover image `/images/blog-28.png`.

## [TASK-0231] feat(toolkit): Mətbəx İstasyon Kalkulyatoru (QSR / Fast Food) — 2026-06-06

### Added
- `/toolkit/metbex-istasyon` — menyu SKU sayına görə istasyon sayı + kadrolar (fast food, QSR burger/pizza, dark kitchen, catering)
- Calc engine (client-side): SKU→istasyon (2/3/4/6), fiş+kanal bazlı baza/peak/axşam kadro, shift leader (200+ fiş), istasyon xəritəsi (isti/soyuq), əmək faizi — QSROnline/araşdırma formulları
- `components/marketinq-ocagi/metbex-istasyon/MetbexIstasyonPage.tsx` + root mirror + locale wrapper
- i18n `toolkit.metbexIstasyon` (AZ/RU/EN/TR), 13 istasyon ad açarı daxil
- AI insight: `getToolkitInsight`-a `metbex-istasyon` prompt (yeni API route YOX — L-009)

### Note
- Slug Doğan tərəfindən `lib/marketing-tools-config.ts`-ə əl ilə əlavə olunacak (PROTECTED).
- Əmək faizi spec sabitlərindən (380 AZN, cek, 26 gün) hesablanır; product-owner kalibrasiyası ilə dəqiqləşdirilə bilər.

## [TASK-0230] feat(toolkit): Personel Planlayıcısı (Restoran + Kafe) — 2026-06-06

### Added
- `/toolkit/personel-planlayici` — vardiya bazında optimal personel hesablayıcısı (restoran casual/fine, kafe, bar)
- Calc engine (client-side): açılış/peak/axşam briqadası, əmək maliyyəti + faiz (status: ideal/diqqət/kritik), skeleton minimum — Cornell/Shifty benchmark formulları
- `components/marketinq-ocagi/personel-planlayici/PersonelPlanlayiciPage.tsx` + root mirror (`app/toolkit/...`) + locale wrapper (`app/[locale]/toolkit/...`, metadata)
- i18n `toolkit.personelPlanlayici` namespace (AZ/RU/EN/TR)
- AI insight: mövcud `getToolkitInsight` server action-a `personel-planlayici` prompt əlavə olundu (yeni API route YOX — L-009, DRY)

### Note
- `lib/marketing-tools-config.ts`-ə slug Doğan tərəfindən əl ilə əlavə olunacaq (PROTECTED, toxunulmadı).

## [TASK-0204] content(blog): unsourced statistics softened + 2 real sources — 2026-06-06

### Changed
- Blog atıf auditi (`scripts/blog-citation-audit.ts` + `docs/BLOG-CITATION-AUDIT.md`) əlavə olundu — iddia→mənbə tiered tarama.
- 6 mənbəsiz real-dünya statistikası müşahidə dilinə yumşaldıldı (food-cost, başabaş, kurumsal, delivery yazıları) — uydurma rəqəm/iddia çıxarıldı.
- 2 yoxlanıla bilən iddiaya real mənbə əlavə olundu: food cost sənaye standartı (28-35%); restoran işçi dönüşümü (ABŞ Milli Restoran Assosiasiyası / NRA).
- Sitatlar (Roger Fields, Danny Meyer, David Scott Peters) və DK Agency Notu anekdotları atributlu olduğu üçün toxunulmadı.

### Note
- Dəyişən 4 yazı production DB-yə sync olunmalıdır: `npx tsx scripts/sync-static-blog-article.ts <slug>` (1-porsiya-food-cost-hesablama, isci-saxlama-7-strategiya, kurumsal-kitabca-emeliyyat, wolt-bolt-komissiyon).

## [TASK-0109] feat(ai): KAZAN AI system prompt locale-aware response — 2026-06-06

### Added
- Localized the KAZAN AI system prompt in [system-prompt.ts](file:///C:/codelar/dk-agency-platform/lib/kazan-ai/system-prompt.ts) to adapt dynamically for AZ, TR, RU, and EN locales.
- Added dynamic route prefixing for markdown links generated by KAZAN AI based on user locale.
- Localized the Ahilik quote suffix (Əhilik / Ahilik / Ахилик) based on user locale in the KAZAN AI route.

## [TASK-0203] fix(ai): readiness report truncation — raise token ceiling — 2026-06-06

### Fixed
- `/api/franchise/readiness-report` AI hesabatı yarıda kəsilirdi (AZ 3-bölməli mətn `max_tokens: 1200`-ə sığmırdı). DeepSeek `max_tokens` 1200→3000, Gemini fallback `maxOutputTokens` 800→3000 qaldırıldı.
- `export const maxDuration = 60` əlavə olundu (uzun generasiyada vaxt aşımı/erkən kəsilmənin qarşısını alır).
- Bu endpoint 4 quiz tool-unu idarə edir (Otel, OTA, Franchise Readiness, Buyer Checklist) — hamısı düzəlir.

## [TASK-0200] fix(blog): cover images 404 & slug synchronization — 2026-06-06

### Fixed
- Fixed a bug where relative image paths from the database (e.g. `images/blog-13.png`) resolved to `/blog/images/blog-13.png` (404) on the blog detail page. Added a leading slash fallback inside `resolveLocalCover`.
- Synchronized static blog slug `isleyen-franchise-təhvil almaq` with database slug `isleyen-franchise-devralmaq` to resolve matching problems and support correct local cover image resolving.

## [TASK-0202] feat(toolkit): add Hospitality/OTA section to /toolkit — 2026-06-06

### Added
- `/toolkit` index 3-cü bölmə: **Qonaqlama / Otel & Pansiyon (OTA)** — mövcud `ToolGrid` ilə, 4 dildə (AZ/TR/EN/RU)
- 4 tool listələndi (route-lar əvvəldən mövcud idi, sadəcə index-ə əlavə olunmamışdı): `ota-hazirlig-testi`, `otel-hazirlig-testi`, `qonaq-evi-roi-kalkulyatoru`, `whatsapp-template-paketi`

### Fixed
- Bu tool-lar yalnız `/sektor/*` səhifələrindən əlçatan idi; indi `/toolkit` index-ində də görünür.

## [TASK-0201] fix(home): complete join CTA title + drop "Agentlik"/"agency" wording — 2026-06-06

### Fixed
- `CTASections` join CTA başlığı yarımçıq idi (feil yox) və qadağan "Agentlik"/"agency" sözündən istifadə edirdi. 4 dildə tam, qadağan-sözsüz başlığa yenidən yazıldı:
  - AZ: `Biznesinizi növbəti səviyyəyə daşıyın`
  - TR: `İşinizi bir üst seviyeye taşıyın`
  - RU: `Выведите бизнес на следующий уровень`
  - EN: `Take your business to the next level`

## [TASK-F28] feat(sektor): config-driven dynamic slug route — 2026-06-06

### Added
- `lib/data/sektorConfigs/` SSOT — `getSektorConfig(slug)`, `VALID_SEKTOR_SLUGS`, builder + per-sektor configs (qonaqEvi, otel, restoran, kafe)
- Dynamic route `app/[locale]/sektor/[slug]/` — single config-driven page + slug-aware `opengraph-image` + localized `not-found`
- `app/[locale]/sektor/page.tsx` — sektor index (cards for all active sektors)
- `components/sektor/SektorLanding.tsx` — client landing rendering the 7 sektor sections from a config
- i18n namespaces `sektorOtel`, `sektorRestoran`, `sektorKafe` (+ `sektorNotFound`, `sektorIndex`) in 4 locales (AZ/EN/RU/TR)
- `e2e/sektor-config.test.ts` — integrity test (tool hrefs → real toolkit routes, blog slugs exist, unknown slug → null)

### Changed
- `/sektor/qonaq-evi` now served by the dynamic `[slug]` route (data moved into config); URL unchanged

### Removed
- Static `app/[locale]/sektor/qonaq-evi/` and `app/sektor/qonaq-evi/` routes (superseded by the dynamic route)

### Added (root mirror — default-locale fix)
- `app/sektor/page.tsx` + `app/sektor/[slug]/{page,opengraph-image,not-found}.tsx` — locale-less root mirrors so the default locale (az) is served without a prefix (matches the `app/blog/` pattern). Deleting the old root route had broken `/sektor/*` for az.
- `[locale]/sektor` pages now resolve locale via `getLocale()` instead of `params.locale`, so they work under both the `[locale]` route and the root mirror.

### Notes
- Stats sourced from State Statistics Committee (otel/restoran) and WTTC 2025 (kafe) — provided by product owner
- Tool CTAs use real toolkit routes (food-cost, pnl, basabas, delivery-calc), not the spec's illustrative slugs which would 404 (L-001)
- `generateStaticParams` intentionally omitted to match the codebase's dynamic `[locale]` rendering (blog/[slug] pattern)
- **Verified in production** (`next build` + `next start`): `/sektor/{qonaq-evi,otel,restoran,kafe}` (az) → 200, `/sektor/bilinmeyen` → 404 (SektorNotFound), `/az/sektor/otel` → 307, `/sektor` → 200, `/en/sektor/otel` → 200, `/sektor/otel/opengraph-image` → 200. Integrity test PASS, lint + TS clean. Build needs `NEXT_TURBOPACK_EXPERIMENTAL_USE_SYSTEM_TLS_CERTS=1` (Google Fonts TLS). See L-038.

## [TASK-0200] content(blog): Peşə Məktəbi yazısını genişləndir — 2026-06-06

### Changed
- `pese-mektebi-olke-meselesi` yazısı Koç modeli, TQTA, TİKA, CTH və milli kadr platforması təklifi ilə 1.778 sözə genişləndirildi.
- İki faydalı məlumat qutusu və xüsusi Doğan Notu bloku renderer konvensiyasına uyğunlaşdırıldı.
- Mənbəsi dəqiqləşdirilməyən `290.000` və ILO iddiaları bu yazıdan çıxarıldı; Koç və CTH rəsmi məlumatları əsas götürüldü.

### Added
- Tək bir statik blog yazısını slug üzrə production DB-yə təhlükəsiz sync edən `scripts/sync-static-blog-article.ts` əlavə edildi.

## [TASK-0199] fix(blog): production DB-yə çatışmayan 14 yazını sync et — 2026-06-06

### Fixed
- Statik blog mənbəsində mövcud olub production Neon DB-də olmayan 14 yazı idempotent seed ilə yayımlandı.
- Blog seed artıq `stage` sahəsini də yazır və əlavə edilən/keçilən qeyd sayını göstərir.

## [TASK-0198] content(franchise): Fəsil 11 hüquqi redaksiya — 2026-06-06

### Added
- `DK Agency Franchise Bələdçisi` üçün AZ/TR Fəsil 11 mənbə faylı əlavə edildi və `status: ready` olaraq işarələndi.

### Changed
- Yerli markalar haqqında hüquqi risk yaradan uğursuzluq iddiaları çıxarıldı; Krispy Kreme, Quiznos və Burger King-in qlobal operator nümunələri saxlanıldı.

## [TASK-0183] feat(blog): wire 14 covers slug→blog-NN (drift-safe) — 2026-06-06

### Added
- 14 cover images `public/images/blog-12.png … blog-25.png` (committed separately)

### Fixed
- Wired `coverImage` for 14 articles by SLUG to the canonical `/images/blog-12..25.png` scheme. The previous descriptive filenames (`blog-11-ai-favok.png` …) were off-by-one vs the canonical numbering — a NUMBER-based wire would have shown the wrong cover. Done by slug to avoid that drift (see launch spec).
- Verified (prod `next build` + `next start`): `/blog` 200, cover assets 200, and each of the 14 slugs renders its correct cover (e.g. ai-ile-favok-qorumasi → blog-12, cografi-isare-yerli-lezzet → blog-25). All 24 referenced cover files exist on disk (0 broken).

## [TASK-0196] feat(sektor): /sektor/qonaq-evi landing + lead endpoint — 2026-06-05

### Added
- 7 parametric components in `components/sektor/` (SektorHero, StatGrid, ToolGrid, BlogTeaserGrid, LeadCapture, FaqAccordion, FooterCta) — reusable for future `/sektor/otel`, `/sektor/restoran`, `/sektor/kafe`
- Landing page `/sektor/qonaq-evi` — Hero + 3 stats + 3 tools (ROI calc = hero card) + blog teasers + lead form + FAQ accordion + footer CTA
- Lead endpoint `POST /api/lead/ota-guide` — validation, IP rate limit 3/hr, KVKK consent, dual email notifications (user + admin)
- i18n `sektorQonaqEvi` namespace in 4 locales (AZ/EN/RU/TR)

### Deferred
- Real PDF generation (Puppeteer) — F2.7
- OG cover image — content team
- Yandex Metrica events — next sprint

## [TASK-0195] feat(blog): stage lifecycle + callout h3 + 12 new articles — 2026-06-04

### Added
- Blog stage lifecycle field (Başla / Böyüt / Devir) — schema, editor, grid cards, detail page
- StageBadge component with color-coded badges (red/amber/purple)
- MarkdownRenderer h3 callout system — 14 patterns (Guru Kutusu, Faydalı Məlumat, Hüquqi Risk, Doğan Notu, etc.)
- LegalDisclaimer auto-appended to Hüquqi category blog posts
- 2 new blog categories: Hüquqi + Marketinq (case-insensitive fallback)
- 12 new blog articles (blog-011 through blog-022): AI FAVÖK, garson upsell, coğrafi işarə, AHA ulduz, Şəki pansiyon, M2 Lounge, franchise müqavilə, patent, qastronomiya 2030
- Missing otaReadiness i18n keys added to az.json
- Migration: `0012_add_blog_stage_column.sql`

## [TASK-0194] feat(ota): 3 toolkit tools — OTA quiz + ROI calc + WhatsApp freemium — 2026-06-04

### Added
- OTA Readiness Quiz (`/toolkit/ota-hazirlig-testi`) — 8 questions, 5 tiers, AI report via FranchiseQuiz parametric reuse
- Guesthouse ROI Calculator (`/toolkit/qonaq-evi-roi-kalkulyatoru`) — OTA commission math with Booking 15% + Airbnb comparison
- WhatsApp Templates (`/toolkit/whatsapp-template-paketi`) — 3 free + 7 gated freemium model, clipboard copy
- `OtaReadinessReport` AI taskType added to franchiseReport.ts
- SSOT data files: `guesthouseRoi.ts`, `whatsappTemplates.ts`, `otaReadiness.ts`

### Fixed
- `otaReadiness.ts` was missing from git (P0 prod crash risk) — committed separately
- React compiler lint: `startTransition` wrapper for `FranchiseQuiz` + `RadarChart` setState-in-effect

## Cleanup Sprint — 2026-06-04

### Changed
- 170 stale branches deleted (106 merged + 64 squash-merged)
- 3 stashes dropped (content recovered first)
- 2 git worktrees removed (dogan-notu, ru-locale — both already in main)

## [TASK-LOCALE-LOOP] fix(i18n): resolve localized public route loop - 2026-05-31

### Fixed
- Prevented next-intl middleware from re-processing unprefixed public paths and causing default-locale redirect loops.
- Added `/[locale]/listings` as an alias for localized listings campaign links.
- Added Playwright coverage for `/az/ilan-ver`, `/az/ilanlar`, `/ru/ilan-ver`, `/ru/ilanlar`, `/en/listings`, and `/tr/ilanlar`.

### Changed
- Improved mobile layout resilience for public listing form, listing filters, and mobile header drawer.

## [TASK-DEBT-CLEANUP] chore: repair field config and audit gates - 2026-05-31

### Fixed
- Updated listing field config test to expect the current 14-field `devir` config including `equipment-list`.
- Replaced Windows-incompatible `grep` usage in `generate-audit.mjs` with Node-native file scanning.
- Fixed Windows API route detection in `generate-state.mjs`.

## [TASK-I18N-IDEMPOTENT] feat(content): per-field translation runs - 2026-05-31

### Added
- Added `content:translate`, `content:translate:dry`, and `content:translate:mock` scripts.
- Added deterministic `--mock` translation mode for safe script checks.

### Fixed
- `translate-content.mjs` now fills missing blog/news/listing fields individually instead of skipping a whole row when only `title_xx` exists.
- Listings translation now selects `description_az` before using it as a source field.

## [TASK-BLOG-CONTENT-RUN] chore(content): translate blog DB content - 2026-05-31

### Changed
- Filled `blog_posts` RU/EN/TR `title`, `summary`, and `content` columns for 13/13 AZ source posts via DeepSeek.

## [TASK-0180] feat(listings): public concept axis - 2026-05-31

### Added
- Public `CreateListingForm` Step 3 now shows sector-based concept chips from `listingConcepts.ts` SSOT.
- Sector-based location detail fields are collected in the public listing flow.
- Concept/location warnings are displayed before submission and included in preview.
- `createListing` i18n keys added for AZ/EN/RU/TR with parity preserved.

### Changed
- Listing submit payload now stores selected concepts and location details inside `typeSpecificData`.
- `SYSTEM-AUDIT.md` regenerated after the change.

## [TASK-B-FIX] fix(listings): sector API filter + response — 2026-05-29

### Fixed
- `ListingFilters` interface: `sector` field əlavə edildi
- `getListings()`: sector filter condition əlavə edildi
- `mapDbListing()`: response-a `sector` field daxil edildi
- API GET handler: `sector` query param oxunub `getListings()`-ə ötürülür

## [TASK-B] feat(listings): sector select + filter + badge — 2026-05-29

### Added
- CreateListingForm Step 2: sector SELECT (məcburi, 7 sektor, listingSectors.ts SSOT-dan)
- ListingsShowcasePage: sector filter dropdown (URL param sync)
- B2B ilanlarım: sector filter dropdown
- ListingCard: sector badge (category badge altında)
- Admin ilanlar table: sector column
- B2B ilanlarım row: sector badge
- i18n: `filterAllSectors` key 4 dildə (az/en/ru/tr)
- Mock data: 12 listing-ə sector dəyəri

### Changed
- CreateListingForm FormState: `sector` field əlavə
- ListingsShowcasePage filter logic: sectorMatch əlavə

## [TASK-A] dk-validator blocking gate — 2026-05-29

### Added
- `scripts/dk-validate.sh` — full 8-check validation script (`npm run dk:validate`)
- CLAUDE.md DoD madde 9-10: dk-validator PASS + audit:system məcburi
- PR template: dk-validator çıxışı bölməsi

### Changed
- `.claude/scripts/pre-commit-gate.sh` — 3 check → 5 check (auth contract + DB schema naming)
- `.claude/agents/dk-validator.md` — description updated (Stop hook 5/8 blocking, subagent 6-8)
- `.github/pull_request_template.md` — dk-validator + audit:system checklist

## [TASK-0157C-3a] auditor + food-cost Pattern A — 2026-05-23

### Added
- dashboardAuditor namespace (33 key × 4 dil = 132 tərcümə)
- dashboardFoodCost namespace (29 key × 4 dil = 116 tərcümə, months/monthsShort array)

### Changed
- `app/dashboard/auditor/page.tsx`: Pattern B → A (Record<Locale> → useTranslations)
- `app/dashboard/food-cost/page.tsx`: Pattern B → A (Record<Locale> → useTranslations)

### Notes
- Audit funnel statusları CTO təsdiq: statusConverted = "Müştəri" doğrudur
- CATEGORIES array toxunulmadı (L-013)
- MOCK_AUDITS toxunulmadı
- months/monthsShort array-lar t.raw() ilə əldə edilir
- Dashboard i18n: 15/16 fayl (94%)

## [TASK-0157C-2b] roller Pattern A — 2026-05-23

### Added
- dashboardRoller namespace (53 leaf key × 4 dil = 212 tərcümə)

### Changed
- `app/dashboard/roller/page.tsx`: Pattern B → A (Record<Locale> → useTranslations)

### Notes
- Permission/səlahiyyət terminologiyası CTO təsdiq: olduğu kimi saxlandı
- Hardcoded role adları (Admin/Moderatör/Editör/İzleyici) toxunulmadı
- Discovery server/client səhvi qeyd edildi (client idi, server deyil)
- Dashboard i18n: 13/16 fayl (81%)

## [TASK-0157C-4] b2b-yonetimi Pattern A — 2026-05-22

### Added
- dashboardB2bYonetimi namespace (51 leaf key × 4 dil = 204 tərcümə)
- 4 Record obyekt miqrasiyası (əsas + typeLabels + statusLabels + modal)

### Changed
- `app/dashboard/b2b-yonetimi/page.tsx`: Pattern B → A (Record<Locale> → useTranslations)

### Terminology (CTO təsdiq)
- AZ "Sövdələşmə" / TR "Anlaşma" / RU "Сделки" / EN "Deals"
- "Franchise alan" saxlandı (DK franchise consulting brend)

### Notes
- Mock data (İstanbul HORECA Group) toxunulmadı (Devir M5)
- Discovery dərsi: 1 fayl 4 Record (L-008 genişlənməsi)
- Linter recovery: əvvəlki session çöküntüsündən bərpa
- Dashboard i18n: 12/16 fayl (75%)

## 2026-05-21 — Dashboard i18n Push (4 PR, 11/16 fayl)
- TASK-0157A: sidebar + kazan-leads + listing labels (PR #171)
- TASK-0157B: route mirrors + locale-aware links (PR #172)
- TASK-0157C-1: Pattern A pilot 4 fayl (PR #173)
- TASK-0157C-2a: Pattern A batch 4 fayl (PR #174)
- Cəmi: 245 leaf key × 4 dil = 980 tərcümə
- Launch blocker bağlandı (route mirrors)
- Qalan 5 fayl handoff edildi

## [TASK-0157C-2a] Dashboard Pattern A — C2a Batch — 2026-05-21

### Changed
- `app/dashboard/mesajlar/page.tsx`: Record<Locale> → useTranslations('dashboardMesajlar')
- `app/dashboard/pipeline/page.tsx`: Record<Locale> → useTranslations('dashboardPipeline')
- `app/dashboard/loglar/page.tsx`: Record<Locale> → useTranslations('dashboardLoglar')
- `app/dashboard/raporlar/page.tsx`: Record<Locale> → useTranslations('dashboardRaporlar')

### Added
- 4 new i18n namespaces (99 leaf keys × 4 locales = 396 translations)

### Notes
- Dashboard Pattern A progress: 11/16 files
- Mock data (İstanbul/HORECA) untouched — Devir M5 scope
- Remaining: roller (C2b), food-cost + faturalar + auditor (C3), b2b-yonetimi (C4)

## [TASK-0157C-1] Dashboard Pattern A — C1 Pilot — 2026-05-21

### Changed
- `app/dashboard/settings/page.tsx`: Record<Locale> → useTranslations('dashboardSettings')
- `app/dashboard/toolkit/page.tsx`: Record<Locale> → useTranslations('dashboardToolkit')
- `app/dashboard/site/page.tsx`: Record<Locale> → useTranslations('dashboardSite')
- `app/dashboard/trends/page.tsx`: Record<Locale> → useTranslations('dashboardTrends')

### Added
- 4 new i18n namespaces in messages/{az,tr,ru,en}.json (81 leaf keys × 4 locales)

### Notes
- Dashboard Pattern A progress: 7/16 files (3 from 0157A + 4 from C1)
- Remaining 9 files in C2/C3/C4 batches
- faturalar/[id] excluded (no Record<Locale>, separate task)

## [TASK-0157B] Dashboard locale route mirrors — 2026-05-21

### Added
- 39 re-export mirror files under `app/[locale]/dashboard/` (1 layout + 38 pages)
- All 38 dashboard pages now accessible via `/tr/dashboard/...`, `/ru/dashboard/...`, `/en/dashboard/...`

### Changed
- `app/[locale]/dashboard/ilanlar/page.tsx`: redirect → re-export (preserves locale context)
- `app/[locale]/dashboard/ilanlar/[id]/page.tsx`: redirect → re-export
- `components/dashboard/DashboardSidebar.tsx`: nav links locale-aware via `withLocale()`
- `components/dashboard/DashboardTopBar.tsx`: profile link locale-aware via `withLocale()`

### Fixed
- Language switcher → `/tr/dashboard/...` no longer 404
- Sidebar navigation preserves locale when navigating between dashboard pages
- `isActive()` detection works with locale-prefixed pathnames via `stripLocalePrefix()`

### Notes
- Middleware unchanged — `/(az|ru|en|tr)/:path*` matcher already handles locale-prefixed routes
- Auth guard preserved via layout re-export
- 4 locales × 6 pages = 24 HEAD tests PASS (307 → /auth/login)

## [TASK-0157A] Dashboard i18n Batch 1 — 2026-05-21

### Added
- `dashboardSidebar` namespace genişləndirildi (22 leaf key × 4 dil)
- `dashboardKazanLeads` namespace yaradıldı (40 leaf key × 4 dil)
- `listingDetail` namespace-ə 3 yeni label key (`labelName`, `labelPhone`, `labelEmail` × 4 dil)

### Changed
- `components/dashboard/DashboardSidebar.tsx`: Pattern B → Pattern A (`useTranslations`)
- `app/dashboard/kazan-leads/page.tsx`: Pattern B → Pattern A (`getTranslations`, server component)
- `app/dashboard/ilanlar/[id]/page.tsx`: 3 hardcoded label → `t('labelXxx')`

### Notes
- Scope: 3 fayl + 4 JSON. Qalan 13 `Record<Locale>` dashboard faylı növbəti batch-lərdə.
- AZ runtime smoke PASS (4 səhifə × 2 viewport).
- TR/RU/EN JSON key-ləri gələcəyə hazırdır, lakin TASK-0157B route mirror fix-i edilənə qədər runtime-da görünmür (dashboard locale-prefix-siz, switcher `/tr/dashboard`-a yönləndirir, route yoxdur).
- L-007 sarmaldan qaçıldı: 16 `Record<Locale>` bir PR-da migrasiya edilmədi.

### Added
- `[TASK-0108] feat(i18n): KAZAN AI page Pattern C→A — kazanAi namespace, 4 dil UI + locale-aware metadata`
- `[TASK-0106] feat(home): trust layer — DoganNote (Pattern A, ayrı komponent) + AhilikValues 3-card — 14 key × 4 dil, "Necə işləyir" sonrası, StageSelector öncəsi`
- `[TASK-0105] feat(home): platform 3-card section KAZAN+Toolkit+OCAQ (Pattern A, brand colors) — 15 key × 4 dil, Hero altı, ToolkitShowcase üstü`
- `[TASK-0142] feat(marketinq): complaint analysis tool — AI + keşf sualları + kanal-aware cavab`
- `[TASK-0103] feat(i18n): toolkit batch3 FINAL — aqta+insaat+checklist (390 key, 4 dil) — 11/11 toolkit complete`
- `[TASK-0102] feat(i18n): toolkit batch2 — food-cost+delivery-calc+menu-matrix (244 key, 4 dil)`
- `[TASK-0101] feat(i18n): toolkit batch1 — staff-retention+branding+basabas (178 key, 4 dil)`
- `[TASK-0100] feat(i18n): P&L Simulator PnlForm+PnlResult pageCopy→useTranslations (44 key, 4 dil)`
- `[TASK-0156] chore(config): marketing-tools-config.ts reorq — 4 tool doğru tier bölməsinə köçürüldü`
- `[TASK-0157] fix(i18n): dashboard sidebar + KAZAN widget + elan detay — 48 key, 4 dil, hardcoded→useTranslations`
- `[TASK-0155] fix(config): 3 slug uyğunsuzluğu düzəlişi — config slug-lar public route adlarına uyğunlaşdırıldı`
- `[TASK-0154] feat(news): pulsuz qeydiyyat-gate — blog + xəbərlər 40% scroll, i18n 4 dil, emerald UI`
- `[TASK-0153] fix(pricing): tool status truth + USTA 149→99 AZN + açılış kampaniyası (1 Sent 2026) + planned/live filter`
- `[TASK-0152] feat(pricing): Marketinq Ocagi 3 tier pricing page + config-driven tool list + WhatsApp CTA`
- `[TASK-0151] feat(marketinq): Lokasyon Analiz - franchise lokasyon KB + basabas formulu + DeepSeek fallback`
- `[TASK-0150] feat(marketinq): Trend Analiz — statik 2026 HoReCa KB + DeepSeek tətbiq tövsiyəsi + fallback`
- `[TASK-0149] feat(marketinq): Restoran Audit — 30 sual, kassa/POS, prime cost, top məhsul marjası və uyğunluq aksiyon planı`
- `[TASK-0148] feat(marketinq): sosial media metrik analizatoru — KALFA + ER benchmark + content type ranking`
- `[TASK-0147] feat(marketinq): Reklam ROI — awareness/conversion + ROAS/CAC/LTV:CAC + AZ kanal modulu`
- `[TASK-0146] feat(marketinq): Sezon Analitikası — AZ təqvimi + cash-flow + staff/inventar proqnozu`
- `[TASK-0145] feat(marketinq): müştəri persona yaradıcısı — USTA + AI + AZ/TR kontekst`
- `[TASK-0144] feat(marketinq): ROI kalkulatoru v2 — çoxlu kanal + CAC + LTV + payback`
- `[TASK-0143] feat(marketinq): P&L simulyatoru — USTA tier + what-if + AI + breakeven`
- `[TASK-0141] feat(marketinq): Menyu Analitiği — BCG matrix + AI tövsiyə + PDF export`
- **TASK-0127** [#127]: Yemək Xərci Food Cost Calculator real implementation. Marketinq Ocağına `yemek-xerci` live ŞAGİRD aləti əlavə edildi: resept kartı, çoxlu məhsul sətri, trim loss, porsiya maya dəyəri, food cost %, ideal qiymət, CSV/Excel export.
- **TASK-0124** [#123]: Quick UX wins for investor pitch. Promosyon ROI AZ terminology, Working Capital (Stok Tamponu) input + output card. Sikayet DD.MM.YYYY date display. Menyu placeholder/grid fix + BCG matrix description. Sezon Planlama new schema fields render (executiveSummary, methodology, doganRule, aeoRecommendations, risksWatchout). Brand tone polish on 3 tool titles.
- **TASK-0123** [#122]: Marketing Brain Foundation. `lib/marketing-tools/_brain/` yaradildi - Dogan Dersleri v2.0, KAHI few-shot examples, 2026 trendleri (GEO/AEO, AI Decisioning, RCS), 7 pilleli marketing modeli, BCG matrisi, AZ 2026 teqvimi (Meherrem boslugu daxil), Baki region profilleri. Sezon Planlama schema genislendi: executiveSummary, methodology, doganRule, aeoRecommendations, risksWatchout.

### Debug
- **TASK-0122** [#120]: Sezon Planlama raw DeepSeek output capture + Zod error detail. Zod validation fail statusu 502-den 422-ye kecirildi. Schema align Faza 2-de gelecek.
### Fixed
- `[TASK-0110] fix(i18n): dashboard audit log actions.member.* JSON keys nested edildi — next-intl INVALID_KEY warning aradan qalxdı`
- `[TASK-0111] fix(lint): ComplaintAnalysis localStorage history init lazy state-ə köçürüldü — react-hooks/set-state-in-effect error aradan qalxdı`
- `[TASK-0107] fix(security): b2b-panel layout auth guard — /b2b-panel/* now requires member session before rendering portal shell`
- **TASK-0125** [#124]: Marketing tools readability fix. 7 alətdə "Niyə bu vacibdir?" info box kontrastı artırıldı (blue info card), Şikayət Analitiği duplicate warning silindi, Mənbə select grid-i genişləndi və tarix üçün DD.MM.YYYY display label əlavə edildi.
- **TASK-0122** [#121]: Sezon Planlama 502/422 real root cause hell olundu. DeepSeek prompt AZ keys qaytarirdi, Zod schema EN keys gozleyirdi. Prompt-a strict English JSON structure elave edildi. PR #117, #118, #119 simptom idi; bu real key alignment fix-dir.
- **TASK-0120** [#119]: AI router streaming + 55s timeout + JSON mode qoshuldu. Sezon Planlama 502 Bad Gateway helli ucun DeepSeek streaming aktiv edildi. PR #118 schema relax geri qaytarildi. Diger marketing tool route-larina `maxDuration = 60` ve `timeout: 55000` elave edildi (regression-safe).

Bütün dəyişikliklər bu faylda qeyd olunur.
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)

## [TASK-0113] - 2026-05-11 — Sprint 4 YEKUN + Sprint 5 hazırlıq

### Sprint 4 YEKUN (7/13 live)
- ✅ TASK-0102 Marka Kompasi (SAGIRD) — PR #103
- ✅ TASK-0103 KST Yoxlayici (SAGIRD) — PR #106
- ✅ TASK-0104 Menyu Analitigi (SAGIRD) — PR #111
- ✅ TASK-0105 Sikayet Analitigi (KALFA) — PR #112
- ✅ TASK-0106 P&L Simulator refactor (KALFA) — PR #114
- ✅ TASK-0107 Promosyon ROI v2 (KALFA) — PR #110
- ✅ TASK-0109 Musteri Persona (KALFA) — PR #113
- **SAGIRD pillesi:** 3/3 ✅ tam
- **KALFA pillesi:** 4/6
- **USTA pillesi:** 0/4 (Sprint 5)
- **Sarmal hadise:** 0

### Sprint 5 TASK ID yeniden nomreleme
Kohne Sprint 5 ID-leri (TASK-0108-0114) Sprint 4 ile konflikt edirdi.
Yeni ID-ler TASK-0114-den baslayir:

| Sira | ID | Alet | Pille |
|------|----|------|-------|
| 1 | TASK-0114 | Sezon Planlama | KALFA |
| 2 | TASK-0115 | Reklam Yazicisi | KALFA |
| 3 | TASK-0116 | Sosial Medya Plan | USTA |
| 4 | TASK-0117 | Audit Robotu | USTA |
| 5 | TASK-0118 | Trend Analitigi | USTA |
| 6 | TASK-0119 | Lokasyon Secme | USTA |

## [2026-05-11] — SPRINT 4 TAMAMLANDI: 7/13 alet canli

### Sprint 4 — 5 yeni alet implement edildi (PR #110 — #114)

| # | Alet | Pille | PR | Status |
|---|------|-------|----|--------|
| 3 | Promosyon ROI v2 | KALFA | #110 | live — McDonald's modeli, SOI hesabi, AI verdict |
| 4 | Menyu Analitigi | SAGIRD | #111 | live — Menu Engineering Matrix (Stars/Plowhorses/Puzzles/Dogs) |
| 5 | Sikayet Analitigi | KALFA | #112 | live — 8 kateqoriya, sentiment, action plan, cavab sablonlari |
| 6 | Musteri Persona | KALFA | #113 | live — 2 persona + anti-persona, marketing tips |
| 7 | P&L Simulator | KALFA | #114 | live — movcud formulalar saxlandi, AI yorum elave (SAGLAM/DIQQET/KRITIK) |

### Sprint 4 toplam statistika
- **Live tools:** 2/13 → 7/13
- **Yeni API endpoints:** 5 (POST+GET her biri)
- **Yeni komponentler:** 15 fayl
- **Yeni kod:** ~3,000+ setr
- **AI provider:** DeepSeek (butun aletler)
- **DB:** marketing_tool_runs cedvelinde 5 yeni toolSlug
- **Pilleler:** 3 SAGIRD (pulsuz) + 4 KALFA (89 AZN/ay)

### Alət URL-ləri (dashboard auth lazimdir)
- `/dashboard/marketinq-ocagi` — butun aletler index
- `/dashboard/marketinq-ocagi/marka-kompasi` — Marka Kompasi (Sprint 2)
- `/dashboard/marketinq-ocagi/kst-yoxlayici` — KST Yoxlayici (Sprint 3)
- `/dashboard/marketinq-ocagi/menyu-analitigi` — Menyu Analitigi
- `/dashboard/marketinq-ocagi/promosyon-roi` — Promosyon ROI v2
- `/dashboard/marketinq-ocagi/sikayet-analitigi` — Sikayet Analitigi
- `/dashboard/marketinq-ocagi/musteri-persona` — Musteri Persona
- `/dashboard/marketinq-ocagi/pnl-simulator` — P&L Simulator

---

## [2026-05-11] — Sprint 4 Spec: Tool List 12→13, Promosyon ROI v2, Lokasyon Secme

### Spec Updates (no code changes)
- **Master tool list**: 12 → 13 aletler, yeni adlar ve kategoriyalar
  - 3 SAGIRD (pulsuz) + 6 KALFA (89 AZN) + 4 USTA (149 AZN)
  - KALFA qiymet 49 → 89 AZN (daha cox alet, daha cox deger)
- **Promosyon ROI v2**: McDonald's case study modeli
  - Baz Hafta vs Promo Hafta muqayisesi, TC tracking, SOI hesabi
  - 3-step wizard, x4 hafta extrapolasiya, AI verdict
- **Lokasyon Secme**: 13-cu alet (USTA), Heb's metodologiyasi
  - 7 restoran konsepti preset, 4-asama wizard
  - Google Maps Places API entegrasiya, A/B/C gorunurluk skoru
- **Sprint 4-5 plan**: 11 yeni alet implement schedule

## [2026-05-10] — KST Yoxlayici: 2nd Live Marketing Tool (TASK-0103)

### Added
- **KST Yoxlayici** — 30-question Quality/Service/Cleanliness self-audit (SAGIRD tier)
- Reusable `LikertScale` component (`components/marketinq-ocagi/shared/`) — memo-optimized
- `KSTQuestionnaireForm` with 3-section accordion, progress bar, useReducer state
- `KSTResultCard` with score dashboard, 3 critical issues, 30-day action plan
- API endpoint `POST+GET /api/marketing-tools/kst-yoxlayici` with zod validation

### Changed
- `kst-yoxlayici` config status: `planned` → `live`

### Notes
- DeepSeek primary AI, SAGIRD 3 runs/month, Live tools: 2/12

## [2026-05-09] — Marka Kompasi: First Live Marketing Tool (TASK-0102)

### Added
- **Marka Kompasi** — first live tool in Marketinq Ocagi (SAGIRD tier, free)
- API endpoint `POST+GET /api/marketing-tools/marka-kompasi` with zod validation
- 5-question form UI: customer time, activity, food story, competitor gap, recommend reason
- AI-generated positioning result: tagline, ICP, value prop, 3 differentiators, useThisIn
- History support: revisiting page shows last result with "Redo" option
- Real DB run logging in `marketing_tool_runs` with AI cost tracking
- Claude as primary AI provider for positioning context (DeepSeek fallback)
- Copy button on tagline for quick clipboard copy
- 4-language inline copy (AZ/EN/TR/RU) in all components
- `zod` dependency added for input/output schema validation

### Changed
- `marka-kompasi` config status: `planned` → `live` in `marketing-tools-config.ts`
- Input field names aligned with spec: `peakHours` → `customerTime`, `customerPurpose` → `customerActivity`
- Monthly run limits updated: SAGIRD 3/mo, KALFA 10/mo, USTA unlimited

### Notes
- SAGIRD tier: 3 runs/month limit enforced via marketing-gating.ts
- Sprint 1 infrastructure (ai-router, gating, config) used as designed — no infra changes needed
- Live tools: 1/12

## [2026-05-09] — Marketinq Ocagi Sprint 1: Faza 0 Infrastructure (TASK-0101)

### Added
- **Marketinq Ocagi toolkit infrastructure** — 12 AI-powered marketing tools framework
  - `lib/marketing-tools-config.ts` — single source of truth for all 12 tools (slug, tier, category, AI provider, input schema, run limits)
  - `lib/ai-router.ts` — unified DeepSeek + Claude AI gateway with automatic fallback, cost tracking per token
  - `lib/marketing-gating.ts` — SAGIRD/KALFA/USTA tier-based access control with monthly run limits
  - `marketing_tool_runs` table in DB schema with user/slug/status indexes
- **Dashboard pages** — `/dashboard/marketinq-ocagi` index (12 cards, 4 categories) + `/dashboard/marketinq-ocagi/[slug]` dynamic placeholder
- **OCAQ sidebar entry** — "Marketinq Ocagi" with Sparkles icon, 4-language copy (AZ/EN/TR/RU)
- **i18n keys** — `marketing.ocagi` + `marketing.tools.*` for all 12 tools in `messages/az.json`

### Tool Inventory (all status: planned)
| Pille | Aletler |
|-------|---------|
| SAGIRD (pulsuz) | Gorunurluk Testi, KST Yoxlayici, GBP Qurucu, Marka Kompasi |
| KALFA (49 AZN/ay) | SMM Plan AI, Caption Yazici, Promosyon ROI, Kampaniya Takvimi, Rey Cavab AI |
| USTA (149 AZN/ay) | Reqib Radari, AI Vizyual Studyo, AEO Skoru |

### Notes
- All 12 tools display "Tezlikle" badge — no tool is implemented yet
- AI router tested at build time only, real API calls in Sprint 2
- DB migration needs `drizzle-kit generate` + `drizzle-kit push` to Neon
- Sprint 2 target: Marka Kompasi full implementation

---

## [2026-05-07] — Auth Password Reset + Deployment Docs

### Fixed
- **forgot-password endpoint** — replaced in-memory mock with real Neon/Drizzle DB implementation
  - User lookup via `users` table, token stored in `passwordResetTokens`
  - Email sent via SMTP with locale-aware `passwordReset` template
  - Email enumeration protection: always returns 200
- **reset-password endpoint** — real DB token validation + bcrypt password hash update
  - Token expiry check (1 hour), used-at marking, `users.passwordHash` update

### Added
- Rate limit for reset-password: 5 requests/hour/IP (`RATE_LIMITS.authResetPassword`)
- `docs/DEPLOYMENT.md` — complete deployment guide (Hostinger, env vars, SMTP, DB, pitfalls, smoke tests)

---

## [2026-05-06] — CTO Sprint: i18n 100%, Security, Performance

### Added
- **i18n Phase 1-3 complete — 62/62 pages translated to 4 languages (AZ/RU/EN/TR)**
  - Phase 1: Auth sidebar, Header, MegaMenu (PR #82)
  - Phase 2: Public routes — blog, news, ilanlar, toolkit, pricing (PR #82)
  - Phase 3: Admin dashboard — 9 core pages (PR #89)
  - Phase 4: Full coverage — remaining 32 pages in one batch (PR #93)
- Mobile language switcher in header dropdown — Globe icon + 4 lang with active state (PR #87)
- SEO hreflang alternates for all locale routes with x-default (PR #84)
- Email templates i18n — all 9 templates (verification, welcome, password reset, listing notifications, KAZAN lead admin) now accept locale parameter (PR #86)
- Rate limiting utility (`lib/utils/rate-limit.ts`) — in-memory sliding window, IP-based (PR #91)
  - Auth endpoints: login 5/15min, register 3/1h, forgot-password 3/1h, verify-email 10/1h
  - AI endpoints: kazan-ai 30/1min, invoice-ocr 20/1h
  - 429 response with X-RateLimit-Limit/Remaining/Reset headers
  - Locale-aware error messages
- Lazy loading: CookiesBanner, AdsPreview, StageSelector via next/dynamic ssr:false (PR #92)

### Changed
- Brand color unification — 23 files converted from raw `red-500/600/700` to `dk-red`/`dk-red-strong` CSS tokens (PR #88)
- `brand-red` and `brand-red-hover` tokens added to @theme inline block in globals.css
- xlsx dynamic import in export-utils.ts and excel-parser.ts — no longer loaded at module init (PR #92)
- News API refactored from mock data to real Neon DB (PR #85)
- Mobile design pass — CategoryTabs scroll-snap, article reading ergonomics (PR #83)

### Fixed
- Console.log cleanup — 25+ debug logs deleted, 4 security-sensitive logs removed (token/password/reset-URL leaks), NODE_ENV guard on error logs (PR #90)

### Security
- Security sprint merged (PR #79): demo credentials removed, JWT enforcement, admin guards, password validation
- Rate limiting on all auth + AI endpoints prevents brute force attacks
- Sensitive console.log calls exposing tokens/passwords removed from production

### Removed
- Stale PRs closed: #45 (Resend email — superseded by Hostinger SMTP), #51 (Hostinger migration — completed separately)

## [Unreleased]

- `TASK-0582` design(marketplace): elanlar əvvəl gəlir — kompakt başlıq, masaüstü filtr sütunu və real satıcı məlumatlı siyahı kartları; böyük devir cədvəli üçaddımlı dialoqa çevrildi. Kitablar ana səhifədə və elan başlığında görünür. İlan/form axınında qar və ümumi üzən düymələr göstərilmir; təsdiqlənməmiş «DK təsdiqli» nişanı çıxarıldı.

- `TASK-0581` feat(content): xəbər arxivində françayz filtri və françayz səhifəsində təsdiqlənmiş son xəbərlər; TQTA kitab kataloqu beş kitaba, real üzlüklərə və nümunə fəsillərə yeniləndi. Bloq və uyğun alətlərdən mövzuya görə kitab keçidləri. Qar canlıda mobil/masaüstü yoxlanıldı.

- `TASK-0580` feat(contact): elan sahibi üçün qeydiyyatlı hesab e-poçtuna müraciət və qərar bildirişləri, axtarış/filtrli real müraciət qutusu, tək əlaqə kartı və mobil mesaj/zəng/WhatsApp çubuğu. Boş mesaj ekranı real qutuya keçir; göndərmə və bildiriş nəticələri qarışdırılmır.

- `TASK-0580` feat(devir): iki elan yolu — şəkil + sərbəst mətnlə AI qaralaması və addım-addım forma; şəkil yüklənməsə saxlama dayanır. elanlar səhifəsində altı risk üzrə ilkin yoxlama, devir/sıfırdan açılış büdcəsi müqayisəsi və könüllü AI şərhi (AZ/RU/EN/TR). Köhnə redaktə formasında uydurma qiymət/skor və köhnəlmiş AI nəticəsi aradan qaldırıldı; baza yoxdursa elan saxta uğur qaytarmır.

### Debug
### Added
- Russian (`ru`) locale infrastructure, DeepSeek-backed `scripts/translate-ru.mjs`, generated `messages/ru.json`, and a `/ru` Playwright smoke test.

### Changed
- Header/footer locale switcher, locale routing, sitemap alternates, homepage copy, and founder note / B2B sections now recognize `AZ + RU + EN + TR`.

### Added
- TASK-0012: n8n RSS workflow template — `docs/n8n-rss-workflow.json` for scheduled fetch + translate
- TASK-0012: n8n setup guide — `docs/n8n-setup.md` with import, env vars, test, troubleshooting

### Changed
- TASK-0012: new `/api/news/fetch` and `/api/news/translate` endpoints with 60s rate limiting and `Authorization: Bearer <NEWS_API_SECRET>` auth

### Added
- Devir listing-ə 3 yeni field: icarə müddəti (ay), aylıq xalis mənfəət, mülkiyyət tipi — BizBuySell/BusinessesForSale benchmark əsasında.
- Franchise-vermek kateqoriyasına minimum sahə tələbi field-ı.
- Obyekt icarəsi kateqoriyasına icarə müddəti field-ı.
- Input placeholder dəstəyi əlavə sahələr addımında.

### Fixed
- Locale admin leads route now resolves correctly by redirecting `/[locale]/admin/leads` to the existing real DB-backed `/dashboard/kazan-leads` screen instead of returning 404.

### Added
- DK Agency HoReCa sales sprint added to the operating record: 20 Baku target accounts were grouped across restaurant chains, hotel+restaurant properties, cafes/brunch venues and premium/fine-dining restaurants.
- First outreach pack prepared for 10 April 2026 with short Instagram/Web DM scripts for the first 10 targets, plus response handling for demo requests, pricing questions, existing-system objections and opt-outs.
- AEO mini-audit offer added as the primary low-friction entry point for premium restaurants such as Meatadore and Firuze.
- Almila production readiness was documented for sales use: DeepSeek direct model path, lead capture, WhatsApp deep link, objection handling and employer mode are ready for live demos.

### Changed
- Cold outreach wording was softened for first contact: removed early pricing, hard chatbot claims and aggressive enterprise comparisons from the initial DM flow.
- Hotel pitch reframed from Booking.com commission pressure to direct reservation lift and faster guest-response handling.
- Restaurant pitch reframed around WhatsApp/Instagram response capture, menu questions, reservations and lost lead prevention.

### Fixed
- Almila OpenClaw prompt conflict was resolved by updating the workspace-level `SOUL.md`, which was still carrying the old short `wa.me/994517696181` CTA format.
- WhatsApp CTA now uses the full `https://wa.me/...?...text=...` deep link format in the live Almila flow.
- OpenRouter `402` dependency risk was removed from the active Almila path by confirming `deepseek/deepseek-chat` as the direct model route.
- First greeting behavior was corrected so Almila no longer asks for name/phone immediately on a simple greeting.

### Operational Notes
- Gemma 4 VPS inference was parked because the current VPS is CPU-only with limited RAM and is not suitable for production-speed local inference.
- Almila v3.2 is accepted as production-ready for demos; remaining inconsistent name echoing is tracked as a non-blocking model behavior.
- Today’s outreach target is 10 DMs: 5 restaurant targets first, then 5 hotel targets after a short interval.

### Fixed
- Public `/haberler` hero now prefers translated editor picks only and falls back safely when an editor pick is not publishable.
- Admin news approve API now blocks approving articles that do not have Azerbaijani title/summary content.
- News cards now use category-based gradient placeholders instead of generic dark image fallbacks.
- Public news heading copy now uses final `Sektor Nəbzi` wording instead of pipeline/developer phrasing.
- News detail pages now use the simplified article-first layout with a single source CTA and share block.
- Locale news detail route now points at the same redesigned article page.
- Untranslated `editor pick` flags were cleared in the database so public hero selection cannot surface untranslated articles.
- Blog route can now safely render legacy `picsum.photos` cover images because the host was added to the image allowlist.
- Footer resource links were cleaned up to remove duplicate and unclear labels such as `HAP Bilgilər` and `DK Digest`.

## [0.8.0] - 2026-04-05 - Phase 4: RSS News Pipeline

### Added
- POST /api/news/fetch - real RSS fetch (rss-parser, 6 HoReCa source)
- POST /api/news/translate - DeepSeek EN->AZ translate
- lib/news/rss-pipeline.ts - fetch+translate pipeline
- Public /haberler real DB-dən (mock əvəzinə)
- /haberler/[slug] detail page (titleAz, summaryAz, source link)
- Editor Pick hero card
- Category tab filter
- NEWS_API_SECRET security (admin session || API key)
- docs/ENV-SETUP.md

## [0.7.0] - 2026-04-05 - Phase 2: Admin OCAQ Real DB CRUD

### Changed
- Dashboard stats: mock -> real COUNT queries
- /dashboard/ilanlar: mock list -> real DB query + filter + pagination
- /dashboard/ilanlar/[id]: mock detail -> real DB + status update + review insert
- /dashboard/xeberler: mock -> real news_articles DB query
- /dashboard/xeberler/rss: real news_sources toggle
- /dashboard/ayarlar: real site_settings read/write

### Added
- lib/repositories/listingRepository.ts
- lib/repositories/newsRepository.ts
- lib/repositories/settingsRepository.ts
- API: /api/listings (admin query), /api/listings/[id]/reviews
- API: /api/news/admin, /api/news/admin/[id], /api/news/sources/[id]
- API: /api/settings
- /dashboard/blog/yeni alias route

### Planned
- Phase 2: Admin OCAQ real DB CRUD
- Phase 3: Resend email + Cloudinary media env activation
- Phase 4: RSS news pipeline
- Phase 5: KAZAN AI production upgrade

### Added
- `CLAUDE-DESIGN.md` repo kökünə əlavə olundu
- `CHANGELOG.md` repo kökünə əlavə olundu

### Changed
- `KAZAN AI` provider chain `DeepSeek -> Anthropic -> static` olaraq düzəldi
- Chat UI üçün 3 saniyə client throttle, `KAZAN düşünür...` loading state və nümunə sual düzəlişi edildi

## [0.6.0] - 2026-04-04 - Phase 0: CTO Architecture Setup

### Added
- `CLAUDE-DESIGN.md` foundation sənədi
- `CHANGELOG.md` tarix faylı
- Phase 0-5 arxitektura planı
- quality gate qaydaları

## [0.5.0] - 2026-04-03 - PR#12: Blog DB Migration

### Changed
- Blog yazıları Neon PostgreSQL-ə migrate olundu
- Repository pattern və fallback saxlanıldı
- Blog admin axını real DB ilə işləməyə başladı

## [0.4.0] - 2026-04-02 - PR#11: Real Database Connection

### Added
- Neon PostgreSQL real bağlantı
- Drizzle ORM schema push
- Seed data: listings, users, news sources
- Custom member auth üçün bcrypt hash

### Security
- Admin seed password production-da dəyişməlidir

## [0.9.3] - 2026-04-12 - Mobile Triage Addendum

### Fixed
- `NewsPreview` mobil kart spacing, button width və type scale düzəldi
- `app/[locale]/page.tsx` daxilində blog və B2B section spacing mobil üçün rahatlaşdırıldı
- `FloatingKazanWidget` mobil ölçü və alt-sağ yerləşimi content overlap riskini azaltdı

### Notes
- PR#36 üzərinə mobile triage əlavə edildi

## [0.3.0] - 2026-03-30 - PR#9: Mega Sprint

### Added
- `/ilanlar` vitrini və modal axını
- `/ilan-ver` multi-step form
- `listingFieldConfig.ts` single source of truth
- Admin OCAQ panel shell
- Auth flow-ları: register, login, forgot/reset/change password, verify
- `imageUtils.ts` və media degrade axını
- Email template-lər
- Status workflow

### Important
- Admin CRUD bu mərhələdə hələ tam real DB CRUD deyil

## [0.2.0] - 2026-03-29 - PR#5/#6/#7: Infrastructure Fixes

### Fixed
- i18n routing və middleware axını
- Toolkit route normalization
- Register/Login input görünüşü
- ESLint səhvləri

### Changed
- Mega menu trigger dili
- KAZAN AI badge `BETA` oldu
- Header panel linkləri düzəldi

## [0.1.0] - 2026-03-27 - İlkin Launch

### Added
- Blog və toolkit səhifələri
- KAZAN AI teaser page və API route
- `KazanAiChatClient.tsx`
- `knowledge-base.ts` və `system-prompt.ts`
- i18n scaffold
- Drizzle schema
- RSS source xəritəsi
- Homepage section-ları
- Header, Footer, MegaMenu

## [2026-05-09] - TASK-0102 Contact Lead Funnel

### Added
- Contact page lead funnel with KAZAN AI, WhatsApp, and Telegram channel cards.
- `POST /api/leads/track` records contact CTA clicks in `leads` with `source`, `channel`, `locale`, `user_agent`, and `ip_hash`.
- `leads` table mapping and `idx_leads_source_channel` migration.
- 4-language `contact.funnel` namespace in `messages/*.json`.
- Playwright checks for 4 locales and WhatsApp tracking payload.

### Changed
- Removed the visible phone card from contact page. WhatsApp remains available through a localized prefilled redirect.

## [2026-05-09] - TASK-0100 P&L Simulator i18n

### Changed
- P&L Simulator now fully uses i18n across AZ/RU/EN/TR with `Intl.NumberFormat` currency and percent output.
