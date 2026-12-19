# DK Agency — Sistem xəritəsi (avtomatik)

> `node scripts/generate-system-map.mjs` · 2026-12-19 ·  · 23fccd41
> **Qayda (Doğan 10.10.2026):** səhifəyə toxunmazdan əvvəl bu faylı oxu. Eyni işi görən başqa səhifə / komponent varsa, düzəlişi ORADA və ya ortaq komponentdə et — yeni yamaq yazma. İş bitəndə xəritəni yenidən yarat.

## Xülasə
- Ünvan: **139** (həqiqi səhifə 124, yönləndirmə 11, güzgü 4) · page faylı 259
- Dizayn (həqiqi səhifələr): v2 **103** · köhnə **0** · qarışıq **0** · işarəsiz 21
- Geri düyməsi yoxdur: **0** səhifə
- API: **118** route · yoxlanmamış qorumasız: **0** · qəsdən ictimai (səbəbli): 34
- Sənəd: 76 (+ 437 tapşırıq kartı)

## Eyni işi görən yerlər (dublikat riski)
| İş | Səhifələr | Komponentlər | API |
|---|---|---|---|
| P&L / gəlir-xərc | /marketinq/pl-simulyatoru, /toolkit/pnl-simulator, /toolkit/pnl, /b2b-panel/toolkit/pnl-simulator | 1: toolkit/pnl/PnlScenarioPanel.tsx | /api/marketing-tools/pnl-simulator |
| ROI / reklam gəliri | /franchise/roi-kalkulyatoru, /marketinq/reklam-roi, /marketinq/roi-kalkulator, /toolkit/qonaq-evi-roi-kalkulyatoru, /b2b-panel/toolkit/roi-calculator | 5: franchise/RoiCalculator.tsx, marketinq-ocagi/hubs/RoiHub.tsx, marketinq-ocagi/reklam-roi/ReklamRoiPage.tsx, marketinq/ROICalculatorV2.tsx, toolkit/GuesthouseRoiCalculator.tsx | /api/marketing-tools/promosyon-roi |
| Food cost / yemək xərci | /dashboard/food-cost, /toolkit/food-cost | 0:  | /api/food-cost |
| Şikayət | /marketinq/sikayat-analizi | 8: marketinq-ocagi/hubs/SikayetHub.tsx, marketinq-ocagi/sikayet-analitigi/SikayetAnalitiyiPage.tsx, marketinq-ocagi/sikayet-analitigi/SikayetForm.tsx, marketinq-ocagi/sikayet-analitigi/SikayetResult.tsx, marketinq-ocagi/sikayet-cavablandirici/ComplaintReplyPage.tsx, marketinq-ocagi/sikayet-cavablandirici/ComplaintReplyResults.tsx, marketinq-ocagi/sikayet-cavablandirici/SikayetForm.tsx, marketinq/ComplaintAnalysis.tsx | /api/ai/complaint-response, /api/marketing-tools/sikayet-analitigi |
| Menyu analitikası | /marketinq/menyu-analitik, /toolkit/menu-matrix | 2: marketinq-ocagi/menyu-analitigi/MenyuAnalitiyiPage.tsx, marketinq/MenuAnalytics.tsx | /api/marketing-tools/menyu-analitigi |
| Sezon | /marketinq/sezon-analitikasi | 5: marketinq-ocagi/hubs/SezonHub.tsx, marketinq-ocagi/sezon-analitikasi/SezonAnalitikasiPage.tsx, marketinq-ocagi/sezon-planlama/SezonForm.tsx, marketinq-ocagi/sezon-planlama/SezonPlanlamaPage.tsx, marketinq-ocagi/sezon-planlama/SezonResult.tsx | /api/marketing-tools/sezon-planlama |
| Lokasiya | /marketinq/lokasyon-analiz | 1: marketinq-ocagi/lokasyon-analiz/LokasyonAnalizPage.tsx | — |
| Audit / KST / yoxlama | /dashboard/aqta-checklist, /dashboard/auditor, /marketinq/restoran-audit, /toolkit/aqta-checklist | 4: marketinq-ocagi/kst-yoxlayici/KSTQuestionnaireForm.tsx, marketinq-ocagi/kst-yoxlayici/KSTResultCard.tsx, marketinq-ocagi/kst-yoxlayici/KSTYoxlayiciPage.tsx, marketinq-ocagi/restoran-audit/RestoranAuditPage.tsx | /api/marketing-tools/kst-yoxlayici |
| Elan / listing | /b2b-panel/ilanlarim/[id]/edit, /b2b-panel/ilanlarim/[id], /b2b-panel/ilanlarim, /b2b-panel/yeni-ilan, /dashboard/ilanlar/[id], /dashboard/ilanlar, /dashboard/ilanlar/whatsapp, /ilan-ver, /ilanlar/[slug], /ilanlar, /is-elanlari, /listings, /dashboard/ilanlar/yarat | 9: listings/CreateListingForm.tsx, listings/DevirAssessment.tsx, listings/LeadForm.tsx, listings/ListingCard.tsx, listings/ListingContactActions.tsx, listings/ListingDetailClient.tsx, listings/ListingForm.tsx, listings/ListingModal.tsx … | /api/listings/[id]/leads, /api/listings/[id]/reviews, /api/listings/[id], /api/listings/[id]/status, /api/listings/admin/whatsapp-import, /api/listings/batch-status, /api/listings |
| Faktura / qaimə | /b2b-panel/faturalar, /dashboard/fatura-kateqoriyalar, /dashboard/faturalar/[id], /dashboard/faturalar | 0:  | /api/invoice-categories, /api/invoice-ocr, /api/invoice-pdf, /api/invoices |
| Giriş / qeydiyyat | /auth/forgot-password, /auth/login, /auth/register, /forgot-password, /reset-password, /verify-email | 4: auth/AuthShell.tsx, auth/ForgotPasswordPageClient.tsx, auth/ResetPasswordPageClient.tsx, auth/VerifyEmailPageClient.tsx | /api/admin/members/[id]/reset-password, /api/auth/change-password, /api/auth/confirm, /api/auth/forgot-password, /api/auth/login, /api/auth/logout, /api/auth/me, /api/auth/register, /api/auth/reset-password, /api/auth/verify-email |
| Başabaş | /toolkit/basabas | 0:  | — |
| Persona | /marketinq/musteri-persona | 4: marketinq-ocagi/musteri-persona/MusteriPersonaPage.tsx, marketinq-ocagi/musteri-persona/PersonaForm.tsx, marketinq-ocagi/musteri-persona/PersonaResult.tsx, marketinq/CustomerPersona.tsx | /api/marketing-tools/musteri-persona |

## Saxta davranış taraması (UI olmayan şeyi «oldu» deyir)
Cəmi **1** yer. Hər biri ya düzəldilir, ya da kodda niyə qaldığı yazılır.
| Qayda | Fayl:sətir | Kod |
|---|---|---|
| Saxta gözləmə (setTimeout ilə «uğurlu») | `components/dashboard/TranslateAllButton.tsx:36` | `await new Promise((r) => setTimeout(r, 4000));` |

Əsaslandırılmış istisnalar (`fake-scan-ok`): **10**
- `components/analytics/PortalEngagementTracker.tsx:40` — analytics beacon, nothing is shown to the user
- `components/b2b-panel/B2BSidebar.tsx:182` — logout: the client session is cleared and the user redirected either way
- `components/dashboard/DashboardSidebar.tsx:144` — logout: the client session is cleared and the user redirected either way
- `components/dashboard/DashboardTopBar.tsx:140` — logout: the client session is cleared and the user redirected either way
- `components/kazan-ai/FloatingKazanWidget.tsx:171` — CTA analytics only — the visitor's WhatsApp/meeting step must not depend on it
- `components/layout/Header.tsx:199` — logout: client session cleared and redirected either way (protected file)
- `components/members/MemberLogoutButton.tsx:17` — logout: the client session is cleared and the user redirected either way
- `app/auth/login/page.tsx:168` — display-name sync only — role/login come from the signed JWT (TASK-0457)
- `app/dashboard/reklamlar/page.tsx:84` — the list is reloaded from the server right after, so the screen always shows the truth
- `app/dashboard/reklamlar/page.tsx:95` — reloaded from the server right after (a failed delete stays visible)

## Ölü düymə / link (basanda heç nə olmur)
Cəmi **1**.
- `—:0` — skan alınmadı: Error [ERR_MODULE_NOT_FOUND]: Cannot find package 'typescript' imported from /Us

## İstifadə olunmayan komponentlər (heç bir fayl import etmir)
Cəmi **10**. Silməzdən əvvəl dinamik import / string ilə çağırış yoxlanır.
- `components/AdsPreview.tsx`
- `components/StageSelector.tsx`
- `components/ToolkitShowcase.tsx`
- `components/blog/index.ts`
- `components/brand/WinterSnow.tsx`
- `components/home/PlatformCards.tsx`
- `components/home/design.tokens.ts`
- `components/news/NewsFeedRail.tsx`
- `components/types.ts`
- `components/ui/CookiesBanner.tsx`

## Ortaq UI variantları (bir olmalıdır)
- **Logo (DK işarəsi)** (7): `components/auth/AuthShell.tsx`, `components/b2b-panel/B2BSidebar.tsx`, `components/brand/DkMark.tsx`, `components/dashboard/DashboardSidebar.tsx`, `components/layout/Footer.tsx`, `components/layout/Header.tsx`, `app/haberler/[slug]/page.tsx`
- **Üst bar / header** (13): `components/dashboard/KazanSalesBoard.tsx`, `components/dashboard/supply/SuppliersTab.tsx`, `components/dashboard/ui/Charts.tsx`, `components/franchise/FranchiseEconomicsPreview.tsx`, `components/franchise/FranchiseProductTour.tsx`, `components/franchise/FranchiseRadarCatalog.tsx`, `components/franchise/RoiCalculator.tsx`, `components/layout/Header.tsx`, `components/listings/DevirAssessment.tsx`, `components/listings/ListingsShowcasePage.tsx`, `components/tanitim/TanitimStudio.tsx`, `components/toolkit/ProductStories.tsx`, `components/toolkit/ToolkitPreviews.tsx`
- **Geri düyməsi komponenti** (3): `components/inner/InnerParts.tsx`, `components/inner/PageBack.tsx`, `components/panel/PanelBackBar.tsx`
- **Yan menyu (sidebar)** (2): `components/b2b-panel/B2BSidebar.tsx`, `components/dashboard/DashboardSidebar.tsx`

## Səhifələr — bölmə üzrə
Sütunlar: **Növ** (səhifə / → yönləndirmə / güzgü) · **Dizayn** (v2 = krem + Inter + inner/v2 tokenləri; köhnə = navy/gold/serif/boz fon) · **Giriş** · **Geri** · **AZ** = faylda sabit Azərbaycan mətni (i18n olmalıdır).

### İctimai səhifələr — 28 ünvan (v2 16 · köhnə 0 · qarışıq 0)
| Ünvan | Növ | Dizayn | Giriş | Geri | AZ | Əsas komponent |
|---|---|---|---|---|---|---|
| `/` | səhifə | v2 | — | ✓ |  | ads/AdSlot.tsx, home/v2/HomeV2.tsx, home/v2/homeV2.module.css |
| `/about` | → /haqqimizda | — | — | ✗ |  |  |
| `/admin/leads` (yalnız /az-ru…) | güzgü | v2 | — | ✗ |  |  |
| `/contact` | → /elaqe | — | — | ✗ |  |  |
| `/cookies` | səhifə | — | — | ✓ | 2 | legal/LegalPageLayout.tsx |
| `/elaqe` | səhifə | v2 | — | ✓ |  | contact/ContactFunnel.tsx, home/v2/font.ts |
| `/email-preferences` | səhifə | v2 | — | ✓ |  | inner/PageBack.tsx, home/v2/homeV2.module.css, inner/inner.module.css |
| `/forgot-password` | səhifə | v2 | — | ✓ |  | auth/ForgotPasswordPageClient.tsx |
| `/haqqimizda` | səhifə | v2 | — | ✓ |  | home/v2/homeV2.module.css, home/v2/font.ts, inner/InnerParts.tsx |
| `/is-elanlari` | səhifə | v2 | — | ✓ |  | jobs/JobsPage.tsx, inner/PageBack.tsx |
| `/kazan-ai` | səhifə | v2 | — | ✓ |  | kazan-ai/KazanAiChatClient.tsx, inner/PageBack.tsx |
| `/kitablar` | səhifə | v2 | — | ✓ |  | books/BooksPage.tsx |
| `/listings` | → /ilanlar | — | — | ✗ |  |  |
| `/news` | → /haberler | — | — | ✗ |  |  |
| `/pricing` | səhifə | v2 | — | ✓ |  | pricing/PricingPage.tsx, inner/PageBack.tsx |
| `/privacy` | səhifə | — | — | ✓ | 2 | legal/LegalPageLayout.tsx |
| `/qiymet` | səhifə | v2 | — | ✓ | 66 | inner/PageBack.tsx, home/v2/homeV2.module.css, inner/inner.module.css |
| `/randevu` | səhifə | — | — | ✓ | 2 | inner/PageBack.tsx |
| `/reset-password` | səhifə | v2 | — | ✓ |  | auth/ResetPasswordPageClient.tsx |
| `/sedd-rozeti` | səhifə | v2 | — | ✓ |  | inner/PageBack.tsx, home/v2/homeV2.module.css, inner/inner.module.css |
| `/sektor` | səhifə | — | — | ✓ |  | inner/PageBack.tsx |
| `/sektor/[slug]` | səhifə | — | — | ✓ | 1 | sektor/SektorLanding.tsx, inner/PageBack.tsx |
| `/settings` | səhifə | v2 | səhifədə | ✓ |  | settings/SettingsPageClient.tsx |
| `/tanitim` | səhifə | v2 | — | ✓ |  | tanitim/TanitimStudio.tsx |
| `/terefdashlar` | səhifə | v2 | — | ✓ | 3 | shared/ComingSoon.tsx |
| `/terms` | səhifə | — | — | ✓ | 2 | legal/LegalPageLayout.tsx |
| `/uzvluk` | səhifə | — | səhifədə | ✓ |  | members/CheckoutActions.tsx, members/MemberLogoutButton.tsx, inner/PageBack.tsx |
| `/verify-email` | səhifə | v2 | — | ✓ |  | auth/VerifyEmailPageClient.tsx |

### Giriş / qeydiyyat — 3 ünvan (v2 2 · köhnə 0 · qarışıq 0)
| Ünvan | Növ | Dizayn | Giriş | Geri | AZ | Əsas komponent |
|---|---|---|---|---|---|---|
| `/auth/forgot-password` | güzgü | — | — | ✗ |  |  |
| `/auth/login` | səhifə | v2 | — | ✓ | 25 | auth/AuthShell.tsx |
| `/auth/register` | səhifə | v2 | — | ✓ | 54 | auth/AuthShell.tsx |

### Müştəri paneli (b2b-panel) — 27 ünvan (v2 16 · köhnə 0 · qarışıq 0)
| Ünvan | Növ | Dizayn | Giriş | Geri | AZ | Əsas komponent |
|---|---|---|---|---|---|---|
| `/b2b-panel` | səhifə | — | layout (/b2b-panel) | — (panel ana səhifəsi) | 1 | dashboard/RecommendationWidget.tsx, dashboard/NudgeBanner.tsx |
| `/b2b-panel/[slug]` (yalnız kök) | səhifə | — | layout (/b2b-panel) | ✓ |  |  |
| `/b2b-panel/analizler` (yalnız kök) | səhifə | — | layout (/b2b-panel) | ✓ | 5 |  |
| `/b2b-panel/ayarlar` (yalnız kök) | səhifə | — | layout (/b2b-panel) | ✓ | 26 |  |
| `/b2b-panel/bildirimler` | səhifə | — | layout (/b2b-panel) | ✓ | 2 | b2b-panel/useOwnerListings.ts |
| `/b2b-panel/destek` (yalnız kök) | səhifə | v2 | layout (/b2b-panel) | ✓ | 1 |  |
| `/b2b-panel/faturalar` | səhifə | — | layout (/b2b-panel) | ✓ |  | LaunchCampaignBanner.tsx |
| `/b2b-panel/favoriler` (yalnız kök) | səhifə | v2 | layout (/b2b-panel) | ✓ | 2 | listings/ListingCard.tsx, listings/ListingModal.tsx |
| `/b2b-panel/ilanlarim` | səhifə | v2 | layout (/b2b-panel) | ✓ | 46 |  |
| `/b2b-panel/ilanlarim/[id]` | səhifə | v2 | layout (/b2b-panel) | ✓ | 31 |  |
| `/b2b-panel/ilanlarim/[id]/edit` | səhifə | v2 | layout (/b2b-panel) | ✓ | 19 | listings/ListingForm.tsx |
| `/b2b-panel/marketinq-ocagi` | səhifə | v2 | layout (/b2b-panel) | ✓ | 100 | home/v2/homeV2.module.css, marketinq-ocagi/MarketinqV2.tsx |
| `/b2b-panel/marketinq-ocagi/[slug]` | səhifə | v2 | layout (/b2b-panel) | ✓ | 112 | marketinq-ocagi/MarketinqV2.tsx, marketinq-ocagi/sosial-metrik/SosialMetrikPage.tsx, marketinq-ocagi/marka-kompasi/MarkaKompasiPage.tsx |
| `/b2b-panel/mesajlar` | → /${locale} | — | layout (/b2b-panel) | ✓ |  |  |
| `/b2b-panel/profil` (yalnız kök) | səhifə | — | layout (/b2b-panel) | ✓ | 40 |  |
| `/b2b-panel/teklifler` | səhifə | — | layout (/b2b-panel) | ✓ |  | b2b-panel/useOwnerListings.ts |
| `/b2b-panel/toolkit` | → /toolkit | — | layout (/b2b-panel) | ✓ |  |  |
| `/b2b-panel/toolkit/financial-health` (yalnız kök) | səhifə | v2 | layout (/b2b-panel) | ✓ | 3 | shared/ComingSoon.tsx |
| `/b2b-panel/toolkit/franchise-readiness` (yalnız kök) | səhifə | v2 | layout (/b2b-panel) | ✓ | 3 | shared/ComingSoon.tsx |
| `/b2b-panel/toolkit/inventory` (yalnız kök) | səhifə | v2 | layout (/b2b-panel) | ✓ | 3 | shared/ComingSoon.tsx |
| `/b2b-panel/toolkit/lsm-planner` (yalnız kök) | səhifə | v2 | layout (/b2b-panel) | ✓ | 3 | shared/ComingSoon.tsx |
| `/b2b-panel/toolkit/operational-audit` (yalnız kök) | səhifə | v2 | layout (/b2b-panel) | ✓ | 2 | shared/ComingSoon.tsx |
| `/b2b-panel/toolkit/pnl-simulator` (yalnız kök) | səhifə | v2 | layout (/b2b-panel) | ✓ | 2 | shared/ComingSoon.tsx |
| `/b2b-panel/toolkit/roi-calculator` (yalnız kök) | səhifə | — | layout (/b2b-panel) | ✓ | 15 |  |
| `/b2b-panel/toolkit/talent-up` (yalnız kök) | səhifə | v2 | layout (/b2b-panel) | ✓ | 2 | shared/ComingSoon.tsx |
| `/b2b-panel/toolkit/workforce` (yalnız kök) | səhifə | v2 | layout (/b2b-panel) | ✓ | 3 | shared/ComingSoon.tsx |
| `/b2b-panel/yeni-ilan` | səhifə | v2 | səhifədə | ✓ |  | listings/CreateListingForm.tsx |

### Bloq / xəbərlər — 6 ünvan (v2 4 · köhnə 0 · qarışıq 0)
| Ünvan | Növ | Dizayn | Giriş | Geri | AZ | Əsas komponent |
|---|---|---|---|---|---|---|
| `/blog` | səhifə | v2 | — | ✓ |  | inner/InnerParts.tsx, blog/BlogDirectory.tsx |
| `/blog/[slug]` | səhifə | v2 | səhifədə | ✓ | 2 | ui/FounderAvatar.tsx, ads/AdSlot.tsx, blog/MarkdownRenderer.tsx |
| `/haberler` | səhifə | v2 | — | ✓ | 2 | ads/AdSlot.tsx, news/MansetVitrin.tsx, news/NewsArchive.tsx |
| `/haberler/[slug]` | səhifə | v2 | səhifədə | ✓ |  | news/BlogContentWrapper.tsx, ads/AdSlot.tsx, blog/MarkdownRenderer.tsx |
| `/xeberler` | → /haberler | — | — | ✗ |  |  |
| `/xeberler/[slug]` (yalnız kök) | güzgü | v2 | — | ✓ |  |  |

### Admin (dashboard) — 34 ünvan (v2 26 · köhnə 0 · qarışıq 0)
| Ünvan | Növ | Dizayn | Giriş | Geri | AZ | Əsas komponent |
|---|---|---|---|---|---|---|
| `/dashboard` | səhifə | v2 | səhifədə | — (panel ana səhifəsi) | 51 | dashboard/ui/Charts.tsx |
| `/dashboard/aqta-checklist` | səhifə | v2 | layout (/dashboard) | ✓ | 139 |  |
| `/dashboard/audit-logs` | səhifə | v2 | layout (/dashboard) | ✓ |  |  |
| `/dashboard/auditor` | səhifə | v2 | layout (/dashboard) | ✓ | 3 |  |
| `/dashboard/ayarlar` | səhifə | v2 | layout (/dashboard) | ✓ | 5 |  |
| `/dashboard/blog` | səhifə | v2 | layout (/dashboard) | ✓ | 11 |  |
| `/dashboard/blog/[slug]` | səhifə | v2 | səhifədə | ✓ | 2 | dashboard/BlogEditorForm.tsx |
| `/dashboard/blog/new` | səhifə | v2 | layout (/dashboard) | ✓ | 1 | dashboard/BlogEditorForm.tsx |
| `/dashboard/blog/translation-status` | səhifə | v2 | səhifədə | ✓ | 12 | dashboard/TranslateAllButton.tsx, dashboard/MigrateStructureButtons.tsx |
| `/dashboard/blog/yeni` | güzgü | — | layout (/dashboard) | ✗ |  |  |
| `/dashboard/contact-tracking` | səhifə | v2 | səhifədə | ✓ | 12 |  |
| `/dashboard/fatura-kateqoriyalar` | səhifə | — | layout (/dashboard) | ✓ | 13 |  |
| `/dashboard/faturalar` | səhifə | — | layout (/dashboard) | ✓ | 4 |  |
| `/dashboard/faturalar/[id]` | səhifə | — | layout (/dashboard) | ✓ | 16 |  |
| `/dashboard/food-cost` | səhifə | v2 | layout (/dashboard) | ✓ |  |  |
| `/dashboard/franchise-leads` | səhifə | v2 | səhifədə | ✓ | 7 |  |
| `/dashboard/funnel` | → /auth/login | v2 | səhifədə | ✓ |  | dashboard/ActivationFunnelWidget.tsx |
| `/dashboard/ilanlar` | səhifə | v2 | layout (/dashboard) | ✓ | 49 |  |
| `/dashboard/ilanlar/[id]` | səhifə | v2 | layout (/dashboard) | ✓ | 15 |  |
| `/dashboard/ilanlar/whatsapp` | səhifə | v2 | layout (/dashboard) | ✓ | 72 |  |
| `/dashboard/ilanlar/yarat` (yalnız kök) | səhifə | v2 | layout (/dashboard) | ✓ |  | listings/CreateListingForm.tsx |
| `/dashboard/kazan-leads` | səhifə | v2 | səhifədə | ✓ |  | dashboard/KazanSalesBoard.tsx |
| `/dashboard/marketinq-ocagi` | → /b2b-panel/marketinq-ocagi | — | layout (/dashboard) | ✓ |  |  |
| `/dashboard/marketinq-ocagi/[slug]` | → /b2b-panel/marketinq-ocagi/${encodeURIComponent(slug)} | — | layout (/dashboard) | ✓ |  |  |
| `/dashboard/muracietler` | səhifə | v2 | səhifədə | ✓ |  |  |
| `/dashboard/profil-onay` (yalnız kök) | səhifə | v2 | layout (/dashboard) | ✓ | 20 |  |
| `/dashboard/reklamlar` | səhifə | — | layout (/dashboard) | ✓ | 12 |  |
| `/dashboard/techizatcilar` | səhifə | v2 | səhifədə | ✓ |  | dashboard/supply/SupplyBoard.tsx |
| `/dashboard/users` | səhifə | v2 | layout (/dashboard) | ✓ |  | dashboard/MembersTable.tsx, dashboard/AddMemberModal.tsx |
| `/dashboard/users/[id]` | səhifə | v2 | layout (/dashboard) | ✓ | 2 |  |
| `/dashboard/xeberler` | səhifə | v2 | layout (/dashboard) | ✓ | 105 |  |
| `/dashboard/xeberler/[id]` | səhifə | v2 | səhifədə | ✓ | 1 | dashboard/NewsEditorForm.tsx |
| `/dashboard/xeberler/rss` | səhifə | v2 | səhifədə | ✓ |  |  |
| `/dashboard/xeberler/yeni` | səhifə | v2 | layout (/dashboard) | ✓ | 1 | dashboard/NewsEditorForm.tsx |

### Franchise — 6 ünvan (v2 6 · köhnə 0 · qarışıq 0)
| Ünvan | Növ | Dizayn | Giriş | Geri | AZ | Əsas komponent |
|---|---|---|---|---|---|---|
| `/franchise` | səhifə | v2 | — | ✓ |  | books/BooksPromo.tsx, home/v2/font.ts, inner/InnerParts.tsx |
| `/franchise/alici-cheklisti` | səhifə | v2 | — | ✓ |  | franchise/FranchiseToolShell.tsx, franchise/BuyerChecklist.tsx |
| `/franchise/francbuk-generatoru` | səhifə | v2 | — | ✓ |  | franchise/FranchiseToolShell.tsx, franchise/FranchbookGenerator.tsx |
| `/franchise/hazirliq-testi` | səhifə | v2 | — | ✓ |  | franchise/FranchiseToolShell.tsx, franchise/ReadinessQuiz.tsx |
| `/franchise/radar` | səhifə | v2 | — | ✓ |  | franchise/FranchiseToolShell.tsx, franchise/FranchiseRadarCatalog.tsx |
| `/franchise/roi-kalkulyatoru` | səhifə | v2 | — | ✓ |  | franchise/FranchiseToolShell.tsx, franchise/franchiseTools.module.css, franchise/RoiCalculator.tsx |

### Elanlar — 3 ünvan (v2 3 · köhnə 0 · qarışıq 0)
| Ünvan | Növ | Dizayn | Giriş | Geri | AZ | Əsas komponent |
|---|---|---|---|---|---|---|
| `/ilan-ver` | səhifə | v2 | səhifədə | ✓ |  | listings/CreateListingForm.tsx, inner/PageBack.tsx, home/v2/homeV2.module.css |
| `/ilanlar` | səhifə | v2 | — | ✓ | 2 | listings/ListingsShowcasePage.tsx |
| `/ilanlar/[slug]` | səhifə | v2 | — | ✓ |  | listings/ListingDetailClient.tsx |

### Marketinq (ictimai) — 12 ünvan (v2 10 · köhnə 0 · qarışıq 0)
| Ünvan | Növ | Dizayn | Giriş | Geri | AZ | Əsas komponent |
|---|---|---|---|---|---|---|
| `/marketinq` | səhifə | — | — | ✓ | 14 | inner/PageBack.tsx |
| `/marketinq/lokasyon-analiz` | səhifə | v2 | səhifədə | ✓ |  | marketinq-ocagi/lokasyon-analiz/LokasyonAnalizPage.tsx |
| `/marketinq/menyu-analitik` | səhifə | v2 | səhifədə | ✓ |  | marketinq/MenuAnalytics.tsx |
| `/marketinq/musteri-persona` | səhifə | v2 | səhifədə | ✓ |  | marketinq/CustomerPersona.tsx |
| `/marketinq/pl-simulyatoru` | → /toolkit/pnl | — | — | ✓ |  |  |
| `/marketinq/reklam-roi` | səhifə | v2 | səhifədə | ✓ |  | marketinq-ocagi/hubs/RoiHub.tsx |
| `/marketinq/restoran-audit` | səhifə | v2 | səhifədə | ✓ |  | marketinq-ocagi/hubs/AuditHub.tsx |
| `/marketinq/roi-kalkulator` | səhifə | v2 | səhifədə | ✓ |  | marketinq-ocagi/hubs/RoiHub.tsx |
| `/marketinq/sezon-analitikasi` | səhifə | v2 | səhifədə | ✓ |  | marketinq-ocagi/hubs/SezonHub.tsx |
| `/marketinq/sikayat-analizi` | səhifə | v2 | səhifədə | ✓ |  | marketinq-ocagi/hubs/SikayetHub.tsx, marketinq-ocagi/sikayet-cavablandirici/ComplaintReplyPage.tsx |
| `/marketinq/sosial-metrik` | səhifə | v2 | səhifədə | ✓ |  | marketinq-ocagi/sosial-metrik/SosialMetrikPage.tsx |
| `/marketinq/trend-analiz` | səhifə | v2 | səhifədə | ✓ |  | marketinq-ocagi/trend-analiz/TrendAnalizPage.tsx |

### Toolkit — 20 ünvan (v2 20 · köhnə 0 · qarışıq 0)
| Ünvan | Növ | Dizayn | Giriş | Geri | AZ | Əsas komponent |
|---|---|---|---|---|---|---|
| `/toolkit` | səhifə | v2 | — | ✓ |  | toolkit/ToolkitDirectory.tsx |
| `/toolkit/addim-xerci` | səhifə | v2 | — | ✓ |  | toolkit/ToolkitStudioLayout.tsx, toolkit/DecimalInput.tsx, toolkit/ToolResetControls.tsx |
| `/toolkit/aqta-checklist` | səhifə | v2 | — | ✓ |  | toolkit/ToolkitStudioLayout.tsx, toolkit/ToolResetControls.tsx |
| `/toolkit/basabas` | səhifə | v2 | — | ✓ |  | toolkit/ToolkitStudioLayout.tsx, toolkit/DecimalInput.tsx, toolkit/ToolResetControls.tsx |
| `/toolkit/branding-guide` | səhifə | v2 | — | ✓ |  | toolkit/ToolkitStudioLayout.tsx, toolkit/ToolResetControls.tsx |
| `/toolkit/checklist` | səhifə | v2 | — | ✓ | 2 |  |
| `/toolkit/delivery-calc` | səhifə | v2 | — | ✓ |  | toolkit/ToolkitStudioLayout.tsx, toolkit/DecimalInput.tsx, toolkit/ToolResetControls.tsx |
| `/toolkit/excel-sablonlar` | səhifə | v2 | səhifədə | ✓ | 2 | home/v2/homeV2.module.css, home/v2/font.ts, inner/InnerParts.tsx |
| `/toolkit/food-cost` | səhifə | v2 | — | ✓ | 2 |  |
| `/toolkit/insaat-checklist` | səhifə | v2 | — | ✓ |  | toolkit/ToolkitStudioLayout.tsx, toolkit/ToolResetControls.tsx, toolkit/AssumptionsPanel.tsx |
| `/toolkit/menu-matrix` | səhifə | v2 | — | ✓ |  | toolkit/ToolkitStudioLayout.tsx, toolkit/ToolResetControls.tsx, toolkit/DecimalInput.tsx |
| `/toolkit/metbex-istasyon` | səhifə | v2 | — | ✓ | 2 | marketinq-ocagi/metbex-istasyon/MetbexIstasyonPage.tsx |
| `/toolkit/ota-hazirlig-testi` | səhifə | v2 | — | ✓ |  | toolkit/OtaReadinessQuiz.tsx, toolkit/ToolPageShell.tsx |
| `/toolkit/otel-hazirlig-testi` | səhifə | v2 | — | ✓ |  | toolkit/HotelReadinessQuiz.tsx, toolkit/ToolPageShell.tsx |
| `/toolkit/personel-planlayici` | səhifə | v2 | — | ✓ | 2 | marketinq-ocagi/personel-planlayici/PersonelPlanlayiciPage.tsx |
| `/toolkit/pnl` | səhifə | v2 | — | ✓ | 2 |  |
| `/toolkit/pnl-simulator` | səhifə | v2 | — | ✓ | 2 |  |
| `/toolkit/qonaq-evi-roi-kalkulyatoru` | səhifə | v2 | — | ✓ |  | toolkit/GuesthouseRoiCalculator.tsx, toolkit/ToolPageShell.tsx |
| `/toolkit/staff-retention` | səhifə | v2 | — | ✓ |  | toolkit/ToolkitStudioLayout.tsx, toolkit/DecimalInput.tsx, toolkit/ToolResetControls.tsx |
| `/toolkit/whatsapp-template-paketi` | səhifə | v2 | — | ✓ |  | toolkit/WhatsappTemplatesPanel.tsx, toolkit/ToolPageShell.tsx |

## API — qoruma işarəsi olmayan route-lar
İctimai (lead forması, ictimai elan siyahısı, tracking, cron-un özü və s.) normaldır. Admin/üzv datası qaytaran varsa — dərhal düzəlt.
| Route | Metod | Fayl | Qəsdən ictimai — səbəb (`public-ok:`) |
|---|---|---|---|
| `/api/ads/[id]/click` | GET | app/api/ads/[id]/click/route.ts | ad click → 302 to the ad target (http/https only), counts the click |
| `/api/ads/[id]/impression` | POST | app/api/ads/[id]/impression/route.ts | best-effort ad impression counter, returns nothing |
| `/api/analytics/track` | POST | app/api/analytics/track/route.ts | anonymous page-event beacon (sendBeacon), writes one row, returns nothing. |
| `/api/auth/confirm` | GET | app/api/auth/confirm/route.ts | e-mail verification link target (DB token), rate-limited |
| `/api/auth/forgot-password` | POST | app/api/auth/forgot-password/route.ts | password reset request, rate-limited, same answer for unknown e-mails |
| `/api/auth/login` | POST | app/api/auth/login/route.ts | login, rate-limited 5 / 15 min |
| `/api/auth/logout` | POST | app/api/auth/logout/route.ts | clears the caller's own cookie |
| `/api/auth/me` | GET | app/api/auth/me/route.ts | returns only the caller's own identity from their signed cookie |
| `/api/auth/register` | POST | app/api/auth/register/route.ts | registration, rate-limited 3 / hour |
| `/api/auth/reset-password` | POST | app/api/auth/reset-password/route.ts | password reset with a DB token, rate-limited |
| `/api/auth` | POST, GET | app/api/auth/route.ts | legacy combined auth actions; login, register and reset request rate-limited, tokens checked in DB / signature |
| `/api/auth/verify-email` | POST | app/api/auth/verify-email/route.ts | retired. TASK-0530: this checked an in-memory mock token store (lib/auth/mock-state), so a real |
| `/api/email/preferences` | GET, POST | app/api/email/preferences/route.ts | e-mail preferences by the unsubscribe token from the e-mail link |
| `/api/email/unsubscribe` | GET, POST | app/api/email/unsubscribe/route.ts | one-click unsubscribe by the token from the e-mail link |
| `/api/franchise/readiness-report` | POST | app/api/franchise/readiness-report/route.ts | free quiz AI report, rate-limited 10 / hour, inputs capped (TASK-0530) |
| `/api/franchise/result-card` | GET | app/api/franchise/result-card/route.tsx | share image drawn from query params, no data read |
| `/api/health` | GET | app/api/health/route.ts | uptime check |
| `/api/kazan-ai` | POST | app/api/kazan-ai/route.ts | public KAZAN assistant, rate-limited 30 / min per IP |
| `/api/lead/franchise-radar` | POST | app/api/lead/franchise-radar/route.ts | public lead form, rate-limited |
| `/api/lead/ota-guide` | POST | app/api/lead/ota-guide/route.ts | public lead form, rate-limited |
| `/api/leads/message` | POST | app/api/leads/message/route.ts | anonymous visitors write to the owner; rate-limited + honeypot. |
| `/api/leads/track` | POST | app/api/leads/track/route.ts | contact-button click counter (no data returned). TASK-0530: it writes a row and e-mails / |
| `/api/leads/whatsapp` | GET | app/api/leads/whatsapp/route.ts | a plain link on every page; the redirect always works. TASK-0530: bots and more than |
| `/api/member/auth` | POST | app/api/member/auth/route.ts | legacy member login, rate-limited (TASK-0530) |
| `/api/member/checkout` | POST | app/api/member/checkout/route.ts | returns the checkout link for a plan, no data read |
| `/api/member/lead` | POST | app/api/member/lead/route.ts | public lead form, rate-limited |
| `/api/news/[slug]` | GET | app/api/news/[slug]/route.ts | one approved news story (same data as the public /haberler/[slug] page). |
| `/api/news/card/[id]` | GET | app/api/news/card/[id]/route.tsx | social image of an approved story (Meta fetches it by public URL) |
| `/api/news` | GET | app/api/news/route.ts | approved news list (same data as /haberler) |
| `/api/newsletter/digest` | GET | app/api/newsletter/digest/route.ts | the 3 newest approved stories (public data). TASK-0530: before, a «stub» that returned |
| `/api/newsletter/subscribe` | POST | app/api/newsletter/subscribe/route.ts | newsletter sign-up, rate-limited |
| `/api/rss/haberler` | GET | app/api/rss/haberler/route.ts | RSS of approved news (same as the public /haberler page). TASK-0530: ?locale= picks the |
| `/api/rss/xeberler/[locale]` | GET | app/api/rss/xeberler/[locale]/route.ts | per-language address of the approved-news RSS (see ../route.ts). |
| `/api/rss/xeberler` |  | app/api/rss/xeberler/route.ts | legacy RSS address — TASK-0530: now the real approved-news feed (before: static sample |

## Sənədlər, araşdırmalar, qərarlar — işə başlamazdan əvvəl oxu
| Fayl | Başlıq | Son dəyişiklik | Sətir |
|---|---|---|---|
| `docs/ADR/0001-nextjs-app-router.md` | ADR-001: Next.js + App Router | 2026-05-27 | 29 |
| `docs/ADR/0002-custom-auth.md` | ADR-0002: Custom JWT Auth Instead of NextAuth | 2026-05-27 | 27 |
| `docs/ADR/0003-drizzle-orm.md` | ADR-0003: Drizzle ORM Over Prisma | 2026-05-27 | 27 |
| `docs/ADR/0004-neon-postgresql.md` | ADR-0004: Neon Serverless PostgreSQL | 2026-05-27 | 27 |
| `docs/ADR/0005-hostinger-deploy.md` | ADR-0005: Hostinger Over Vercel for Deployment | 2026-05-27 | 26 |
| `docs/ADR/0006-four-languages.md` | ADR-0006: Four-Locale i18n Strategy | 2026-05-27 | 28 |
| `docs/ADR/0007-ahilik-tier.md` | ADR-0007: Ahilik Guild Naming for Membership Tiers | 2026-05-27 | 27 |
| `docs/ADR/0008-i18n-pattern-a.md` | ADR-0008: i18n Pattern Hierarchy | 2026-05-27 | 28 |
| `docs/ADR/0009-deepseek-primary.md` | ADR-0009: DeepSeek as Primary AI Model with Claude Fallback | 2026-05-27 | 28 |
| `docs/ADR/0010-yandex-metrica-kvkk.md` | ADR-0010: Yandex Metrica with KVKK Consent Gating | 2026-05-27 | 28 |
| `docs/ADR/0011-kazan-context-injection.md` | ADR-0011: URL Query Param Context Injection for KAZAN AI | 2026-05-27 | 29 |
| `docs/ADR/0012-metro-3-block.md` | ADR-0012: Metro 3-Block Tool Description Format | 2026-05-27 | 29 |
| `docs/ADR/0013-dk-validator.md` | ADR-0013: DK Validator Agent as Pre-Merge Quality Gate | 2026-05-27 | 32 |
| `docs/ADR/0014-task-card-system.md` | ADR-0014: Task Card System for Work Tracking | 2026-05-27 | 29 |
| `docs/ADR/0015-auto-approve-mode.md` | ADR-0015: Claude Code Auto-Approve Mode | 2026-05-27 | 28 |
| `docs/ADR/0016-dashboard-route-pruning.md` | ADR-0016: Dashboard route təmizliyi — saxta səhifələr silinir, real olanlar menyuya, sideb | 2026-09-13 | 39 |
| `docs/ADR/0017-landing-v2-identity-and-channels.md` | ADR-0017: Landing v2 — HoReCa food-cost kimliyi, Kutlerri/R365 dizayn dili, sahib kanallar | 2026-10-09 | 37 |
| `docs/ADR/README.md` | Architecture Decision Records (ADR) | 2026-10-08 | 37 |
| `docs/ADR/_TEMPLATE.md` | ADR-NNNN: {Başlıq} | 2026-05-27 | 25 |
| `docs/API-MAP.md` | API Map — DK Agency Platform | 2026-05-27 | 167 |
| `docs/ARCHITECTURE/SYSTEM-MAP.md` | DK Agency — Sistem xəritəsi (avtomatik) | 2026-12-19 | 366 |
| `docs/BLOG-CITATION-AUDIT.md` | Blog Atıf (Citation) Auditi — Tiered | 2026-06-06 | 73 |
| `docs/BRAND-GUIDE.md` | DK Agency -- Marka Qaydalari | 2026-03-24 | 47 |
| `docs/CHANGELOG.md` | CHANGELOG | 2026-12-19 | 707 |
| `docs/CLAUDE-DESIGN.md` | CLAUDE DESIGN | 2026-06-03 | 11 |
| `docs/CODING-STANDARDS.md` | DK Agency -- Kod Yazma Qaydalari | 2026-03-24 | 35 |
| `docs/DATA-MODEL.md` | DK Agency Data Model | 2026-05-27 | 147 |
| `docs/DECISIONS.md` | DECISIONS | 2026-05-27 | 6 |
| `docs/DELIVERY-SYSTEM.md` | Delivery System (No-Regression Mode) | 2026-02-22 | 51 |
| `docs/DEPLOYMENT.md` | DK Agency Deployment Guide | 2026-09-13 | 132 |
| `docs/DEVLOG.md` | DK Agency Platform — Dev Log | 2026-12-19 | 1291 |
| `docs/ENV-SETUP.md` | Environment Setup | 2026-04-24 | 23 |
| `docs/FATURA-OCR-MASTERPLAN.md` | FATURA OCR MASTERPLAN — DK Agency | 2026-04-29 | 802 |
| `docs/HANDOFF-11-IYUN-2026.md` | HANDOFF — 11 İyun 2026 Sessiyası | 2026-06-11 | 129 |
| `docs/HANDOFF.md` | TASK-0554 — 2026-11-04 (prepared for review) | 2026-11-04 | 619 |
| `docs/I18N-AUDIT.md` | i18n Component-Level Audit | 2026-05-08 | 153 |
| `docs/LESSONS.md` | DK Agency — Acı Dərslər (yeni task-dan əvvəl oxu) | 2026-11-08 | 444 |
| `docs/MARKETINQ_OCAGI_SPEC.md` | Marketinq Ocagi — Texniki Spec | 2026-05-11 | 238 |
| `docs/ONBOARDING.md` | DK Agency Onboarding — 5 Dəqiqəlik Başlangıc | 2026-05-27 | 88 |
| `docs/PLATFORM-STANDARDS.md` | Platform Standards (SEO + Security + Mobile + PWA) | 2026-02-22 | 48 |
| `docs/PROTECTED.md` | Protected Files — Toxunulmaz | 2026-05-28 | 35 |
| `docs/README.md` | DK Agency Documentation | 2026-05-27 | 55 |
| `docs/REPO-GOVERNANCE.md` | REPO GOVERNANCE | 2026-10-04 | 29 |
| `docs/RSS-SOURCES.md` | RSS Mənbələri — Xəbər Aqreqasiyası | 2026-11-05 | 46 |
| `docs/RUNBOOK.md` | RUNBOOK | 2026-12-18 | 75 |
| `docs/SKILL-MATRIX.md` | DK Agency Skill Matrix (v1) | 2026-06-07 | 80 |
| `docs/STATE.md` | STATE | 2026-12-14 | 391 |
| `docs/SYSTEM-AUDIT.md` | DK Agency — System Audit (CANLI) | 2026-12-15 | 76 |
| `docs/TASK-CARD-TEMPLATE.md` | Task Card Template | 2026-03-26 | 15 |
| `docs/TECH_DEBT.md` | Tech Debt Registry — DK Agency Platform | 2026-09-29 | 281 |
| `docs/XEBER-TERCUME-SISTEMI.md` | Xəbər Tərcümə Sistemi — Texniki Sənəd | 2026-03-26 | 142 |
| `docs/devir-satis-spec.md` | DK Agency Devir & Satis Feature Spec | 2026-03-28 | 874 |
| `docs/handoff/TASK-0157C-CONTINUATION.md` | TASK-0157C Continuation — Dashboard i18n Remaining 5 Files | 2026-05-22 | 111 |
| `docs/kazan-kb-v2.md` | KAZAN AI Knowledge Base v2 | 2026-04-27 | 61 |
| `docs/member-env-checklist.md` | Member Env Checklist | 2026-03-26 | 58 |
| `docs/n8n/SETUP.md` | n8n RSS Auto-Fetch — Setup Rehberi | 2026-04-27 | 93 |
| `docs/ops/kazan-sales-followup.md` | DK Agency — satış izləməsi (TASK-0560) | 2026-11-16 | 45 |
| `docs/ops/news-pipeline-reliability.md` | TASK-0553 — News pipeline rollout and recovery | 2026-11-04 | 50 |
| `docs/ops/official-news-coverage.md` | TASK-0554 — Official press coverage | 2026-11-04 | 46 |
| `docs/reports/2026-06-10-news-editor-deploy.md` | 2026-06-10 — Manuel Haber Editörü Deploy + Hotfix Raporu | 2026-06-10 | 348 |
| `docs/reports/2026-10-09-marketinq-ocagi-audit.md` | Marketinq Ocağı (24 alət) — audit + dünya araşdırması (09.10.2026) | 2026-10-09 | 36 |
| `docs/reports/2026-10-11-article-pages-research.md` | Blog və xəbər səhifələri — dizayn araşdırması (2026-10-11, TASK-0542) | 2026-10-11 | 26 |
| `docs/reports/2026-10-11-blog-content-audit.md` | Bloq məzmun auditi — 37 yazı (2026-10-11, TASK-0545) | 2026-10-11 | 25 |
| `docs/reports/2026-10-11-owner-nory-marginedge.md` | Rəqib araşdırması — Owner.com, Nory, MarginEdge (2026-10-11) | 2026-10-11 | 23 |
| `docs/reports/2026-10-11-whatsapp-automation.md` | WhatsApp avtomatlaşdırması — araşdırma (2026-10-11, TASK-0540) | 2026-10-11 | 31 |
| `docs/reports/2026-12-11-devir-business-model.md` | Devir qərar dəstəyi — araşdırma və mərhələli biznes modeli | 2026-12-11 | 72 |
| `docs/reports/2026-12-11-franchise-saas-benchmark.md` | Franchise SaaS — restaurant operations and product benchmark | 2026-12-12 | 95 |
| `docs/reports/2026-12-11-franchise-ui-ux-review.md` | TASK-0583 — Franchise UI/UX expert review | 2026-12-12 | 55 |
| `docs/reports/2026-12-11-listing-contact-design.md` | Elan əlaqə axını — dizayn baxışı | 2026-12-11 | 53 |
| `docs/reports/2026-12-11-live-snow-check.md` | Live snowfall check — 11 December 2026 | 2026-12-11 | 6 |
| `docs/reports/2026-12-11-marketplace-design-reference.md` | Marketplace design review — TASK-0582 | 2026-12-11 | 14 |
| `docs/reports/2026-12-11-news-pipeline-health.md` | Xəbər axınının vəziyyəti — 11 dekabr 2026 | 2026-12-11 | 70 |
| `docs/reports/2026-12-12-astra-design-review.md` | Astra3 \| DK Agency tasarım incelemesi | 2026-12-12 | 82 |
| `docs/reports/2026-12-12-franchise-studio-design.md` | Franchise Studio — reference inspection and original asset | 2026-12-12 | 22 |
| `docs/reports/2026-12-12-franchise-subpage-audit.md` | Franchise subpage audit — TASK-0589 | 2026-12-12 | 45 |
| `docs/reports/2026-12-12-product-page-reference-map.md` | Product page reference map — TASK-0586 | 2026-12-12 | 20 |
