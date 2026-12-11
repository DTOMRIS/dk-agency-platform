# Elan əlaqə axını — dizayn baxışı

Tarix: 2026-12-11. Əhatə: açıq elan səhifəsindən alıcının sorğusu, elan sahibinin bildirişi və üzv panelində həmin sorğuya çıxışı. Mənbələr aşağıda rəsmi məhsul səhifələridir; digər platformaların imkanları DK-də hazır funksiya kimi təqdim edilmir.

## Təsdiqlənən boşluq

Əvvəlki əlaqə yolunda adminə xəbər verilməsi elan müəllifinin xəbərdar edilməsi ilə eyni deyil. Satıcı öz elanına gəlmiş sorğunu hesabında görmədikdə platforma əlaqəni tamamlamır. WhatsApp keçidi xarici tətbiqi açır: bu keçidin kliklənməsi mesajın yazılması, göndərilməsi və ya satıcıya çatması barədə sübut vermir. Buna görə keçidə klik üçün “mesaj çatdırıldı” və ya “satıcı xəbərdar edildi” nəticəsi göstərilməməlidir.

## Yaxın mərhələnin tətbiq istiqaməti

- Elan daxilində qısa sayt sorğusu göndərilir və bazada saxlanılır. Elan identifikatoru və ünvanlanan sahib server tərəfindən müəyyənləşdirilir.
- Elanla əlaqəli sahibin hesab e-poçtuna bildiriş göndərməyə cəhd edilir. E-poçt cəhdi, bazaya uğurlu yazılma və faktiki çatdırılma ayrı hadisələrdir. İstifadəçiyə yalnız təsdiqlənmiş vəziyyət göstərilir.
- Elan sahibi mövcud üzv hesabına daxil olaraq öz elanlarının real sorğularını gələn qutusunda görür. Başqasının sorğularına çıxış serverdə aidiyyət yoxlaması ilə bağlanmalıdır. Adminin baxışı sahibin gələn qutusunu əvəz etmir.
- Mobil elan səhifəsində sabit aşağı əlaqə sətri telefon, sayt mesajı və mövcud WhatsApp keçidini əlçatan saxlayır. Telefon və WhatsApp xarici hərəkətdir; sayt sorğusu isə platformada qeydə alınır. Form açıq olduqda bar klaviatura, modal və alt naviqasiya ilə toqquşmamalıdır.
- Göndərmə zamanı düymə təkrar göndərişi bloklayır, xəta olduqda mətn saxlanılır, uğurlu nəticə real sorğuya bağlıdır. Geri düyməsi istifadəçini həmin elana qaytarır.

Bu istiqamət **tam ikitərəfli real vaxt çat sistemi deyil**. Push bildirişi, SMS, avtomatik WhatsApp mesajı və e-poçtun mütləq çatdırılması vəd edilmir. Gələn qutuda görünən məlumat saxlanmış sorğudur; satıcının cavab verməsi ayrıca hərəkətdir. “Oxundu” vəziyyəti yalnız həmin hadisə faktiki izlənirsə göstərilə bilər.

## Rəsmi müqayisələr və qərarlar

### Əlaqə kanalı məhsulun növünə uyğun olmalıdır

Airbnb rezervasiya təsdiqlənənədək telefon və e-poçtu paylaşmadan ev sahibinə mesaj göndərməyə imkan verir. Rightmove isə elanda həm agentə zəng, həm də onlayn məlumat sorğusu göstərir. Buna görə DK-də açıq telefon əlaqəsinin mövcudluğu səhv sayılmır; məxfi biznes devri üçün ayrıca giriş qaydası gələcək imkan ola bilər. [Airbnb əlaqə qaydası](https://www.airbnb.com/help/article/1428), [Rightmove sorğu axını](https://faq.rightmove.co.uk/support/solutions/articles/7000049007-i-m-interested-in-a-property-what-do-i-do-next-)

### Bildiriş konkret sorğuya aparmalıdır

Acquire-ın 26 fevral 2026 tarixli təlimatında satıcı alıcı ilə Inbox və chat vasitəsilə danışır, məxfi məlumata giriş sorğusunu ayrıca təsdiqləyir. Zillow bildirişlərdə lead vəziyyəti ilə əlavə kontekst verir. DK üçün tətbiq edilən prinsip: bildiriş elan başlığı və konkret sorğuya keçid daşımalıdır; ümumi panel linki ilə kifayətlənməməlidir. [Acquire satıcı gələn qutusu](https://help.acquire.com/how-can-i-chat-with-buyers), [Zillow bildiriş təlimatı](https://zillow.zendesk.com/hc/en-us/articles/360001863488-Zillow-Notification-Guide)

### Göndəriş ilə çatdırılma fərqləndirilməlidir

Flippa platformada yazışmanın saxlanmasının əhəmiyyətini vurğulayır və e-poçt/bildirişlərin çatdırılmasına zəmanət vermir. DK-də sorğunun bazada olması etibarlı başlanğıcdır; xarici kanal keçidini çatdırılma sübutu kimi göstərmək olmaz. [Flippa qaydaları](https://support.flippa.com/hc/en-us/articles/203110254-Site-Rules-for-Buyers-Sellers)

### Mobil əlaqə sətri — DK dizayn qərarı

Sabit aşağı əlaqə sətri uzun elan mətnini oxuyan şəxsin əlaqə düymələrini yenidən axtarmamasına kömək edir. Bu hesabatda sticky bar konkret rəqibin rəsmi yardım mətnindən təsdiqlənmiş xüsusiyyət kimi təqdim edilmir. Təsdiqlənən rəqib prinsipi alternativ əlaqə yollarının mövcudluğudur; yerləşdirmə DK-nin 390px mobil yoxlaması ilə qiymətləndirilməlidir. [Rightmove əlaqə seçimləri](https://faq.rightmove.co.uk/support/solutions/articles/7000049007-i-m-interested-in-a-property-what-do-i-do-next-)

## Sonrakı mərhələ ideyaları — hazır imkan deyil

1. **Məxfi sənədə giriş:** satıcının təsdiqi, alıcının təqdimatı və ayrıca paylaşım icazəsi. Acquire-ın 17 fevral 2026 təlimatında NDA və sahibin qərarı ilə məxfi məlumat açılır. DK üçün NDA avtomatlaşdırması ayrıca hüquqi və məhsul işi tələb edir; indiki sorğu forması belə xidmət vəd etmir. [Acquire giriş sorğusu](https://help.acquire.com/how-to-sign-up-on-acquire.com)
2. **Əlaqə üstünlükləri:** satıcı “telefon açıq / sayt sorğusu / WhatsApp” seçimlərini idarə edə bilər. Məlumatların təqdimatı, doğrulanması və mövcud elanlarla uyğunluğu ayrıca hazırlanmalıdır. Airbnb və Rightmove arasındakı fərqli əlaqə modelləri bu seçim üçün istinaddır.
3. **Sürətli cavablar:** baxış vaxtı və sənəd tələbi kimi redaktə edilən şablonlar. Airbnb Messages təlimatı şablon cavabları dəstəkləyir. DK-də tam yazışma və cavab saxlanması qurulmadan “sürətli cavab” düyməsi yaradılmamalıdır. [Airbnb Messages](https://www.airbnb.com/resources/hosting-homes/a/getting-the-most-out-of-the-messages-tab-678)
4. **Foto redaktoru və etiketlər:** çoxlu yükləmə, fərdi irəliləyiş/xəta, təkrar cəhd, üz qabığı seçimi, sıralama və “zal / mətbəx / baca / elektrik / plan” etiketləri. Airbnb-nin 20 oktyabr 2026 yeniləməsi şəkillərin otaqlara bölünməsi və əl ilə düzülməsini təsvir edir. DK-də AI təsnifatı məcburi deyil; düzgün yükləmə və sahibin əl ilə düzəlişi əsasdır. Məxfi sənədlər açıq şəkil qalereyasına qarışdırılmamalıdır. [Airbnb Listings yeniləməsi](https://www.airbnb.com/resources/hosting-homes/a/more-control-in-the-listings-tab-677)

## Yoxlama meyarları

390px ekranda üfüqi daşma və barların örtüşməsi olmamalıdır. Sorğunun göndərilməsi real saxlanmış qeydlə yoxlanmalıdır. Sahib hesabı yalnız öz elanına gələn sorğunu görməlidir. E-poçt uğursuzluğu saxlanmış sorğunu itirməməli və yalan çatdırılma mesajına çevrilməməlidir. WhatsApp və telefon klikləri sayt sorğusu kimi sayılmamalıdır. Bu meyarlar tamamlanmadan dizayn baxışı işlək məhsul təsdiqi sayılmır.


## İcra və yoxlama nəticəsi
Bu PR-da əlaqə kartı (mesaj/zəng/WhatsApp), qeydiyyatlı sahib e-poçtu, real müraciət qutusu, tək/toplu/Telegram qərar bildirişləri, boş mesaj ekranının yönləndirilməsi və dil güzgüləri tətbiq olundu. Mobil çubuq forma/klavye zamanı gizlənir; çərəz zolağının həqiqi hündürlüyündən yuxarı yerləşir. Satılmış və müddəti bitmiş elanlar «yoxlanılır» kimi göstərilmir; fotoşəkilsiz elan açılır. Admin server xətasında uğur göstərmir.

14/14 hədəf Chromium testi, 16/16 mesaj/status sərhəd testi, 31 offline test skripti keçdi; dk-validator 8/8 PASS. Canlı AI qaralaması sınandı, elan avtomatik göndərilmədi. E-poçt/Telegram çatdırılması testdə əvəzlənib, real alıcılara mesaj göndərilməyib. İstehsal SMTP çatdırılması sınağı kimi təqdim edilmir. Qeydiyyatsız idxal satıcıları DK tərəfindən idarə olunur; SMS/push/canlı ikitərəfli çat hazır xidmət deyil.
