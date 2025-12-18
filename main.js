// =====================
// TRANSLATIONS (I18N)
// =====================
const translations = {
  uz: {
    // NAV
    "nav.home": "Home",
    "nav.about": "Biz haqimizda",
    "nav.services": "Xizmatlar",
    "nav.contact": "Aloqa",

    // HOME
    "home.pill": "E-portal · Raqamli xizmatlar yo‘riqnomalari",
    "home.title": "E-portal — davlatning raqamli xizmatlari bo‘yicha qulay ma’lumotlar maydoni",
    "home.subtitle":
      "E-portal orqali E-imzo va my.gov.uz kabi onlayn xizmatlardan foydalanish uchun qadam-baqadam ko‘rsatmalar, tavsiyalar va foydali havolalarni topasiz.",
    "home.btnServices": "Xizmatlarni ko‘rish",
    "home.btnAbout": "Batafsil ma’lumot",
    "home.metric1.value": "10+ yo‘nalish",
    "home.metric1.label": "E-imzo va my.gov.uz bo‘yicha",
    "home.metric2.value": "3 til",
    "home.metric2.label": "UZ · RU · EN",
    "home.metric3.value": "24/7",
    "home.metric3.label": "onlayn ma’lumot",
    "home.mini1.label": "Boshlash",
    "home.mini1.text":
      "E-imzo o‘rnatish va my.gov.uz xizmatlaridan foydalanishni soddalashtirilgan shaklda o‘rganing.",
    "home.mini2.label": "Qulaylik",
    "home.mini2.text":
      "Ish stoli va mobil qurilmalarda qulay ishlaydigan zamonaviy interfeys.",

    // ABOUT
    "about.title": "Biz haqimizda",
    "about.subtitle":
      "E-portal — foydalanuvchilarga E-imzo va my.gov.uz xizmatlaridan foydalanishni osonlashtiruvchi ma’lumotlar sayti.",
    "about.card1.title": "Kimlar uchun?",
    "about.card1.text":
      "Tadbirkorlar, jismoniy shaxslar va davlat xizmatlaridan mustaqil foydalanmoqchi bo‘lgan barcha foydalanuvchilar uchun.",
    "about.card2.title": "Maqsadimiz",
    "about.card2.text":
      "Murakkab ko‘rinadigan E-imzo va onlayn xizmatlarni sodda, tushunarli va bir joyga jamlangan ko‘rinishda taqdim etish.",
    "about.card3.title": "Afzalliklar",
    "about.card3.text":
      "Ko‘rsatmalar, foydali maslahatlar va havolalar orqali vaqtni tejash va xatolardan qochishga yordam beramiz.",

    // SERVICES (page header)
    "services.title": "Xizmatlar",
    "services.subtitle":
      "Quyidagi yo‘nalishlar bo‘yicha qadam-baqadam ko‘rsatmalar va foydali ma’lumotlarni taqdim etamiz.",

    // 24 SERVICES CATEGORIES
    "services.cat1.title": "1. Sog‘liqni saqlash",
    "services.cat1.item1": "Vaqtincha mehnatga layoqatsizlik varaqasi",
    "services.cat1.item2": "Tibbiyot xodimlarining malaka toifasi",

    "services.cat2.title": "2. Bandlik va mehnat",
    "services.cat2.item1": "Ishsizlik nafaqasi",
    "services.cat2.item2": "Ishga joylashishga kerakli hujjatlar",

    "services.cat3.title": "3. Ta’lim",
    "services.cat3.item1": "Chet tilini bilish darajasini aniqlash",
    "services.cat3.item2": "Bakalavr talabalari uchun davlat stipendiyalari",

    "services.cat4.title": "4. Ijtimoiy himoya",
    "services.cat4.item1": "Bolalar nafaqasi va moddiy yordam olish",
    "services.cat4.item2": "Keksalar va nogironlar uchun sanatoriyga yo‘llanma",

    "services.cat5.title": "5. Adliya",
    "services.cat5.item1": "Tug‘ilganlik guvohnomasi",
    "services.cat5.item2": "Nikohni qayd etish",

    "services.cat6.title": "6. Ekologiya",
    "services.cat6.item1": "Ozon qatlamini buzuvchi moddalar eksport/import",
    "services.cat6.item2": "Ekologik auditorning sertifikati",

    "services.cat7.title": "7. Subsidiya",
    "services.cat7.item1": "O‘quvchilarning transport xarajatlarini qoplash subsidiyasi",
    "services.cat7.item2": "Ipoteka krediti uchun subsidiya",

    "services.cat8.title": "8. Oila va bolalar",
    "services.cat8.item1": "Bolani bog‘chaga joylashtirish",
    "services.cat8.item2": "Bog‘cha to‘lovlari to‘g‘risida ma’lumot",

    "services.cat9.title": "9. Ko‘chmas mulk",
    "services.cat9.item1": "Ko‘chmas mulkni davlat ro‘yxatidan o‘tkazish",
    "services.cat9.item2": "Qurilishni boshlash uchun ruxsatnoma",

    "services.cat10.title": "10. Fuqarolik",
    "services.cat10.item1": "Yashash joyiga doimiy ro‘yxatga turish",
    "services.cat10.item2": "ID karta olishga ariza yuborish",

    "services.cat11.title": "11. Ma’lumotnomalar",
    "services.cat11.item1": "O‘lim ro‘yxatga olinganligi ma’lumotnomasi",
    "services.cat11.item2": "Sudlanmaganlik ma’lumotnomasi",

    "services.cat12.title": "12. Davlat aktivlari",
    "services.cat12.item1": "Yer uchastkasini xususiylashtirish",
    "services.cat12.item2": "Davlat mulkini xususiylashtirish",

    "services.cat13.title": "13. Iqtisodiyot va biznes",
    "services.cat13.item1": "Kredit tarixini olish",
    "services.cat13.item2": "Kredit bitimini tuzishga taqiq",

    "services.cat14.title": "14. Litsenziya",
    "services.cat14.item1": "Mehnat faoliyati tasdiqnomasini olish",
    "services.cat14.item2": "Yuridik shaxslarning sertifikatlari haqida ma’lumot",

    "services.cat15.title": "15. Yoshlar",
    "services.cat15.item1": "O‘qish joyidan ma’lumotnoma olish",
    "services.cat15.item2": "Xalqaro imtihon tizimlari bo‘yicha xarajatlarni qoplash",

    "services.cat16.title": "16. Bojxona",
    "services.cat16.item1": "Jismoniy shaxsga kelgan xalqaro pochta jo‘natmalari",
    "services.cat16.item2": "Tovarlarni elektron deklaratsiyalash",

    "services.cat17.title": "17. Transport",
    "services.cat17.item1": "Haydovchilik guvohnomasini rasmiylashtirish",
    "services.cat17.item2": "Yangi transport vositasini ro‘yxatdan o‘tkazish",

    "services.cat18.title": "18. Axborot va aloqa",
    "services.cat18.item1": "IMEI raqamni ro‘yxatdan o‘tkazish",
    "services.cat18.item2": "Pochta yuborish",

    "services.cat19.title": "19. Geologiya",
    "services.cat19.item1": "Ozonni buzuvchi mahsulotlarni import/eksport qilish",
    "services.cat19.item2": "Yovvoyi hayvonlarni olib kirish va chetga olib chiqish",

    "services.cat20.title": "20. Pensiya",
    "services.cat20.item1": "Pensiya tayinlashga ariza berish",
    "services.cat20.item2": "Pensiya jamg‘armasi bo‘limlar manzillari",

    "services.cat21.title": "21. Madaniyat, turizm va sport",
    "services.cat21.item1": "Sport maktablariga o‘qishga kirish",
    "services.cat21.item2": "Sport pasportlarini berish",

    "services.cat22.title": "22. UJKX",
    "services.cat22.item1": "Kommunal to‘lovlar",
    "services.cat22.item2": "Elektr tarmog‘iga ulanish",

    "services.cat23.title": "23. Soliqlar",
    "services.cat23.item1": "Ish haqi ma’lumotlari",
    "services.cat23.item2": "O‘zini o‘zi band qilgan shaxslar",

    "services.cat24.title": "24. Sinov tartibida",
    "services.cat24.item1": "Yillik daromadlar deklaratsiyasi",

    // CONTACT (page)
    "contact.title": "Xabar qoldiring",
    "contact.subtitle": "So‘rovingizga imkon qadar tez javob beramiz.",

    "contact.form.name.label": "To‘liq ism",
    "contact.form.name.placeholder": "Ismingiz",
    "contact.form.phone.label": "Telefon raqami",
    "contact.form.phone.placeholder": "+998 XX XXX XX XX",
    "contact.form.message.label": "Xabar",
    "contact.form.message.placeholder": "Xabaringizni yozing...",
    "contact.form.submit": "Xabar yuborish",

    "contact.info.title": "Aloqa ma’lumotlari",
    "contact.info.address.label": "Manzil",
    "contact.info.address.line1": "100 Innovation St",
    "contact.info.address.line2": "Toshkent, 100000",
    "contact.info.email.label": "Email",
    "contact.info.phone.label": "Telefon",
    "contact.info.hours.label": "Ish vaqti",
    "contact.info.hours.line1": "Dush–Jum: 09:00–18:00",
    "contact.info.hours.line2": "Shan: 10:00–16:00 (UTC)",

    "contact.location.title": "Lokatsiya",
    "contact.location.subtitle": "Ofisimizga tashrif buyuring yoki eng tez yo‘lni xaritadan toping.",
    "contact.location.address": "E-Portal HQ, 100 Innovation Street, Toshkent, O‘zbekiston",

    // FOOTER (new system)
    "footer.tagline": "Davlat xizmatlari — sodda, xavfsiz va hamma uchun qulay.",
    "footer.services.title": "Xizmatlar",
    "footer.services.item1": "E-Imzo",
    "footer.services.item2": "Elektron ariza",
    "footer.services.item3": "To‘lovlar",
    "footer.services.item4": "Onlayn ma’lumot",
    "footer.company.title": "Kompaniya",
    "footer.company.item1": "Biz haqimizda",
    "footer.company.item2": "Aloqa",
    "footer.company.item3": "Maxfiylik",
    "footer.company.item4": "Foydalanish shartlari",
    "footer.follow.title": "Kuzatib boring",
    "footer.copy": "© 2025 E-Portal. Barcha huquqlar himoyalangan.",
    "footer.links.privacy": "Maxfiylik",
    "footer.links.terms": "Shartlar",
    "footer.links.sitemap": "Sayt xaritasi",

    // SOCIAL aria-label (optional)
    "social.instagram": "Instagram",
    "social.telegram": "Telegram",
    "social.facebook": "Facebook",
    "social.youtube": "YouTube",
  },

  ru: {
    "nav.home": "Главная",
    "nav.about": "О нас",
    "nav.services": "Услуги",
    "nav.contact": "Контакты",

    "home.pill": "E-portal · Гид по цифровым услугам",
    "home.title": "E-portal — удобное информационное пространство по цифровым госуслугам",
    "home.subtitle":
      "На E-portal вы найдёте пошаговые инструкции, советы и полезные ссылки по ЭЦП и сервисам my.gov.uz.",
    "home.btnServices": "Посмотреть услуги",
    "home.btnAbout": "Подробнее",
    "home.metric1.value": "10+ направлений",
    "home.metric1.label": "по ЭЦП и my.gov.uz",
    "home.metric2.value": "3 языка",
    "home.metric2.label": "UZ · RU · EN",
    "home.metric3.value": "24/7",
    "home.metric3.label": "доступ к информации",
    "home.mini1.label": "Старт",
    "home.mini1.text": "Изучайте установку ЭЦП и работу с my.gov.uz в упрощённом формате.",
    "home.mini2.label": "Удобство",
    "home.mini2.text": "Современный интерфейс, удобный на компьютерах и мобильных устройствах.",
    "home.what.title": "Что вы делаете с электронным порталом?",
    "home.what.card1.title": "1. Понимание основных требований",
    "home.what.card1.text": "Краткие и понятные пояснения о типах электронных подписей, сроках действия сертификатов, требованиях к браузерам и дополнительных программах.",
    "home.what.card2.title": "2. Пошаговое руководство",
    "home.what.card2.text": "Пошаговые инструкции с четкими скриншотами и текстовыми пояснениями для каждой услуги.",
    "home.what.card3.title": "3. Если есть проблема, найдётся и решение.",
    "home.what.card3.text": "Сэкономьте время, ознакомившись с отдельным разделом (Часто задаваемые вопросы) о распространенных ошибках и способах их устранения.",

    "about.title": "О нас",
    "about.subtitle":
      "E-portal — информационный сайт, упрощающий использование ЭЦП и услуг портала my.gov.uz.",
    "about.card1.title": "Для кого?",
    "about.card1.text":
      "Для предпринимателей, физических лиц и всех, кто хочет самостоятельно пользоваться государственными онлайн-услугами.",
    "about.card2.title": "Наша цель",
    "about.card2.text": "Сделать ЭЦП и онлайн-сервисы проще и понятнее, собрать ключевую информацию в одном месте.",
    "about.card3.title": "Преимущества",
    "about.card3.text": "Помогаем экономить время и избегать ошибок с помощью инструкций, советов и полезных ссылок.",

    "services.title": "Услуги",
    "services.subtitle": "Мы предоставляем пошаговые инструкции и полезную информацию по следующим направлениям.",

    "services.cat1.title": "1. Здравоохранение",
    "services.cat1.item1": "Листок временной нетрудоспособности",
    "services.cat1.item2": "Квалификационная категория медработников",

    "services.cat2.title": "2. Занятость и труд",
    "services.cat2.item1": "Пособие по безработице",
    "services.cat2.item2": "Документы для трудоустройства",

    "services.cat3.title": "3. Образование",
    "services.cat3.item1": "Определение уровня владения иностранным языком",
    "services.cat3.item2": "Госстипендии для студентов бакалавриата",

    "services.cat4.title": "4. Социальная защита",
    "services.cat4.item1": "Детские пособия и материальная помощь",
    "services.cat4.item2": "Путёвка в санаторий для пожилых и людей с инвалидностью",

    "services.cat5.title": "5. Юстиция",
    "services.cat5.item1": "Свидетельство о рождении",
    "services.cat5.item2": "Регистрация брака",

    "services.cat6.title": "6. Экология",
    "services.cat6.item1": "Экспорт/импорт веществ, разрушающих озоновый слой",
    "services.cat6.item2": "Сертификат экологического аудитора",

    "services.cat7.title": "7. Субсидии",
    "services.cat7.item1": "Субсидия на транспортные расходы учащихся",
    "services.cat7.item2": "Субсидия на ипотечный кредит",

    "services.cat8.title": "8. Семья и дети",
    "services.cat8.item1": "Устройство ребёнка в детский сад",
    "services.cat8.item2": "Информация об оплате детского сада",

    "services.cat9.title": "9. Недвижимость",
    "services.cat9.item1": "Госрегистрация недвижимости",
    "services.cat9.item2": "Разрешение на начало строительства",

    "services.cat10.title": "10. Гражданство",
    "services.cat10.item1": "Постоянная регистрация по месту жительства",
    "services.cat10.item2": "Подача заявления на получение ID-карты",

    "services.cat11.title": "11. Справки",
    "services.cat11.item1": "Справка о регистрации смерти",
    "services.cat11.item2": "Справка о несудимости",

    "services.cat12.title": "12. Государственные активы",
    "services.cat12.item1": "Приватизация земельного участка",
    "services.cat12.item2": "Приватизация госимущества",

    "services.cat13.title": "13. Экономика и бизнес",
    "services.cat13.item1": "Получение кредитной истории",
    "services.cat13.item2": "Запрет на заключение кредитного договора",

    "services.cat14.title": "14. Лицензирование",
    "services.cat14.item1": "Получение подтверждения трудовой деятельности",
    "services.cat14.item2": "Информация о сертификатах юрлиц",

    "services.cat15.title": "15. Молодёжь",
    "services.cat15.item1": "Справка с места учёбы",
    "services.cat15.item2": "Компенсация расходов по международным экзаменам",

    "services.cat16.title": "16. Таможня",
    "services.cat16.item1": "Международные почтовые отправления на физлицо",
    "services.cat16.item2": "Электронное декларирование товаров",

    "services.cat17.title": "17. Транспорт",
    "services.cat17.item1": "Оформление водительского удостоверения",
    "services.cat17.item2": "Регистрация нового транспортного средства",

    "services.cat18.title": "18. Информация и связь",
    "services.cat18.item1": "Регистрация IMEI",
    "services.cat18.item2": "Отправка почты",

    "services.cat19.title": "19. Геология",
    "services.cat19.item1": "Импорт/экспорт озоноразрушающей продукции",
    "services.cat19.item2": "Ввоз/вывоз диких животных",

    "services.cat20.title": "20. Пенсия",
    "services.cat20.item1": "Подача заявления на назначение пенсии",
    "services.cat20.item2": "Адреса отделений пенсионного фонда",

    "services.cat21.title": "21. Культура, туризм и спорт",
    "services.cat21.item1": "Поступление в спортивные школы",
    "services.cat21.item2": "Выдача спортивных паспортов",

    "services.cat22.title": "22. ЖКХ",
    "services.cat22.item1": "Коммунальные платежи",
    "services.cat22.item2": "Подключение к электросетям",

    "services.cat23.title": "23. Налоги",
    "services.cat23.item1": "Данные о заработной плате",
    "services.cat23.item2": "Самозанятые лица",

    "services.cat24.title": "24. В тестовом режиме",
    "services.cat24.item1": "Годовая декларация доходов",

    "contact.title": "Напишите нам",
    "contact.subtitle": "Мы постараемся ответить как можно быстрее.",

    "contact.form.name.label": "ФИО",
    "contact.form.name.placeholder": "Ваше имя",
    "contact.form.phone.label": "Телефон",
    "contact.form.phone.placeholder": "+998 XX XXX XX XX",
    "contact.form.message.label": "Сообщение",
    "contact.form.message.placeholder": "Введите сообщение...",
    "contact.form.submit": "Отправить",

    "contact.info.title": "Контактная информация",
    "contact.info.address.label": "Адрес",
    "contact.info.address.line1": "100 Innovation St",
    "contact.info.address.line2": "Ташкент, 100000",
    "contact.info.email.label": "Email",
    "contact.info.phone.label": "Телефон",
    "contact.info.hours.label": "Часы работы",
    "contact.info.hours.line1": "Пн–Пт: 09:00–18:00",
    "contact.info.hours.line2": "Сб: 10:00–16:00 (UTC)",

    "contact.location.title": "Локация",
    "contact.location.subtitle": "Посетите наш офис или используйте карту, чтобы найти самый быстрый маршрут.",
    "contact.location.address": "E-Portal HQ, 100 Innovation Street, Ташкент, Узбекистан",

    "footer.tagline": "Госуслуги — просто, безопасно и доступно каждому.",
    "footer.services.title": "Услуги",
    "footer.services.item1": "ЭЦП",
    "footer.services.item2": "Электронное заявление",
    "footer.services.item3": "Платежи",
    "footer.services.item4": "Онлайн-инфо",
    "footer.company.title": "Компания",
    "footer.company.item1": "О нас",
    "footer.company.item2": "Контакты",
    "footer.company.item3": "Конфиденциальность",
    "footer.company.item4": "Условия",
    "footer.follow.title": "Мы в соцсетях",
    "footer.copy": "© 2025 E-Portal. Все права защищены.",
    "footer.links.privacy": "Конфиденциальность",
    "footer.links.terms": "Условия",
    "footer.links.sitemap": "Карта сайта",

    "social.instagram": "Instagram",
    "social.telegram": "Telegram",
    "social.facebook": "Facebook",
    "social.youtube": "YouTube",
  },

  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.services": "Services",
    "nav.contact": "Contact",

    "home.pill": "E-portal · Guides for digital services",
    "home.title": "E-portal — a convenient information space for digital public services",
    "home.subtitle":
      "On E-portal you can find step-by-step guides, tips and useful links about e-signatures and my.gov.uz services.",
    "home.btnServices": "View services",
    "home.btnAbout": "Learn more",
    "home.metric1.value": "10+ areas",
    "home.metric1.label": "for e-signature & my.gov.uz",
    "home.metric2.value": "3 languages",
    "home.metric2.label": "UZ · RU · EN",
    "home.metric3.value": "24/7",
    "home.metric3.label": "information access",
    "home.mini1.label": "Start",
    "home.mini1.text": "Learn how to install e-signatures and work with my.gov.uz in a simplified way.",
    "home.mini2.label": "Comfort",
    "home.mini2.text": "Modern interface that works comfortably on desktop and mobile devices.",
    "home.what.title": "What do you do with the e-portal?",
    "home.what.card1.title": "1. Understanding the basic requirements",
    "home.what.card1.text": "Short, easy-to-understand explanations about e-signature types, certificate expiration dates, browser requirements, and additional programs.",
    "home.what.card2.title": "2. Step-by-step guide",
    "home.what.card2.text": "Step-by-step instructions with clear screenshots and text explanations for each service.",
    "home.what.card3.title": "3. If there is a problem, there is a solution.",
    "home.what.card3.text": "Save time with a separate section (FAQ) on common errors and their solutions.",

    "about.title": "About us",
    "about.subtitle":
      "E-portal is an information website that makes e-signatures and my.gov.uz services easier to use.",
    "about.card1.title": "Who is it for?",
    "about.card1.text":
      "For entrepreneurs, individuals and everyone who wants to use online public services independently.",
    "about.card2.title": "Our purpose",
    "about.card2.text":
      "To make e-signatures and online services simpler and clearer and to gather key information in one place.",
    "about.card3.title": "Advantages",
    "about.card3.text":
      "We help you save time and avoid mistakes with instructions, tips and useful links.",

    "services.title": "Services",
    "services.subtitle": "We provide step-by-step guides and useful information in the following areas.",

    "services.cat1.title": "1. Healthcare",
    "services.cat1.item1": "Temporary disability certificate",
    "services.cat1.item2": "Qualification category of medical staff",

    "services.cat2.title": "2. Employment and labor",
    "services.cat2.item1": "Unemployment benefit",
    "services.cat2.item2": "Documents required for employment",

    "services.cat3.title": "3. Education",
    "services.cat3.item1": "Assessing foreign language proficiency",
    "services.cat3.item2": "State scholarships for bachelor students",

    "services.cat4.title": "4. Social protection",
    "services.cat4.item1": "Child allowance and financial assistance",
    "services.cat4.item2": "Sanatorium voucher for elderly and people with disabilities",

    "services.cat5.title": "5. Justice",
    "services.cat5.item1": "Birth certificate",
    "services.cat5.item2": "Marriage registration",

    "services.cat6.title": "6. Ecology",
    "services.cat6.item1": "Export/import of ozone-depleting substances",
    "services.cat6.item2": "Environmental auditor certificate",

    "services.cat7.title": "7. Subsidies",
    "services.cat7.item1": "Subsidy for students’ transport expenses",
    "services.cat7.item2": "Subsidy for mortgage loan",

    "services.cat8.title": "8. Family and children",
    "services.cat8.item1": "Placing a child in kindergarten",
    "services.cat8.item2": "Information about kindergarten fees",

    "services.cat9.title": "9. Real estate",
    "services.cat9.item1": "State registration of real estate",
    "services.cat9.item2": "Permit to start construction",

    "services.cat10.title": "10. Citizenship",
    "services.cat10.item1": "Permanent residence registration",
    "services.cat10.item2": "Submit an application for an ID card",

    "services.cat11.title": "11. Certificates",
    "services.cat11.item1": "Certificate of death registration",
    "services.cat11.item2": "Certificate of no criminal record",

    "services.cat12.title": "12. State assets",
    "services.cat12.item1": "Privatization of land plot",
    "services.cat12.item2": "Privatization of state property",

    "services.cat13.title": "13. Economy and business",
    "services.cat13.item1": "Get credit history",
    "services.cat13.item2": "Ban on signing a credit agreement",

    "services.cat14.title": "14. Licensing",
    "services.cat14.item1": "Obtain confirmation of work activity",
    "services.cat14.item2": "Information about legal entities’ certificates",

    "services.cat15.title": "15. Youth",
    "services.cat15.item1": "Get a certificate from the place of study",
    "services.cat15.item2": "Reimbursement of costs for international exams",

    "services.cat16.title": "16. Customs",
    "services.cat16.item1": "International postal items received by an individual",
    "services.cat16.item2": "Electronic declaration of goods",

    "services.cat17.title": "17. Transport",
    "services.cat17.item1": "Issuing a driver’s license",
    "services.cat17.item2": "Register a new vehicle",

    "services.cat18.title": "18. Information and communication",
    "services.cat18.item1": "Register IMEI number",
    "services.cat18.item2": "Send mail",

    "services.cat19.title": "19. Geology",
    "services.cat19.item1": "Import/export of ozone-depleting products",
    "services.cat19.item2": "Import/export of wild animals",

    "services.cat20.title": "20. Pension",
    "services.cat20.item1": "Apply for pension assignment",
    "services.cat20.item2": "Addresses of pension fund branches",

    "services.cat21.title": "21. Culture, tourism and sport",
    "services.cat21.item1": "Admission to sports schools",
    "services.cat21.item2": "Issuing sports passports",

    "services.cat22.title": "22. Utilities (Housing & Communal Services)",
    "services.cat22.item1": "Utility payments",
    "services.cat22.item2": "Connection to the power grid",

    "services.cat23.title": "23. Taxes",
    "services.cat23.item1": "Salary information",
    "services.cat23.item2": "Self-employed persons",

    "services.cat24.title": "24. Pilot mode",
    "services.cat24.item1": "Annual income declaration",

    "contact.title": "Send us a message",
    "contact.subtitle": "We will respond as quickly as possible.",

    "contact.form.name.label": "Full name",
    "contact.form.name.placeholder": "Your name",
    "contact.form.phone.label": "Phone number",
    "contact.form.phone.placeholder": "+998 XX XXX XX XX",
    "contact.form.message.label": "Message",
    "contact.form.message.placeholder": "Type your message...",
    "contact.form.submit": "Send message",

    "contact.info.title": "Contact information",
    "contact.info.address.label": "Address",
    "contact.info.address.line1": "100 Innovation St",
    "contact.info.address.line2": "Tashkent, 100000",
    "contact.info.email.label": "Email",
    "contact.info.phone.label": "Phone",
    "contact.info.hours.label": "Hours",
    "contact.info.hours.line1": "Mon–Fri: 9AM–6PM",
    "contact.info.hours.line2": "Sat: 10AM–4PM UTC",

    "contact.location.title": "Location",
    "contact.location.subtitle": "Visit our main office or use the map to find the fastest route.",
    "contact.location.address": "E-Portal HQ, 100 Innovation Street, Tashkent, Uzbekistan",

    "footer.tagline": "Government services made simple, secure and accessible for everyone.",
    "footer.services.title": "Services",
    "footer.services.item1": "E-Signature",
    "footer.services.item2": "Online application",
    "footer.services.item3": "Payments",
    "footer.services.item4": "Online info",
    "footer.company.title": "Company",
    "footer.company.item1": "About us",
    "footer.company.item2": "Contact",
    "footer.company.item3": "Privacy",
    "footer.company.item4": "Terms",
    "footer.follow.title": "Follow us",
    "footer.copy": "© 2025 E-Portal. All rights reserved.",
    "footer.links.privacy": "Privacy",
    "footer.links.terms": "Terms",
    "footer.links.sitemap": "Sitemap",

    "social.instagram": "Instagram",
    "social.telegram": "Telegram",
    "social.facebook": "Facebook",
    "social.youtube": "YouTube",
  },
};

// ===== LANGUAGE STATE =====
let currentLang = localStorage.getItem("eportal_lang") || "uz";

// Apply translations to the current page
function applyTranslations(lang) {
  currentLang = lang;
  localStorage.setItem("eportal_lang", lang);

  const dict = translations[lang];
  if (!dict) return;

  // text nodes
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const text = dict[key];
    if (typeof text === "string") {
      el.textContent = text;
    }
  });

  // placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    const text = dict[key];
    if (typeof text === "string") {
      el.setAttribute("placeholder", text);
    }
  });

  // aria-labels
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    const text = dict[key];
    if (typeof text === "string") {
      el.setAttribute("aria-label", text);
    }
  });

  // sync selects
  const selects = [
    document.getElementById("langSelect"),
    document.getElementById("langSelectMobile"),
  ];
  selects.forEach((s) => {
    if (s && s.value !== lang) s.value = lang;
  });
}

// =====================
// INIT
// =====================
document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const mainLangSelect = document.getElementById("langSelect");
  const mobileLangSelect = document.getElementById("langSelectMobile");

  const revealEls = document.querySelectorAll(".reveal");
  const toggleBtn = document.getElementById("themeToggle");
  const body = document.body;

  // Apply translations on load
  applyTranslations(currentLang);

  // Navbar active link
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === path) link.classList.add("active");
  });

  // Nav toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  // Language selects
  if (mainLangSelect) {
    mainLangSelect.addEventListener("change", (e) => applyTranslations(e.target.value));
  }
  if (mobileLangSelect) {
    mobileLangSelect.addEventListener("change", (e) => applyTranslations(e.target.value));
  }

  // Reveal on scroll
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // =====================
  // THEME SWITCHER SYSTEM
  // =====================
  if (toggleBtn) {
    const savedTheme = localStorage.getItem("eportal-theme");
    if (savedTheme === "light") body.classList.add("theme-light");

    toggleBtn.addEventListener("click", () => {
      const isLight = body.classList.toggle("theme-light");
      localStorage.setItem("eportal-theme", isLight ? "light" : "dark");
    });
  }
});
