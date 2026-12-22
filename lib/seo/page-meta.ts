import type { Metadata } from 'next';
import { normalizeLocale, type Locale } from '@/i18n/config';
import { getAlternates } from '@/lib/seo/alternates';

/**
 * TASK-0603: search titles / descriptions of the toolkit pages and the main index pages, in 4 languages.
 *
 * Next.js passes `alternates` of a layout down to every page below it. When TASK-0597 put the /toolkit canonical
 * in the toolkit layout, all tool pages told Google «the original is /toolkit». So every page under a section
 * takes its metadata from here: title + description + its OWN canonical and hreflang set.
 * Titles use the words people type into Google («maya dəyəri», «себестоимость блюда», «porsiyon maliyeti»).
 * Guard: e2e/page-meta.test.ts.
 */
type Copy = Record<Locale, readonly [title: string, description: string]>;

export const TOOL_META = {
  'food-cost': {
    az: ['Restoran maya dəyəri kalkulyatoru (food cost) — pulsuz', 'Porsiyanın maya dəyərini, təmizləmə itkisini (sümük, qabıq, yağ), food cost faizini və düzgün satış qiymətini hesablayan pulsuz alət.'],
    ru: ['Калькулятор себестоимости блюда (food cost) — бесплатно', 'Посчитайте себестоимость порции с учётом отходов при чистке, процент food cost и правильную цену блюда в меню. Бесплатно, онлайн.'],
    en: ['Food cost calculator for restaurants — free', 'Work out the cost of a portion including trimming waste, your food cost percentage and the right menu price. Free online tool.'],
    tr: ['Porsiyon maliyeti hesaplama (food cost) — ücretsiz', 'Porsiyon maliyetini, ayıklama firesini (kemik, kabuk, yağ), food cost yüzdesini ve doğru satış fiyatını hesaplayan ücretsiz araç.'],
  },
  pnl: {
    az: ['Restoran üçün P&L: mənfəət və zərər hesablanması', 'Restoranın aylıq satışını və xərclərini yazın: xalis mənfəəti, ərzaq və işçi xərcini, icarənin payını görün. Pulsuz onlayn alət.'],
    ru: ['P&L ресторана: расчёт прибыли и убытков онлайн', 'Введите выручку и расходы ресторана за месяц: увидите чистую прибыль, долю продуктов, персонала и аренды. Бесплатно.'],
    en: ['Restaurant P&L calculator — profit and loss online', 'Enter the month’s sales and costs: see net profit and the share of ingredients, staff and rent. Free online tool.'],
    tr: ['Restoran kâr-zarar tablosu (P&L) hesaplama', 'Restoranın aylık satışını ve giderlerini yazın: net kârı, gıda ve personel giderini, kiranın payını görün. Ücretsiz.'],
  },
  basabas: {
    az: ['Zərərsiz nöqtə (başabaş) kalkulyatoru — restoran və kafe', 'Restoran zərərə düşməmək üçün ayda ən azı nə qədər satmalıdır: sabit və dəyişən xərclər, gündəlik müştəri hədəfi. Pulsuz onlayn alət.'],
    ru: ['Точка безубыточности ресторана и кафе — калькулятор', 'Сколько ресторан должен продавать в месяц, чтобы не уйти в минус, и сколько гостей нужно в день. Бесплатный онлайн-расчёт.'],
    en: ['Restaurant break-even calculator — free', 'The minimum a restaurant must sell per month to avoid a loss, and how many customers it needs per day. Free online tool.'],
    tr: ['Restoran başabaş noktası hesaplama — ücretsiz', 'Restoran zarar etmemek için ayda en az ne kadar satmalı, günde kaç müşteri gerekir? Sabit ve değişken giderlerle hesaplayın.'],
  },
  'delivery-calc': {
    az: ['Wolt və Bolt Food komissiyası kalkulyatoru — müqayisə', 'Wolt, Bolt Food, Yango və öz kuryerinizi müqayisə edin: komissiya, ərzaq və qablaşdırmadan sonra bir sifarişdən sizə nə qalır.'],
    ru: ['Комиссия Wolt и Bolt Food: калькулятор и сравнение', 'Сравните Wolt, Bolt Food, Yango и своего курьера: сколько остаётся ресторану с заказа после комиссии, продуктов и упаковки.'],
    en: ['Wolt and Bolt Food commission calculator — compare', 'Compare Wolt, Bolt Food, Yango and your own courier: what a restaurant keeps from an order after commission, ingredients and packaging.'],
    tr: ['Wolt ve Bolt Food komisyonu hesaplama — karşılaştırma', 'Wolt, Bolt Food, Yango ve kendi kuryenizi karşılaştırın: komisyon, gıda ve ambalajdan sonra bir siparişten size ne kalır.'],
  },
  'addim-xerci': {
    az: ['Addım xərci kalkulyatoru — boş yola ödənən maaş', 'Aşpaz və ofisiantın gündə boş yola sərf etdiyi vaxtı aylıq və illik maaş itkisinə çevirin. Öz rəqəmlərinizlə hesablayın.'],
    ru: ['Калькулятор лишних шагов на кухне и в зале', 'Переведите время, которое повара и официанты тратят на пустые переходы, в потерю зарплаты за месяц и за год.'],
    en: ['Wasted-steps calculator for kitchen and floor staff', 'Turn the time cooks and waiters spend on empty walks into monthly and yearly wage loss, with your own numbers.'],
    tr: ['Adım maliyeti hesaplayıcı — boş yürüyüşe ödenen maaş', 'Aşçı ve garsonun boş yürüyüşe harcadığı zamanı aylık ve yıllık maaş kaybına çevirin. Kendi rakamlarınızla hesaplayın.'],
  },
  'menu-matrix': {
    az: ['Menyu mühəndisliyi: menyu matrisi aləti — pulsuz', 'Hər yeməyin satış sayını və porsiyadan qalan qazancını yazın: hansını qorumaq, hansının qiymətini düzəltmək, hansını çıxarmaq lazımdır.'],
    ru: ['Инженерия меню: матрица меню онлайн — бесплатно', 'Введите продажи и прибыль с порции: увидите, какое блюдо беречь, где поправить цену, что продвигать, а что убрать.'],
    en: ['Menu engineering matrix — free online tool', 'Enter units sold and profit per portion: see which dishes to keep, reprice, promote or remove from the menu.'],
    tr: ['Menü mühendisliği: menü matrisi aracı — ücretsiz', 'Her yemeğin satış adedini ve porsiyon kazancını yazın: hangisini koruyacağınızı, fiyatını düzelteceğinizi veya çıkaracağınızı görün.'],
  },
  'qonaq-evi-roi-kalkulyatoru': {
    az: ['Qonaq evi gəliri kalkulyatoru — mənfəət və geri dönüş', 'Qonaq eviniz ayda nə qədər mənfəət verir və qoyulan pul neçə ayda qayıdır? Otaq qiyməti, dolu günlər və Booking/Airbnb komissiyası ilə.'],
    ru: ['Доход гостевого дома: калькулятор прибыли и окупаемости', 'Прибыль гостевого дома за месяц и срок возврата вложений: цена номера, занятые дни, комиссия Booking и Airbnb.'],
    en: ['Guesthouse income calculator — profit and payback', 'Monthly guesthouse profit and how long it takes to get your money back: room price, booked days, Booking and Airbnb commission.'],
    tr: ['Pansiyon geliri hesaplama — kâr ve geri dönüş süresi', 'Pansiyonunuz ayda ne kadar kâr eder, yatırım kaç ayda döner? Oda fiyatı, dolu günler ve Booking/Airbnb komisyonuyla hesaplayın.'],
  },
  'ota-hazirlig-testi': {
    az: ['Booking və Airbnb hazırlıq testi — qonaq evi', 'Qonaq eviniz Booking və Airbnb-yə hazırdırmı? 8 sual, sonda süni intellektin hazırladığı qısa hesabat.'],
    ru: ['Готов ли гостевой дом к Booking и Airbnb — тест', 'Проверьте за 8 вопросов, готов ли ваш гостевой дом к Booking и Airbnb. В конце — короткий отчёт, подготовленный ИИ.'],
    en: ['Is your guesthouse ready for Booking and Airbnb? Test', '8 questions to check whether your guesthouse is ready for Booking and Airbnb, with a short AI-written report at the end.'],
    tr: ['Booking ve Airbnb hazırlık testi — pansiyon', 'Pansiyonunuz Booking ve Airbnb’ye hazır mı? 8 soru, sonunda yapay zekânın hazırladığı kısa rapor.'],
  },
  'whatsapp-template-paketi': {
    az: ['10 hazır WhatsApp mesajı — qonaq evi və otel', 'Qonaq evi və otel sahibinin hər gün yazdığı 10 hazır WhatsApp mesajı. Kopyalayın, mötərizədəki yerləri dəyişin və göndərin.'],
    ru: ['10 готовых сообщений WhatsApp для отеля и гостевого дома', 'Сообщения, которые владелец отеля или гостевого дома пишет каждый день. Скопируйте, замените текст в скобках и отправьте.'],
    en: ['10 ready WhatsApp messages for hotels and guesthouses', 'The messages a hotel or guesthouse owner writes every day. Copy, change the parts in brackets and send.'],
    tr: ['Otel ve pansiyon için 10 hazır WhatsApp mesajı', 'Otel ve pansiyon sahibinin her gün yazdığı 10 hazır mesaj. Kopyalayın, parantez içini değiştirin ve gönderin.'],
  },
  checklist: {
    az: ['Restoran açmaq üçün nə lazımdır: 43 maddəlik siyahı', 'Restoran açmazdan əvvəl görülməli 43 iş: sənədlər, məkan, mətbəx, menyu, işçilər, reklam və maliyyə. Pulsuz yoxlama siyahısı.'],
    ru: ['Что нужно, чтобы открыть ресторан: чек-лист из 43 дел', '43 дела до открытия ресторана: документы, помещение, кухня, меню, персонал, реклама и деньги. Бесплатный чек-лист.'],
    en: ['Restaurant opening checklist — 43 things to do', '43 things to do before opening a restaurant: papers, premises, kitchen, menu, staff, promotion and money. Free checklist.'],
    tr: ['Restoran açmak için ne gerekir: 43 maddelik liste', 'Restoran açmadan önce yapılacak 43 iş: belgeler, mekân, mutfak, menü, personel, tanıtım ve para. Ücretsiz kontrol listesi.'],
  },
  'insaat-checklist': {
    az: ['Restoran tikintisi və təmiri: 62 maddəlik yoxlama siyahısı', 'Restoranın tikintisindən açılışına qədər 62 iş: planlaşdırma, ön hazırlıq, kobud və incə işlər, avadanlıq və açılış hazırlığı.'],
    ru: ['Строительство и ремонт ресторана: чек-лист из 62 пунктов', '62 дела от стройки до открытия ресторана: планирование, подготовка, черновые и чистовые работы, оборудование, открытие.'],
    en: ['Restaurant construction and fit-out checklist — 62 items', '62 jobs from construction to opening: planning, preparation, rough and finishing works, equipment and opening.'],
    tr: ['Restoran inşaatı ve tadilatı: 62 maddelik kontrol listesi', 'İnşaattan açılışa 62 iş: planlama, ön hazırlık, kaba ve ince işler, ekipman ve açılış hazırlığı.'],
  },
  'aqta-checklist': {
    az: ['AQTA yoxlamasına hazırlıq — restoran üçün yoxlama siyahısı', 'AQTA yoxlamasından əvvəl mətbəxi yoxla: gigiyena, sənədlər, ərzaq saxlama, allergenlər və cərimə riski bir səhifədə. Pulsuz.'],
    ru: ['Проверка AQTA: чек-лист подготовки для ресторана', 'Проверьте кухню до визита AQTA: гигиена, документы, хранение продуктов, аллергены и риск штрафа. Бесплатно.'],
    en: ['AQTA inspection checklist for restaurants in Azerbaijan', 'Check your kitchen before the AQTA food safety inspection: hygiene, paperwork, storage, allergens and the risk of fines. Free.'],
    tr: ['AQTA denetimine hazırlık — restoran kontrol listesi', 'Azerbaycan gıda denetiminden (AQTA) önce mutfağı kontrol edin: hijyen, belgeler, saklama, alerjenler ve ceza riski. Ücretsiz.'],
  },
  'branding-guide': {
    az: ['Restoran markalaşması: 12 addımlıq pulsuz bələdçi', 'Restoranın marka kartı (ad, marka sözü, qonaq, danışıq tərzi, rənglər), 12 addımlıq marka siyahısı və sosial şəbəkə planı.'],
    ru: ['Брендинг ресторана: бесплатный гид из 12 шагов', 'Карта бренда ресторана (название, обещание, гость, тон, цвета), список из 12 шагов и план для соцсетей.'],
    en: ['Restaurant branding guide — 12 steps, free', 'A brand card for your restaurant (name, promise, guest, tone, colours), a 12-step list and a social media plan.'],
    tr: ['Restoran markalaşması: 12 adımlık ücretsiz rehber', 'Restoranın marka kartı (ad, marka sözü, misafir, konuşma tarzı, renkler), 12 adımlık liste ve sosyal medya planı.'],
  },
  'otel-hazirlig-testi': {
    az: ['Otel ulduz hazırlıq testi — milli ulduz təsnifatı', 'Oteliniz ulduz təsnifatına hazırdırmı? 12 sual, sonda milli ulduz meyarlarına (Hotelstars Union əsasında) əsaslanan hesabat.'],
    ru: ['Звёзды отеля в Азербайджане: тест готовности', 'Готов ли отель к звёздной классификации? 12 вопросов и отчёт по национальным критериям (на основе Hotelstars Union).'],
    en: ['Hotel star rating in Azerbaijan — readiness test', 'Is your hotel ready for star classification? 12 questions and a report based on the national criteria (Hotelstars Union).'],
    tr: ['Azerbaycan otel yıldız sınıflandırması — hazırlık testi', 'Oteliniz yıldız sınıflandırmasına hazır mı? 12 soru, sonunda ulusal kriterlere (Hotelstars Union temelli) göre rapor.'],
  },
  'personel-planlayici': {
    az: ['Restoranda növbə planı: neçə işçi lazımdır — kalkulyator', 'Restoran və kafe üçün: açılışda, ən sıx saatlarda və axşam növbəsində neçə işçi lazımdır və işçi xərci satışın neçə faizini tutur.'],
    ru: ['Сколько персонала нужно ресторану на смену — калькулятор', 'Сколько сотрудников нужно на открытии, в часы пик и вечером, и какой процент выручки занимает персонал. Бесплатно.'],
    en: ['Restaurant staff planner — how many people per shift', 'How many staff you need at opening, at peak hours and in the evening, and what share of sales goes on staff. Free.'],
    tr: ['Restoran vardiya planı: kaç personel gerekir — hesaplama', 'Açılışta, yoğun saatte ve akşam vardiyasında kaç çalışan gerekir, personel gideri satışın yüzde kaçı? Ücretsiz.'],
  },
  'metbex-istasyon': {
    az: ['Mətbəx stansiyaları — fast food mətbəxinin planı', 'Fast food mətbəxi üçün: menyudakı yemək sayına və gündəlik sifarişə görə neçə stansiya və neçə işçi lazımdır.'],
    ru: ['Станции кухни фастфуда — план и расчёт', 'Сколько станций и сотрудников нужно кухне фастфуда по числу блюд в меню и заказов в день.'],
    en: ['Fast food kitchen stations — plan and calculator', 'How many stations and staff a fast food kitchen needs for its menu size and daily orders.'],
    tr: ['Fast food mutfak istasyonları — plan ve hesaplama', 'Menüdeki yemek sayısına ve günlük siparişe göre fast food mutfağında kaç istasyon ve çalışan gerekir.'],
  },
  'staff-retention': {
    az: ['İşçi axını xərci kalkulyatoru — restoran üçün', 'İşdən çıxan bir işçi restorana neçəyə başa gəlir: işçi dəyişmə faizi, yerini doldurmağın xərci və ildə itən pul.'],
    ru: ['Текучесть персонала в ресторане: калькулятор потерь', 'Сколько стоит ресторану уход одного сотрудника: процент текучести, цена замены и потери за год.'],
    en: ['Restaurant staff turnover cost calculator', 'What one leaver costs a restaurant: turnover rate, the cost of replacing a person and money lost per year.'],
    tr: ['Restoranda personel devir maliyeti hesaplama', 'İşten ayrılan bir çalışan restorana kaça mal olur: devir oranı, yerini doldurma maliyeti ve yılda kaybolan para.'],
  },
  'excel-sablonlar': {
    az: ['Restoran üçün Excel şablonları: P&L, anbar, maya dəyəri', 'Mənfəət və zərər (12 ay), anbar və maya dəyəri, əmək haqqı, büdcə və balans — formullu, Azərbaycan dilində Excel. Üzvlər üçün pulsuz.'],
    ru: ['Excel-шаблоны для ресторана: P&L, склад, себестоимость', 'Прибыль и убытки за 12 месяцев, склад и себестоимость, зарплаты, бюджет и баланс — Excel с формулами на азербайджанском. Бесплатно для участников.'],
    en: ['Restaurant Excel templates: P&L, stock, food cost', '12-month profit and loss, stock and food cost, payroll, budget and balance sheet — Excel with formulas, in Azerbaijani. Free for members.'],
    tr: ['Restoran Excel şablonları: P&L, stok, maliyet', 'Kâr-zarar (12 ay), stok ve maliyet, personel gideri, bütçe ve bilanço — formüllü, Azerbaycan dilinde Excel. Üyelere ücretsiz.'],
  },
} as const satisfies Record<string, Copy>;

export type ToolMetaSlug = keyof typeof TOOL_META;

/** `pnl-simulator` renders the same component as `pnl`: one page for Google, so its canonical is /toolkit/pnl. */
export const TOOL_CANONICAL_ALIAS: Readonly<Record<string, ToolMetaSlug>> = { 'pnl-simulator': 'pnl' };

export const INDEX_META = {
  '/toolkit': {
    az: ['Restoran üçün pulsuz kalkulyatorlar və alətlər | DK Agency', 'Restoranını idarə etmək üçün pulsuz alətlər: maya dəyəri, P&L, başabaş nöqtəsi, menyu matrisi və açılış siyahısı — hamısı bir yerdə.'],
    ru: ['Бесплатные калькуляторы для ресторана | DK Agency', 'Бесплатные инструменты для ресторана и кафе: себестоимость, P&L, точка безубыточности, матрица меню и чек-лист открытия.'],
    en: ['Free restaurant calculators and tools | DK Agency', 'Free tools to run your restaurant: food cost, P&L, break-even, menu matrix and an opening checklist in one place.'],
    tr: ['Restoranlar için ücretsiz hesaplama araçları | DK Agency', 'Restoranınızı yönetmek için ücretsiz araçlar: porsiyon maliyeti, P&L, başabaş noktası, menü matrisi ve açılış listesi.'],
  },
  '/blog': {
    az: ['Restoran biznesi bloqu: bələdçilər və hesablamalar | DK Agency', 'Restoran və kafe sahibləri üçün addım-addım bələdçilər: food cost, menyu mühəndisliyi, françayz, işçi idarəsi və AQTA.'],
    ru: ['Блог о ресторанном бизнесе в Азербайджане | DK Agency', 'Пошаговые гиды для владельцев ресторанов и кафе: food cost, инженерия меню, франшиза, персонал и проверки AQTA.'],
    en: ['Restaurant business blog — Azerbaijan | DK Agency', 'Step-by-step guides for restaurant and café owners: food cost, menu engineering, franchising, staff and AQTA inspections.'],
    tr: ['Restoran işletmeciliği blogu | DK Agency', 'Restoran ve kafe sahipleri için adım adım rehberler: food cost, menü mühendisliği, franchise, personel ve denetim.'],
  },
  '/haberler': {
    az: ['Sektor Nəbzi — HoReCa xəbərləri | DK Agency', 'Azərbaycandan və dünyadan seçilmiş HoReCa xəbərləri — qısa xülasə və mənbə ilə, hər gün yenilənir.'],
    ru: ['Пульс сектора — новости HoReCa | DK Agency', 'Отобранные новости HoReCa из Азербайджана и мира — краткое изложение и источник, обновляется каждый день.'],
    en: ['Sector Pulse — HoReCa news | DK Agency', 'Selected HoReCa news from Azerbaijan and the world — a short summary and the source, updated daily.'],
    tr: ['Sektör Nabzı — HoReCa haberleri | DK Agency', 'Azerbaycan’dan ve dünyadan seçilmiş HoReCa haberleri — kısa özet ve kaynakla, her gün güncellenir.'],
  },
  '/marketinq': {
    az: ['Marketinq Alətləri — HoReCa üçün AI Analiz', 'HoReCa biznesiniz üçün AI dəstəkli analiz və planlaşdırma alətləri: kampaniya, müştəri seqmenti və məzmun planlaması.'],
    ru: ['Маркетинг ресторана: ИИ-инструменты | DK Agency', 'ИИ-инструменты анализа и планирования для ресторана, кафе и отеля: локация, меню, реклама и отзывы.'],
    en: ['Restaurant marketing tools with AI | DK Agency', 'AI-powered analysis and planning tools for restaurants, cafés and hotels: location, menu, advertising and complaints.'],
    tr: ['Restoran pazarlama araçları — yapay zekâ ile | DK Agency', 'Restoran, kafe ve otel için yapay zekâ destekli analiz ve planlama araçları: lokasyon, menü, reklam ve şikâyet.'],
  },
  '/elaqe': {
    az: ['Bizimlə əlaqə — DK Agency, Bakı', 'Restoran, kafe və ya otelinizlə bağlı sual, təklif və ya əməkdaşlıq fikriniz varsa, ən doğru kanaldan başlayın.'],
    ru: ['Контакты — DK Agency, Баку', 'Вопрос, предложение или идея партнёрства по ресторану, кафе или отелю? Начните с правильного канала.'],
    en: ['Contact — DK Agency, Baku', 'A question, proposal or partnership idea about your restaurant, café or hotel? Start from the right channel.'],
    tr: ['Bize ulaşın — DK Agency, Bakü', 'Restoran, kafe veya otelinizle ilgili soru, öneri veya iş birliği fikriniz varsa doğru kanaldan başlayın.'],
  },
  '/ilanlar': {
    az: ['Satılıq restoran, kafe və françayz elanları | DK Agency', 'Azərbaycanda restoran devri, françayz, ortaq axtarışı, obyekt icarəsi və HoReCa avadanlıq elanları bir vitrində.'],
    ru: ['Продажа ресторанов, кафе и франшиз: объявления | DK Agency', 'Передача ресторана, франшиза, поиск партнёра, аренда объекта и оборудование HoReCa в Азербайджане — в одном месте.'],
    en: ['Restaurants, cafés and franchises for sale | DK Agency', 'Restaurant transfers, franchises, partnerships, venue rentals and HoReCa equipment listings in Azerbaijan.'],
    tr: ['Devren satılık restoran, kafe ve franchise ilanları | DK Agency', 'Azerbaycan’da restoran devri, franchise, ortak arayışı, mekân kiralama ve HoReCa ekipman ilanları tek vitrinde.'],
  },
} as const satisfies Record<string, Copy>;

function build(copy: Copy, rawLocale: string | null | undefined, path: string): Metadata {
  const locale = normalizeLocale(rawLocale);
  const [title, description] = copy[locale];
  return { title, description, alternates: getAlternates(locale, path) };
}

/** Metadata of one /toolkit/<slug> page. */
export function toolMetadata(rawLocale: string | null | undefined, slug: ToolMetaSlug | 'pnl-simulator'): Metadata {
  const canonicalSlug = slug === 'pnl-simulator' ? TOOL_CANONICAL_ALIAS['pnl-simulator'] : slug;
  return build(TOOL_META[canonicalSlug], rawLocale, `/toolkit/${canonicalSlug}`);
}

/** Metadata of a section index page (/toolkit, /blog, /haberler, …). */
export function indexMetadata(rawLocale: string | null | undefined, path: keyof typeof INDEX_META): Metadata {
  return build(INDEX_META[path], rawLocale, path);
}
