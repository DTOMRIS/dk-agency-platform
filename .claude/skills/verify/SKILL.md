---
name: verify
description: DK Agency-də dəyişikliyi «bitdi» deməzdən, PR açmazdan və ya merge təklif etməzdən əvvəl saytı lokal, nümunə data ilə işə salıb real axını tıklayaraq yoxlamaq. Səhifə, komponent, API, SQL, giriş, form və ya tərcümə dəyişəndə, həm də «yoxla», «test et», «işləyirmi», «kontrol et» deyiləndə işlət.
---

# DK Agency — dəyişikliyi işlədərək yoxla

Build keçdi = task bitdi DEYİL (TASK-0127). Dəyişdiyin axını istifadəçi kimi aç, bas, nəticəni gör.
Canlı bazaya, Telegram-a, poçta və canlı sayta sınaq yazısı göndərmə.

## 1. Qur və qaldır

```bash
bash .claude/skills/verify/qur.sh            # npm ci; cdn.sheetjs.com bağlıdırsa package.json-a toxunmadan qurur
bash .claude/skills/verify/basla.sh          # dev, ~10 san.
bash .claude/skills/verify/basla.sh build    # istehsal yığımı + start, ~30 san. — PR-dan əvvəl bunu işlət
bash .claude/skills/verify/basla.sh dayan    # iş bitəndə
```

`http://localhost:3000` · yaddaşda Postgres (PGlite) = `lib/db/schema.ts` + əl ilə yazılmış miqrasiyalar + `lib/db/seed.ts`.
Bütün canlı açarlar boş dəyərlə örtülür: AI, Telegram, poçt, Cloudinary işləmir.

| Hesab | Rol | Açılış |
|---|---|---|
| `admin@dkagency.com.tr` | admin | `/dashboard` |
| `test@test.com` | üzv | `/b2b-panel` |

Şifrə hər ikisində `Lokal-Yoxlama-1` (yalnız bu yaddaşdakı bazada). Əl ilə giriş limiti 5 cəhd / 15 dəqiqədir; dolsa `basla.sh`-i yenidən işlət.
Port 3000 tutulubsa skript dayanır (orada canlı baza ilə açılmış server ola bilər): `PORT=3100` ver.
SQL xətaları həmişə `/tmp/dk-verify/baza.log`-dadır — səhifə boş görünürsə əvvəl ora bax, çünki tətbiq bəzi xətaları udur.
Linux-da sınanıb, macOS-da **YOXLANMAYIB**.

## 2. Əsas axınlar

```bash
node .claude/skills/verify/axin.mjs          # ~10 san., çıxış kodu 0 olmalıdır
```

Səhv şifrə, üzv admin panelə girə bilmir, sayt formundan mesaj → adminin müraciətlərində görünür, elan açılır, 10 səhifə 390 px.
Şəkillər `/tmp/dk-verify/sekil/`-dadır: aç və **bax**.

## 3. Dəyişdiyin axın — məcburi

Robot yalnız ümumi axınları bilir. Öz dəyişikliyin üçün Playwright ilə ayrıca:

1. Girişdən başla, menyudan get, işi sona qədər gör, səhifəni yenilə: nəticə qalırmı?
2. Səhv giriş, boş siyahı və xəta halı. API-yə mövcud olmayan və rəqəm olmayan `id` ver: 404 gözlə, 500 yox.
3. Həmin səhifəni görməli OLMAYAN rolla (girişsiz, üzv) da aç.
4. AZ, RU, EN, TR — xam açar (`blog.title`) və ya başqa dildə mətn qalmasın.
5. 390 və 1280 px şəkil çək və bax: yana sürüşmə, kəsilən mətn, NaN, zəif kontrast, konsol xətası.

## 4. Mövcud testlər

```bash
JWT_SECRET=lokal-yoxlama-ucun-saxta-acar PW_CHROMIUM_PATH=/opt/pw-browsers/chromium \
  npx playwright test --trace off --workers=4 <dəyişdiyin sahənin spec-i>
```

`JWT_SECRET` verilməsə admin testləri səssiz ötürülür. Bütün dəst ~3 dəqiqədir və 27.12.2026-da main-də **48 test qırmızı** idi
(köhnəlmiş başlıq/ünvan gözləntisi və nümunə datada olmayan yazılar; siyahı: `docs/tasks/TASK-0607.md`). Yalnız YENİ qırmızı sənin işindir.

## 5. Lokal yoxlamanın tutmadığı

AI cavabları, Telegram, poçt, Cloudinary yükləmə, cron, xəbər toplama, Hostinger yaddaş limiti, Safari. Bunlara toxunmusansa PR-da
**«YOXLANMAYIB»** yaz və yayımdan sonra nəyə baxılacağını göstər. Merge ≠ canlı: `dk-deploy-reality` skill-i.

## 6. Hesabat

PR-da: nə açıldı, nə basıldı, nə göründü. Sonra üç sətir: səhv çıxsa **geri qaytarması ən çətin** dəyişiklik hansıdır,
nə yoxlanılmadı, sahibin bilməli olduğu hansı qərarı özün verdin. Merge-i Doğan edir.
