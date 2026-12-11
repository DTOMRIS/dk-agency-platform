# Xəbər axınının vəziyyəti — 11 dekabr 2026

Yoxlama: 11.12.2026, 16:08 UTC / 20:08 Bakı. Mənbə: canlı bazadan yalnız oxuma ilə alınan `news-health.mjs` nəticəsi və ayrıca büdcə/çatdırılma sorğuları. Heç bir xəbər dərc edilmədi, rədd edilmədi və silinmədi.

## Nəticə

Toplama, AI yazımı və Telegram-a təsdiq üçün çatdırılma işləyir. 6–11 dekabr yazım qeydləri əvvəlki 7–9 saatlıq gecikmənin davam etdiyini göstərmir. Əsas görünən məsələ köhnə redaktor növbəsidir: bütün dövr üzrə `translated` vəziyyətində **684** sintez edilmiş yazı qərar gözləyir. Son yeddi gündə yaradılmış yazılardan gözləyənlər **6**-dır; bu rəqəm ümumi növbə deyil.

## Son yeddi gündə yaradılan qeydlər

Bu cədvəl yaradılma vaxtına görə seçilmiş qeydlərin **hazırkı vəziyyətidir**, təsdiq hadisələrinin tarixçəsi deyil.

| Qeyd növü / hazırkı vəziyyət | Say |
|---|---:|
| NewsData xam siqnalı (`fetched`) | 38 |
| RSS xam siqnalı (`fetched`) | 506 |
| Redaktor tərəfindən yayına uyğun sayılmayan sintez qeydi (`fetched`, unpublishable) | 111 |
| Hazırlanmış, təsdiqlənmiş yazı (`approved`) | 38 |
| Hazırlanmış, rədd edilmiş yazı (`rejected`) | 12 |
| Hazırlanmış, qərar gözləyən yazı (`translated`) | 6 |
| **Cəmi** | **711** |

544 xam siqnal, 111 redaktor istisnası və 56 hazırlanan layihə ayrıdır. `origin=synthesized` olan 167 sətrin hamısını «167 hazır xəbər» saymaq yanlışdır: 111-i yayına uyğun olmayan nəticədir, itmiş layihə deyil. `approved` dərcə buraxılan vəziyyətdir; bu cədvəl «bu həftə neçə dəfə təsdiq düyməsinə basıldı» sualını cavablandırmır.

Ən son yeni xam qeydlər: NewsData 11.12, **12:24 Bakı**; RSS **14:30 Bakı**. Ən son yeni sintez qeydi **12:30 Bakı**. Bunlar yeni qeyd vaxtlarıdır: əvvəldən toplanmış siqnalın sonrakı yazım turunda işlənməsi yeni `created_at` yaratmaya bilər.

## Yazım turları

`news_pipeline_budget` yazılan layihələri qeyd edir; sıfır layihə ilə bitən cron turunun ayrıca başlanğıc/uğur jurnalı deyil.

| Bakı günü | 09:00 turu | 13:00 turu | 18:00 turu |
|---|---:|---:|---:|
| 06.12 | 6 | 2 | 9 |
| 07.12 | 1 | 4 | 3 |
| 08.12 | 5 | 5 | 8 |
| 09.12 | 2 | qeyd yoxdur | 6 |
| 10.12 | 2 | 3 | 3 |
| 11.12 | 5 | 3 | 3 |

Qeydlərdə ilk işlər adətən planlaşdırılan saatdan 1–4 dəqiqə sonra görünür. Son tur: 11.12 **18:00:50–18:01:43 Bakı**. 09.12 saat 13:00 büdcə sətrinin olmaması cron-un sıradan çıxmasının sübutu deyil; tur layihə yaratmadan da bitə bilər. Gündə 30 layihə limitdir, doldurulmalı istehsal hədəfi deyil; aşağı say təkbaşına nasazlıq göstərmir.

## Telegram və redaktor qərarları

Son yeddi gündə `updated_at` dəyişən **83** çatdırılma sətri `sent` vəziyyətindədir: bağlı yazıların hazırkı vəziyyəti 51 `approved`, 25 `rejected`, 7 `translated`. Bu seçmə köhnə yaradılmış yazıları da əhatə edir; yuxarıdakı 56 yeni layihə ilə eyni məxrəc deyil. `updated_at` qərarın ayrıca audit vaxtı kimi qəbul edilmir.

Bütün dövr üzrə çatdırılma cədvəlində **636 `sent`** sətri görünür; həmin yoxlamada başqa çatdırılma vəziyyəti qaytarılmayıb. Son yenilənən çatdırılma: 11.12 **18:01:51 Bakı**. Bu, çatdırılma cədvəlində qeydə alınmış uğursuz/pending/uncertain növbəsi olmadığını göstərir; bütün cron, mənbə və provayder cəhdlərinin xətasız olduğunu sübut etmir. 684 redaktor növbəsi ilə 636 çatdırılma sətrinin fərqindən fərdi yazıların çatdırılmasını çıxarmaq olmaz: köhnə qeydlərin ayrıca uyğunlaşdırılması lazımdır.

İctimai təsdiqlənmiş yazı sayı **721**-dir. Ən yeni təsdiqlənmiş yazının mənbə/hadisə vaxtı 10.12 **16:10 Bakı**. `published_at` mənbənin tarixidir; faktiki AI işlənmə və redaktor təsdiqi vaxtı ilə qarışdırılmamalıdır.

## Françayz xəbərləri

Son yeddi gündə yaradılan, başlıq üzrə françayz sözləri ilə uyğun gələn qeydlər: **28 `fetched`, 1 `approved`, 1 `rejected`**. Bu, söz əsaslı ölçüdür; bütün brend genişlənməsi xəbərlərini əhatə edən semantik say deyil.

Mövcud toplama sorğularında franchise/franchise restaurant/hotel/cafe artıq var; qiymətləndirmə lüğəti franchise, franchising, françayz və rusca kökə 3 bal verir. Buna görə «françayz mənbəyi və ya dəstəyi yoxdur» diaqnozu düzgün deyil. İctimai mövzu filtri və françayz səhifəsində təsdiqlənmiş xəbərlərin göstərilməsi mövcud məzmunun tapılmasını yaxşılaşdırır; bu dəyişiklik redaktor təsdiqini əvəz etmir.

## Tövsiyə edilən növbəti addımlar

1. **684 köhnə layihəni ayrıca redaktor işinə çevirin:** yaş, son çatdırılma və eyni hadisə qruplarına görə siyahı; əvvəlcə aktual və kommersiya baxımından əhəmiyyətli yazıları göstərin. Kütləvi avtomatik dərc, silmə və ya rədd etməyin.
2. **Cron müşahidəsini tamamlayın:** hər planlaşdırılan tur üçün başlanğıc, bitiş, sıfır-nəticə səbəbi və xəta sayı saxlanmalıdır. Büdcə sətri yoxdursa, indiki məlumatla «işləmədi» və «işlədi, layihə yox idi» ayrıla bilmir.
3. **Françayz seçim keyfiyyətini izləyin:** 28 xam nəticənin hansının reklam, təkrar, redaktor istisnası və ya aktual biznes xəbəri olduğunu yoxlayın. Faktiki nümunələr yoxlanmadan kvota və ümumi xal artımı tətbiq etməyin.
4. **Vahid ölçü istifadə edin:** yeni yaradılan siqnal, hazırlanmış layihə, redaktor qərarı və Telegram çatdırılması ayrı göstəricilər olsun. Mənbə tarixi ilə əməliyyat vaxtını ayrıca göstərin.

Bu müşahidə mövcud yazım cədvəlini dəyişmək və ya xəbər sayını süni artırmaq üçün əsas vermir. Təsdiq növbəsi və tam tur müşahidəsi daha konkret prioritetdir.


## Əlavə yaş bölgüsü (salt SELECT)
Son health snapshot: bütün təsdiq növbəsi684, son7gündə yaradılan6, 30gündən köhnə657. Növbədəki639 qeydin `news_approval_delivery` sətri yoxdur. Bu qeydlər köhnə axından qalıb; onları indiki Telegram çatdırılmasının uğursuzluğu kimi saymaq olmaz. Hamısını yenidən Telegram-a göndərmək və ya avtomatik yayımlamaq əvəzinə tarixli baxış/arxiv qərarı lazımdır.

Təkrarlana bilən yoxlama: `node --env-file-if-exists=.env.local scripts/ops/news-health.mjs`. Komanda yalnız SELECT edir; cron/yayın/bildiriş işə salmır. GitHub daily discovery son5 görünən run-da success: 7–11 dekabr; vaxtlar dəyişkəndir, mətn yazımı Hostinger-in09/13/18 Bakı turlarındadır.
