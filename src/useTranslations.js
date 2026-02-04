import { useEffect, useState } from "react";

const dicts = {
  uz: {
    home: "Bosh sahifa",
    packages: "Paketlar",
    contracts: "Shartnomalar",
    licenses: "Litsenziyalar",
    register: "Ro‘yxatdan o‘tish",
    slogan: "Bizning mijoz bo‘ling",
    buy: "Sotib olish",
    days: "kun",
    people: "odam",
    rating: "Reyting",
    travelers: "Sayohatchilar",
    chooseCountry: "Davlatlarni tanlang",
    details: "Batafsil",

    packagesTitle: "Paket Bo‘limi",
    packagesSub: "Bizning maxsus paketlarimizdan foydalaning",

    heroTitle: "Dunyo bilan sayohat faqat safar emas — bu yangi hissiyotlar",
    heroSub: "Biz sizni orzularingizdagi sayohat sari yetaklaymiz.",

    payment: "To‘lov",
    bankLoading: "Bank bilan bog‘lanmoqda...",
    payNow: "To‘lovni amalga oshirish",
    cardNumber: "Karta raqami",
    phone: "Telefon raqam",
    continue: "Davom etish",
    getSms: "SMS olish",
    confirmPay: "To‘lovni tasdiqlash",

    machu_title: "Klassik Machu Picchu",
    machu_desc: "Inkalarning yo‘qolgan qal’asini kashf eting.",
    valley_title: "Muqaddas vodiy tadqiqotchisi",
    valley_desc: "Muqaddas vodiy va qadimiy shaharlar.",
    turkey_title: "Turkiya sayohati",
    turkey_desc: "Istanbul bo‘ylab unutilmas sayohat",
    dubai_title: "Dubai sayohati",
    dubai_desc: "Hashamatli va zamonaviy shahar",
    paris_title: "Parij sayohati",
    paris_desc: "Romantik shahar bo‘ylab sayohat",
     packagesTitle: "Paket Bo‘limi",
    packagesSub: "Bizning maxsus paketlarimizdan foydalaning",


    packagesTitle: "Paket Bo‘limi",
    packagesSub: "Bizning maxsus paketlarimizdan foydalaning",

    heroTop: "Biz bilan chet el mamlakatlariga sayohat qiling",
    heroTitle: "Dunyo bilan sayohat faqat safar emas — bu yangi hissiyotlar",
    heroSub: "Biz sizni orzularingizdagi sayohat sari yetaklaymiz.",

    payment: "To‘lov",
    bankLoading: "Bank bilan bog‘lanmoqda...",
    payNow: "To‘lovni amalga oshirish",
    cardNumber: "Karta raqami",
    phone: "Telefon raqam",
    continue: "Davom etish",
    getSms: "SMS olish",
    confirmPay: "To‘lovni tasdiqlash",
    successPay: "To‘lov muvaffaqiyatli!",
    serverError: "Server bilan aloqa yo‘q",
    package: "Paket",
    amount: "Summa",
    method: "Usul",
    date: "Sana",

    machu_title: "Klassik Machu Picchu",
    machu_desc: "Inkalarning yo‘qolgan qal’asini kashf eting.",
    valley_title: "Muqaddas vodiy tadqiqotchisi",
    valley_desc: "Muqaddas vodiy va qadimiy shaharlar.",
    turkey_title: "Turkiya sayohati",
    turkey_desc: "Istanbul bo‘ylab unutilmas sayohat",
    dubai_title: "Dubai sayohati",
    dubai_desc: "Hashamatli va zamonaviy shahar",
    paris_title: "Parij sayohati",
    paris_desc: "Romantik shahar bo‘ylab sayohat",

    country_usa: "Amerika",
    country_kz: "Qozog‘iston",
    country_turkey: "Turkiya",
    country_uae: "BAA",
    country_france: "Fransiya",
    contractsTitle: "Xalqaro Shartnomalarimiz",
contractsSub: "Biz quyidagi davlatlar bilan rasmiy hamkorlik shartnomalariga egamiz",

contract_turkey_title: "Turkiya",
contract_turkey_desc: "Turkiyaning eng yirik tur kompaniyalari bilan rasmiy shartnoma.",

contract_uae_title: "BAA (Dubai)",
contract_uae_desc: "Dubai premium mehmonxonalari va sayohat agentliklari bilan hamkorlik.",

contract_france_title: "Fransiya",
contract_france_desc: "Yevropaning mashhur tur firmalari bilan rasmiy shartnoma.",

contract_malaysia_title: "Malayziya",
contract_malaysia_desc: "Osiyo yo‘nalishlari uchun ishonchli hamkorlik.",

details: "Batafsil",
contract_turkey_title: "Turkiya",
contract_turkey_desc: "Turkiyaning eng yirik tur kompaniyalari bilan rasmiy shartnoma.",
contract_turkey_details: "Mazkur shartnoma Turkiya bo‘ylab mehmonxona, transfer va gid xizmatlarini rasmiy taqdim etish uchun imzolangan.",

contractsTitle: "Xalqaro Shartnomalarimiz",
contractsSub: "Biz quyidagi davlatlar bilan rasmiy hamkorlik shartnomalariga egamiz",

// ================= LICENSE PAGE =================
licenseTitle: "Kompaniya litsenziyasi",
licenseSub: "Kompaniyamiz rasmiy davlat litsenziyasi asosida faoliyat yuritadi.",

founded: "Tashkil topgan sana",
founder: "Asoschisi",
reason: "Tashkil etilish sababi",
licenseNumber: "Litsenziya raqami",
issuedDate: "Berilgan sana",
validUntil: "Amal qilish muddati",

download: "📄 Yuklab olish",
print: "🖨 Chop etish",



  },

  ru: {
    home: "Главная",
    packages: "Пакеты",
    contracts: "Договоры",
    licenses: "Лицензии",
    register: "Регистрация",
    slogan: "Станьте нашим клиентом",
    buy: "Купить",
    days: "дней",
    people: "человек",
    rating: "Рейтинг",
    travelers: "Путешественники",
    chooseCountry: "Выбрать страну",
    details: "Подробнее",

    packagesTitle: "Раздел пакетов",
    packagesSub: "Воспользуйтесь нашими специальными пакетами",

    heroTop: "Путешествуйте за границу вместе с нами",
    heroTitle: "Путешествие — это не просто поездка, это новые эмоции",
    heroSub: "Мы ведем вас к путешествию вашей мечты.",

    payment: "Оплата",
    bankLoading: "Соединение с банком...",
    payNow: "Оплатить",
    cardNumber: "Номер карты",
    phone: "Телефон",
    continue: "Продолжить",
    getSms: "Получить SMS",
    confirmPay: "Подтвердить оплату",
    successPay: "Платеж успешен!",
    serverError: "Ошибка сервера",
    package: "Пакет",
    amount: "Сумма",
    method: "Метод",
    date: "Дата",

    machu_title: "Классический Мачу-Пикчу",
    machu_desc: "Откройте затерянную крепость инков.",
    valley_title: "Исследователь Священной долины",
    valley_desc: "Священная долина и древние города.",
    turkey_title: "Путешествие в Турцию",
    turkey_desc: "Незабываемый тур по Стамбулу",
    dubai_title: "Путешествие в Дубай",
    dubai_desc: "Роскошный и современный город",
    paris_title: "Путешествие в Париж",
    paris_desc: "Романтический тур по городу",

    country_usa: "Америка",
    country_kz: "Казахстан",
    country_turkey: "Турция",
    country_uae: "ОАЭ",
    country_france: "Франция",

    packagesTitle: "Раздел пакетов",
    packagesSub: "Воспользуйтесь нашими специальными пакетами",
    buy: "Купить",
    days: "дней",
    people: "человек",

    machu_title: "Классический Мачу-Пикчу",
    machu_desc: "Откройте затерянную крепость инков.",
    valley_title: "Исследователь Священной долины",
    valley_desc: "Священная долина и древние города.",
    turkey_title: "Путешествие в Турцию",
    turkey_desc: "Незабываемый тур по Стамбулу",
    dubai_title: "Путешествие в Дубай",
    dubai_desc: "Роскошный и современный город",
    paris_title: "Путешествие в Париж",
    paris_desc: "Романтический тур по городу",
     packagesTitle: "Раздел пакетов",
    packagesSub: "Воспользуйтесь нашими специальными пакетами",

    contractsTitle: "Наши международные контракты",
contractsSub: "Мы имеем официальные контракты со следующими странами",

contract_turkey_title: "Турция",
contract_turkey_desc: "Официальное сотрудничество с крупнейшими туркомпаниями Турции.",

contract_uae_title: "ОАЭ (Дубай)",
contract_uae_desc: "Сотрудничество с премиум-отелями и агентствами Дубая.",

contract_france_title: "Франция",
contract_france_desc: "Официальные контракты с ведущими турфирмами Европы.",

contract_malaysia_title: "Малайзия",
contract_malaysia_desc: "Надежное сотрудничество для азиатских направлений.",

details: "Подробнее",

contractsTitle: "Наши международные соглашения",
contractsSub: "Мы имеем официальные соглашения с следующими странами",


licenseTitle: "Лицензия компании",
licenseSub: "Наша компания работает на основании государственной лицензии.",

founded: "Дата основания",
founder: "Основатель",
reason: "Причина создания",
licenseNumber: "Номер лицензии",
issuedDate: "Дата выдачи",
validUntil: "Срок действия",

download: "📄 Скачать",
print: "🖨 Печать",



  },

  en: {
    home: "Home",
    packages: "Packages",
    contracts: "Contracts",
    licenses: "Licenses",
    register: "Register",
    slogan: "Become our client",
    buy: "Buy",
    days: "days",
    people: "people",
    rating: "Rating",
    travelers: "Travelers",
    chooseCountry: "Choose country",
    details: "Details",

    packagesTitle: "Packages",
    packagesSub: "Use our special packages",

    heroTop: "Travel abroad with us",
    heroTitle: "Travel is not just a trip — it's new emotions",
    heroSub: "We guide you to the journey of your dreams.",

    payment: "Payment",
    bankLoading: "Connecting to bank...",
    payNow: "Pay now",
    cardNumber: "Card number",
    phone: "Phone",
    continue: "Continue",
    getSms: "Get SMS",
    confirmPay: "Confirm payment",
    successPay: "Payment successful!",
    serverError: "Server error",
    package: "Package",
    amount: "Amount",
    method: "Method",
    date: "Date",

    machu_title: "Classic Machu Picchu",
    machu_desc: "Discover the lost Inca fortress.",
    valley_title: "Sacred Valley Explorer",
    valley_desc: "Sacred valley and ancient cities.",
    turkey_title: "Turkey trip",
    turkey_desc: "Unforgettable Istanbul tour",
    dubai_title: "Dubai trip",
    dubai_desc: "Luxury and modern city",
    paris_title: "Paris trip",
    paris_desc: "Romantic city tour",

    country_usa: "USA",
    country_kz: "Kazakhstan",
    country_turkey: "Turkey",
    country_uae: "UAE",
    country_france: "France",
     packagesTitle: "Packages",
    packagesSub: "Use our special packages",
    buy: "Buy",
    days: "days",
    people: "people",

    machu_title: "Classic Machu Picchu",
    machu_desc: "Discover the lost Inca fortress.",
    valley_title: "Sacred Valley Explorer",
    valley_desc: "Sacred valley and ancient cities.",
    turkey_title: "Turkey trip",
    turkey_desc: "Unforgettable Istanbul tour",
    dubai_title: "Dubai trip",
    dubai_desc: "Luxury and modern city",
    paris_title: "Paris trip",
    paris_desc: "Romantic city tour",
      packagesTitle: "Packages",
    packagesSub: "Use our special packages",

    contractsTitle: "Our International Contracts",
contractsSub: "We have official cooperation agreements with the following countries",

contract_turkey_title: "Turkey",
contract_turkey_desc: "Official cooperation with the largest Turkish tour companies.",

contract_uae_title: "UAE (Dubai)",
contract_uae_desc: "Cooperation with premium hotels and agencies in Dubai.",

contract_france_title: "France",
contract_france_desc: "Official contracts with leading European travel companies.",

contract_malaysia_title: "Malaysia",
contract_malaysia_desc: "Reliable cooperation for Asian destinations.",

details: "Details",

contractsTitle: "Our International Contracts",
    contractsSub: "We have official cooperation agreements with the following countries",

    licenseTitle: "Company License",
licenseSub: "Our company operates under an official state license.",

founded: "Founded date",
founder: "Founder",
reason: "Reason for establishment",
licenseNumber: "License number",
issuedDate: "Issue date",
validUntil: "Valid until",

download: "📄 Download",
print: "🖨 Print",


  },

  tr: { home: "Ana sayfa", packages: "Paketler", contracts: "Sözleşmeler", licenses: "Lisanslar", register: "Kayıt ol", slogan: "Müşterimiz olun", buy: "Satın al", days: "gün", people: "kişi", rating: "Puan", travelers: "Gezginler", chooseCountry: "Ülke seç", details: "Detaylar", packagesTitle: "Paketler", packagesSub: "Özel paketlerimizden yararlanın", heroTop: "Bizimle yurt dışına seyahat edin", heroTitle: "Seyahat sadece bir yolculuk değil — yeni duygular", heroSub: "Sizi hayalinizdeki yolculuğa götürüyoruz.",
     packagesTitle: "Paketler",
    packagesSub: "Özel paketlerimizden yararlanın",
    buy: "Satın al",
    days: "gün",
    people: "kişi",

    machu_title: "Klasik Machu Picchu",
    machu_desc: "Kayıp İnka kalesini keşfedin.",
    valley_title: "Kutsal Vadi Keşfi",
    valley_desc: "Kutsal vadi ve antik şehirler.",
    turkey_title: "Türkiye turu",
    turkey_desc: "Unutulmaz İstanbul turu",
    dubai_title: "Dubai turu",
    dubai_desc: "Lüks ve modern şehir",
    paris_title: "Paris turu",
    paris_desc: "Romantik şehir turu",
     packagesTitle: "Paketler",
    packagesSub: "Özel paketlerimizden yararlanın",

    contract_turkey_title: "Türkiye",
contract_turkey_desc: "Türkiye'nin en büyük tur şirketleriyle resmi anlaşma.",
contract_turkey_details: "Türkiye genelinde otel, transfer ve rehber hizmetleri için imzalanmıştır.",

contract_uae_title: "BAE (Dubai)",
contract_uae_desc: "Dubai premium otelleri ve seyahat acenteleriyle iş birliği.",
contract_uae_details: "Dubai'de VIP hizmetler sunmak için imzalanmıştır.",

contract_france_title: "Fransa",
contract_france_desc: "Avrupa'nın ünlü tur firmalarıyla resmi anlaşma.",
contract_france_details: "Fransa ve komşu ülkelerde turlar düzenlemek için.",

contract_malaysia_title: "Malezya",
contract_malaysia_desc: "Asya destinasyonları için güvenilir ortaklık.",
contract_malaysia_details: "Güneydoğu Asya turları için imzalanmıştır.",

    contractsTitle: "Uluslararası Anlaşmalarımız",
    contractsSub: "Aşağıdaki ülkelerle resmi iş birliği anlaşmalarımız bulunmaktadır",
    licenseTitle: "Şirket Lisansı",
licenseSub: "Şirketimiz resmi devlet lisansı ile faaliyet göstermektedir.",

founded: "Kuruluş tarihi",
founder: "Kurucu",
reason: "Kuruluş nedeni",
licenseNumber: "Lisans numarası",
issuedDate: "Veriliş tarihi",
validUntil: "Geçerlilik süresi",

download: "📄 İndir",
print: "🖨 Yazdır",


   },
  kz: { home: "Басты бет", packages: "Пакеттер", contracts: "Келісімдер", licenses: "Лицензиялар", register: "Тіркелу", slogan: "Біздің клиент болыңыз", buy: "Сатып алу", days: "күн", people: "адам", rating: "Рейтинг", travelers: "Саяхатшылар", chooseCountry: "Елді таңдаңыз", details: "Толығырақ", packagesTitle: "Пакеттер", packagesSub: "Арнайы пакеттерімізді пайдаланыңыз", heroTop: "Бізбен шетелге саяхаттаңыз", heroTitle: "Саяхат — бұл тек сапар емес, жаңа сезімдер", heroSub: "Біз сізді армандаған сапарыңызға жетелейміз.", 
    buy: "Сатып алу",
    days: "күн",
    people: "адам",

    machu_title: "Мачу-Пикчу",
    machu_desc: "Инка қамалын ашыңыз.",
    valley_title: "Қасиетті алқап",
    valley_desc: "Қасиетті алқап пен көне қалалар.",
    turkey_title: "Түркия саяхаты",
    turkey_desc: "Стамбул туры",
    dubai_title: "Дубай",
    dubai_desc: "Заманауи қала",
    paris_title: "Париж",
    paris_desc: "Романтикалық қала",
     packagesTitle: "Пакеттер",
    packagesSub: "Арнайы пакеттерімізді пайдаланыңыз",
    contractsTitle: "Uluslararası Anlaşmalarımız",
contractsSub: "Aşağıdaki ülkelerle resmi işbirliği anlaşmalarımız var",
contract_turkey_title: "Түркия",
contract_turkey_desc: "Түркияның ең ірі тур компанияларымен ресми келісім.",
contract_turkey_details: "Қонақүй, трансфер және гид қызметтері үшін.",

contract_uae_title: "БАӘ (Дубай)",
contract_uae_desc: "Дубайдың премиум қонақүйлерімен серіктестік.",
contract_uae_details: "VIP қызметтерді ұсыну үшін.",

contract_france_title: "Франция",
contract_france_desc: "Еуропаның танымал тур компанияларымен келісім.",
contract_france_details: "Еуропалық турлар үшін.",

contract_malaysia_title: "Малайзия",
contract_malaysia_desc: "Азия бағыттары үшін сенімді серіктестік.",
contract_malaysia_details: "Оңтүстік-Шығыс Азия турлары үшін.",

     contractsTitle: "Біздің халықаралық келісімдеріміз",
    contractsSub: "Біз келесі елдермен ресми ынтымақтастық келісімдерге иеміз",
      licenseTitle: "Компания лицензиясы",
  licenseSub: "Біздің компания ресми мемлекеттік лицензия негізінде жұмыс істейді.",

  founded: "Құрылған күні",
  founder: "Құрушы",
  reason: "Құрылу себебі",
  licenseNumber: "Лицензия нөмірі",
  issuedDate: "Берілген күні",
  validUntil: "Жарамдылық мерзімі",

  download: "📄 Жүктеу",
  print: "🖨 Басып шығару",



  },
  tj: { home: "Асосӣ", packages: "Бастаҳо", contracts: "Шартномаҳо", licenses: "Литсензияҳо", register: "Қайдгирӣ", slogan: "Мизоҷи мо шавед", buy: "Харидан", days: "рӯз", people: "одам", rating: "Рейтинг", travelers: "Сайёҳон", chooseCountry: "Интихоби кишвар", details: "Муфассал", packagesTitle: "Бахши бастаҳо", packagesSub: "Аз бастаҳои махсуси мо истифода баред", heroTop: "Бо мо ба кишварҳои хориҷӣ сафар кунед", heroTitle: "Сафар танҳо роҳ нест — эҳсосоти нав аст", heroSub: "Мо шуморо ба сафари орзуҳоятон мебарем.",
    buy: "Харидан",
    days: "рӯз",
    people: "одам",

    machu_title: "Мачу Пикчу",
    machu_desc: "Қалъаи инкаро бинед.",
    valley_title: "Водии муқаддас",
    valley_desc: "Водӣ ва шаҳрҳои қадим.",
    turkey_title: "Сафари Туркия",
    turkey_desc: "Сафари Истанбул",
    dubai_title: "Дубай",
    dubai_desc: "Шаҳри муосир",
    paris_title: "Париж",
    paris_desc: "Шаҳри ошиқон",
     packagesTitle: "Бастаҳо",
    packagesSub: "Аз бастаҳои махсуси мо истифода баред",
    contractsTitle: "Шартномаҳои байналмилалии мо",
contractsSub: "Мо бо кишварҳои зерин шартномаҳои расмӣ дорем",

contract_turkey_title: "Туркия",
contract_turkey_desc: "Ҳамкорӣ бо ширкатҳои бузурги сайёҳии Туркия.",

contract_uae_title: "АМА (Дубай)",
contract_uae_desc: "Ҳамкорӣ бо меҳмонхонаҳои олӣ ва агентӣ дар Дубай.",

contract_france_title: "Фаронса",
contract_france_desc: "Шартнома бо ширкатҳои пешсафи сайёҳии Аврупо.",

contract_malaysia_title: "Малайзия",
contract_malaysia_desc: "Ҳамкории боэътимод барои самтҳои Осиё.",

details: "Муфассал",


 contractsTitle: "Созишномаҳои байналмилалии мо",
    contractsSub: "Мо бо кишварҳои зерин шартномаҳои расмии ҳамкорӣ дорем",
    licenseTitle: "Литсензияи ширкат",
licenseSub: "Ширкати мо дар асоси иҷозатномаи давлатӣ фаъолият мекунад.",

founded: "Санаи таъсис",
founder: "Муассис",
reason: "Сабаби таъсис",
licenseNumber: "Рақами литсензия",
issuedDate: "Санаи додашуда",
validUntil: "Муҳлати амал",

download: "📄 Боргирӣ",
print: "🖨 Чоп кардан",


   },
  az: { home: "Əsas səhifə", packages: "Paketlər", contracts: "Müqavilələr", licenses: "Lisenziyalar", register: "Qeydiyyat", slogan: "Müştərimiz olun", buy: "Al", days: "gün", people: "nəfər", rating: "Reytinq", travelers: "Səyahətçilər", chooseCountry: "Ölkə seç", details: "Ətraflı", packagesTitle: "Paketlər", packagesSub: "Xüsusi paketlərimizdən istifadə edin", heroTop: "Bizimlə xaricə səyahət edin", heroTitle: "Səyahət sadəcə yol deyil — yeni hisslərdir", heroSub: "Sizi arzuladığınız səyahətə aparırıq.",
    buy: "Al",
    days: "gün",
    people: "nəfər",

    machu_title: "Machu Picchu",
    machu_desc: "İnka qalası",
    valley_title: "Müqəddəs vadi",
    valley_desc: "Qədim şəhərlər",
    turkey_title: "Türkiyə turu",
    turkey_desc: "İstanbul turu",
    dubai_title: "Dubay",
    dubai_desc: "Müasir şəhər",
    paris_title: "Paris",
    paris_desc: "Romantik şəhər",
    packagesTitle: "Paketlər",
    packagesSub: "Xüsusi paketlərimizdən istifadə edin",
    contractsTitle: "Beynəlxalq Müqavilələrimiz",
contractsSub: "Aşağıdakı ölkələrlə rəsmi əməkdaşlıq müqavilələrimiz var",

contract_turkey_title: "Türkiyə",
contract_turkey_desc: "Türkiyənin ən böyük tur şirkətləri ilə əməkdaşlıq.",

contract_uae_title: "BƏƏ (Dubay)",
contract_uae_desc: "Dubayın premium otelləri və agentlikləri ilə əməkdaşlıq.",

contract_france_title: "Fransa",
contract_france_desc: "Avropanın aparıcı tur şirkətləri ilə müqavilə.",

contract_malaysia_title: "Malayziya",
contract_malaysia_desc: "Asiya istiqamətləri üçün etibarlı tərəfdaşlıq.",

details: "Ətraflı",

 contractsTitle: "Beynəlxalq Müqavilələrimiz",
    contractsSub: "Aşağıdakı ölkələrlə rəsmi əməkdaşlıq müqavilələrimiz var",

    licenseTitle: "Şirkət lisenziyası",
licenseSub: "Şirkətimiz rəsmi dövlət lisenziyası əsasında fəaliyyət göstərir.",

founded: "Təsis tarixi",
founder: "Təsisçi",
reason: "Yaradılma səbəbi",
licenseNumber: "Lisenziya nömrəsi",
issuedDate: "Verilmə tarixi",
validUntil: "Etibarlılıq müddəti",

download: "📄 Yüklə",
print: "🖨 Çap et",


   },
  ar: { home: "الرئيسية", packages: "الباقات", contracts: "العقود", licenses: "التراخيص", register: "تسجيل", slogan: "كن عميلنا", buy: "شراء", days: "أيام", people: "أشخاص", rating: "التقييم", travelers: "المسافرون", chooseCountry: "اختر الدولة", details: "تفاصيل", packagesTitle: "الباقات", packagesSub: "استخدم باقاتنا الخاصة", heroTop: "سافر إلى الخارج معنا", heroTitle: "السفر ليس مجرد رحلة — بل مشاعر جديدة", heroSub: "نقودك إلى رحلة أحلامك.",
    buy: "شراء",
    days: "أيام",
    people: "أشخاص",

    machu_title: "ماتشو بيتشو",
    machu_desc: "قلعة الإنكا",
    valley_title: "الوادي المقدس",
    valley_desc: "مدن قديمة",
    turkey_title: "رحلة تركيا",
    turkey_desc: "جولة اسطنبول",
    dubai_title: "دبي",
    dubai_desc: "مدينة حديثة",
    paris_title: "باريس",
    paris_desc: "مدينة رومانسية",
    packagesTitle: "الباقات",
    packagesSub: "استخدم باقاتنا الخاصة",
    contractsTitle: "عقودنا الدولية",
contractsSub: "لدينا اتفاقيات تعاون رسمية مع الدول التالية",

contract_turkey_title: "تركيا",
contract_turkey_desc: "تعاون رسمي مع أكبر شركات السياحة في تركيا.",

contract_uae_title: "الإمارات (دبي)",
contract_uae_desc: "تعاون مع الفنادق والوكالات الفاخرة في دبي.",

contract_france_title: "فرنسا",
contract_france_desc: "عقود رسمية مع كبرى شركات السياحة الأوروبية.",

contract_malaysia_title: "ماليزيا",
contract_malaysia_desc: "شراكة موثوقة للوجهات الآسيوية.",

details: "تفاصيل",

contractsTitle: "اتفاقياتنا الدولية",
    contractsSub: "لدينا اتفاقيات تعاون رسمية مع الدول التالية",

    licenseTitle: "رخصة الشركة",
licenseSub: "تعمل شركتنا بموجب ترخيص حكومي رسمي.",

founded: "تاريخ التأسيس",
founder: "المؤسس",
reason: "سبب التأسيس",
licenseNumber: "رقم الترخيص",
issuedDate: "تاريخ الإصدار",
validUntil: "ساري حتى",

download: "📄 تحميل",
print: "🖨 طباعة",


   },
  zh: { home: "首页", packages: "套餐", contracts: "合同", licenses: "许可证", register: "注册", slogan: "成为我们的客户", buy: "购买", days: "天", people: "人", rating: "评分", travelers: "旅行者", chooseCountry: "选择国家", details: "详情", packagesTitle: "套餐", packagesSub: "使用我们的特别套餐", heroTop: "和我们一起出国旅行", heroTitle: "旅行不仅仅是旅程 — 更是新的感受", heroSub: "我们带你走向梦想之旅。",
    buy: "购买",
    days: "天",
    people: "人",

    machu_title: "马丘比丘",
    machu_desc: "印加堡垒",
    valley_title: "圣谷",
    valley_desc: "古城",
    turkey_title: "土耳其之旅",
    turkey_desc: "伊斯坦布尔",
    dubai_title: "迪拜",
    dubai_desc: "现代城市",
    paris_title: "巴黎",
    paris_desc: "浪漫之都",
     packagesTitle: "套餐",
    packagesSub: "使用我们的特别套餐",
    contract_turkey_title: "Türkiye",
contract_turkey_title: "土耳其",
contract_turkey_desc: "与土耳其最大的旅游公司签署正式协议。",
contract_turkey_details: "用于酒店、接送和导游服务。",

contract_uae_title: "阿联酋（迪拜）",
contract_uae_desc: "与迪拜高端酒店合作。",
contract_uae_details: "提供VIP服务。",

contract_france_title: "法国",
contract_france_desc: "与欧洲知名旅游公司合作。",
contract_france_details: "用于欧洲旅游服务。",

contract_malaysia_title: "马来西亚",
contract_malaysia_desc: "亚洲旅游的可靠合作伙伴。",
contract_malaysia_details: "用于东南亚旅游。",
contractsTitle: "我们的国际合作协议",
    contractsSub: "我们与以下国家拥有正式合作协议",

    licenseTitle: "公司许可证",
licenseSub: "我们公司在国家正式许可证的基础上运营。",

founded: "成立日期",
founder: "创始人",
reason: "成立原因",
licenseNumber: "许可证号码",
issuedDate: "签发日期",
validUntil: "有效期",

download: "📄 下载",
print: "🖨 打印",



   },
};

export default function useTranslations(lang) {
  const [dict, setDict] = useState(dicts[lang] || dicts.uz);
  useEffect(() => {
    setDict(dicts[lang] || dicts.uz);
  }, [lang]);
  return (key) => dict[key] || key;
}














