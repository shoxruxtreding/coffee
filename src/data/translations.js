/**
 * All UI copy in Uzbek (uz) and Russian (ru).
 * Default language: 'uz'.
 */
export const translations = {
  uz: {
    metaTitle: 'Soft Bean — Har bir qultumda sokin lahza',
    nav: {
      menu: 'Menyu',
      about: 'Biz haqimizda',
      gallery: 'Galereya',
      contact: 'Aloqa',
      book: 'Joy bron qilish',
      openMenu: 'Menyuni ochish',
    },
    hero: {
      badge: 'Specialty Coffee & Bakery',
      title: 'Har bir qultumda sokin lahza',
      subtitle: "Qo'lda tayyorlangan qahva va iliq muhit.",
      ctaMenu: "Menyuni ko'rish",
      ctaBook: 'Joy bron qilish',
    },
    about: {
      title: 'Biz haqimizda',
      description:
        "Soft Bean — bu shoshilinch shahar shovqinidan uzoqda, har bir donasi mehr bilan qovurilgan qahva va sokin suhbatlar maskani. Biz faqat sara arabika navlarini tanlab, har bir ichimlikni qo'lda, aniq harorat va iliq e'tibor bilan tayyorlaymiz.",
      stats: [
        {
          target: 3,
          suffix: '',
          unit: ' xil qovurish',
          sub: 'Maxsus tanlangan',
        },
        {
          target: 20,
          suffix: '+',
          unit: ' ichimlik',
          sub: "Qo'lda tayyorlangan",
        },
        {
          target: 2024,
          suffix: '',
          unit: '-yildan beri',
          sub: 'Toshkent markazida',
        },
      ],
    },
    menu: {
      title: 'Menyu',
      subtitle: 'Har kuni yangi qovurilgan donlardan tayyorlanadi',
      selectedBadge: 'ta tanlandi',
      addedSuffix: "buyurtmangizga qo'shildi",
      addLabel: "qo'shish",
      categories: [
        { id: 'coffee', label: 'Qahva' },
        { id: 'tea', label: 'Choy' },
        { id: 'cold', label: 'Sovuq ichimliklar' },
        { id: 'desserts', label: 'Desertlar' },
      ],
      items: {
        coffee: [
          {
            id: 'espresso',
            name: 'Espresso',
            description: "Boy ta'mli, quyuq kremli klassik qahva.",
            price: "24 000 so'm",
            image:
              'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'cappuccino',
            name: 'Cappuccino',
            description: "Mayin sut ko'pigi va espresso uyg'unligi.",
            price: "32 000 so'm",
            image:
              'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'latte',
            name: 'Latte',
            description: "Yumshoq sutli va muloyim ta'mli ichimlik.",
            price: "35 000 so'm",
            image:
              'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'flat-white',
            name: 'Flat White',
            description: 'Ikki hissa espresso va ipakdek sut.',
            price: "34 000 so'm",
            image:
              'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'raf',
            name: 'Raf kofe',
            description: "Qaymoq va tabiiy vanil bilan ko'pirtirilgan.",
            price: "38 000 so'm",
            image:
              'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'mocha',
            name: 'Mocha',
            description: "Belgiya shokoladi va espresso uyg'unligi.",
            price: "36 000 so'm",
            image:
              'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'americano',
            name: 'Americano',
            description: "Yengil va toza ta'mli klassik qora qahva.",
            price: "26 000 so'm",
            image:
              'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'cold-brew',
            name: 'Cold Brew',
            description: '16 soat sovuq damlangan tetiklantiruvchi qahva.',
            price: "34 000 so'm",
            image:
              'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80',
          },
        ],
        tea: [
          {
            id: 'matcha-latte',
            name: 'Matcha Latte',
            description: "Yapon ko'k choyi va mayin bodom suti.",
            price: "36 000 so'm",
            image:
              'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'berry-tea',
            name: 'Rezavorli choy',
            description: 'Yangi malina, chernika va yalpiz damlamasi.',
            price: "30 000 so'm",
            image:
              'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'earl-grey',
            name: 'Earl Grey',
            description: "Bergamot xushbo'yli klassik qora choy.",
            price: "24 000 so'm",
            image:
              'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'sea-buckthorn',
            name: 'Chakanda choyi',
            description: "Asal va zanjabil bilan isituvchi mevali choy.",
            price: "32 000 so'm",
            image:
              'https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?auto=format&fit=crop&w=800&q=80',
          },
        ],
        cold: [
          {
            id: 'iced-latte',
            name: 'Iced Latte',
            description: "Muzdek sut va ikki hissa espresso uyg'unligi.",
            price: "35 000 so'm",
            image:
              'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'espresso-tonic',
            name: 'Espresso Tonik',
            description: 'Tonik, apelsin va yorqin arabika espressosi.',
            price: "36 000 so'm",
            image:
              'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'bumble-coffee',
            name: 'Bumble Coffee',
            description: 'Yangi apelsin sharbati, karamel va espresso.',
            price: "38 000 so'm",
            image:
              'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'iced-matcha',
            name: 'Iced Matcha',
            description: "Sovuq sut va yuqori navli ko'k choy kukuni.",
            price: "38 000 so'm",
            image:
              'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80',
          },
        ],
        desserts: [
          {
            id: 'almond-croissant',
            name: 'Bodomli kruassan',
            description: "Qarsildoq xamir va mayin bodom kremi bilan.",
            price: "28 000 so'm",
            image:
              'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'san-sebastian',
            name: 'San-Sebastyan chizkeyk',
            description: "Issiq shokolad sousi bilan yumshoq pishloqli tort.",
            price: "42 000 so'm",
            image:
              'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'cinnamon-roll',
            name: 'Dolchinli bulochka',
            description: "Qaymoqli glazur va xushbo'y dolchin bilan.",
            price: "26 000 so'm",
            image:
              'https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'tiramisu',
            name: 'Klassik Tiramisu',
            description: "Espresso shimdirilgan savoyardi va maskarpone.",
            price: "38 000 so'm",
            image:
              'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
          },
        ],
      },
    },
    signature: {
      title: 'Bizning imzo ichimliklar',
      subtitle: "Baristalarimiz tomonidan maxsus retsept asosida yaratilgan noyob ta'mlar",
      orderCta: 'Buyurtma berish',
      items: [
        {
          badge: '01 / Mavsumiy tanlov',
          title: 'Tuzli karamelli Soft Latte',
          description:
            "Uyda tayyorlangan tabiiy karamel, dengiz tuzi va Efiopiya arabikasining mayin uyg'unligi. Har bir qultumda iliq shirinlik va yengil sho'r muvozanatni his qilasiz.",
          image:
            'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=1000&q=80',
        },
        {
          badge: '02 / Barista tavsiyasi',
          title: 'Lavandali asal Raf',
          description:
            "Tog' asali va quritilgan lavanda gullari damlamasi bilan boyitilgan qaymoqli raf. Kunning istalgan vaqtida sokinlik va xotirjamlik bag'ishlaydigan nozik ichimlik.",
          image:
            'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80',
        },
        {
          badge: '03 / Tetiklantiruvchi',
          title: 'Sitrusli Espresso Tonik',
          description:
            "Yangi siqilgan apelsin sharbati, tonik va mevali notalarga ega espresso. Issiq kunlar uchun yengil, tetiklantiruvchi va kutilmagan ta'm uyg'unligi.",
          image:
            'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1000&q=80',
        },
      ],
    },
    gallery: {
      title: 'Galereya',
      subtitle: 'Qahvaxonamizdagi iliq lahzalar',
      followCta: "Instagram'da kuzating",
    },
    reviews: {
      title: 'Mehmonlar fikri',
      subtitle: 'Doimiy mehmonlarimiz biz haqimizda',
      items: [
        {
          name: 'Madina Karimova',
          role: 'Doimiy mehmon',
          quote:
            "\"Toshkentdagi eng sokin va shinam qahvaxona. Flat White ta'mi juda muvozanatli, interyeri esa ko'zni quvontiradi.\"",
          avatar:
            'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        },
        {
          name: 'Sardorbek Alimov',
          role: 'Dizayner',
          quote:
            "\"Lavandali asal Raf — mening eng sevimli ichimligim! Ishlash va kitob o'qish uchun juda qulay va osoyishta muhit.\"",
          avatar:
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
        },
        {
          name: 'Dilnoza Rustamova',
          role: 'Qahva ixlosmandi',
          quote:
            '"Baristalar juda samimiy va har bir qahvani mehr bilan tayyorlashadi. Kruassanlari ham har doim yangi va mazali."',
          avatar:
            'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
        },
      ],
    },
    contact: {
      title: "Biz bilan bog'laning",
      subtitle: 'Sizni har kuni iliq qahva bilan kutib qolamiz.',
      addressLabel: 'Manzil',
      hoursLabel: 'Ish vaqti',
      phoneLabel: 'Telefon',
      telegram: 'Telegram',
      instagram: 'Instagram',
      bookTelegram: 'Telegram orqali bron qilish',
      openMap: 'Xaritada ochish',
    },
    footer: {
      copyright: '© 2025 Soft Bean. Barcha huquqlar himoyalangan.',
    },
  },
  ru: {
    metaTitle: 'Soft Bean — Спокойное мгновение в каждом глотке',
    nav: {
      menu: 'Меню',
      about: 'О нас',
      gallery: 'Галерея',
      contact: 'Контакты',
      book: 'Забронировать столик',
      openMenu: 'Открыть меню',
    },
    hero: {
      badge: 'Specialty Coffee & Bakery',
      title: 'Спокойное мгновение в каждом глотке',
      subtitle: 'Кофе ручной работы и тёплая атмосфера.',
      ctaMenu: 'Смотреть меню',
      ctaBook: 'Забронировать столик',
    },
    about: {
      title: 'О нас',
      description:
        'Soft Bean — это уголок спокойных бесед и кофе, обжаренного с любовью вдали от городской суеты. Мы отбираем только лучшие сорта арабики и готовим каждый напиток вручную, с точным соблюдением температуры и заботой.',
      stats: [
        {
          target: 3,
          suffix: '',
          unit: ' вида обжарки',
          sub: 'Особый отбор',
        },
        {
          target: 20,
          suffix: '+',
          unit: ' напитков',
          sub: 'Ручная работа',
        },
        {
          target: 2024,
          suffix: '',
          unit: ' год',
          sub: 'В центре Ташкента',
        },
      ],
    },
    menu: {
      title: 'Меню',
      subtitle: 'Готовится ежедневно из свежеобжаренных зёрен',
      selectedBadge: 'выбрано',
      addedSuffix: 'добавлено в ваш заказ',
      addLabel: 'добавить',
      categories: [
        { id: 'coffee', label: 'Кофе' },
        { id: 'tea', label: 'Чай' },
        { id: 'cold', label: 'Холодные напитки' },
        { id: 'desserts', label: 'Десерты' },
      ],
      items: {
        coffee: [
          {
            id: 'espresso',
            name: 'Эспрессо',
            description: 'Классический кофе с насыщенным вкусом и плотной крема.',
            price: '24 000 сум',
            image:
              'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'cappuccino',
            name: 'Капучино',
            description: 'Гармония нежной молочной пенки и эспрессо.',
            price: '32 000 сум',
            image:
              'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'latte',
            name: 'Латте',
            description: 'Мягкий молочный напиток с деликатным вкусом.',
            price: '35 000 сум',
            image:
              'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'flat-white',
            name: 'Флэт Уайт',
            description: 'Двойной эспрессо и шелковистое молоко.',
            price: '34 000 сум',
            image:
              'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'raf',
            name: 'Раф кофе',
            description: 'Взбитый со сливками и натуральной ванилью.',
            price: '38 000 сум',
            image:
              'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'mocha',
            name: 'Мокка',
            description: 'Сочетание бельгийского шоколада и эспрессо.',
            price: '36 000 сум',
            image:
              'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'americano',
            name: 'Американо',
            description: 'Лёгкий и чистый вкус классического чёрного кофе.',
            price: '26 000 сум',
            image:
              'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'cold-brew',
            name: 'Колд Брю',
            description: 'Освежающий кофе 16-часового холодного заваривания.',
            price: '34 000 сум',
            image:
              'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80',
          },
        ],
        tea: [
          {
            id: 'matcha-latte',
            name: 'Матча Латте',
            description: 'Японский зелёный чай и нежное миндальное молоко.',
            price: '36 000 сум',
            image:
              'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'berry-tea',
            name: 'Ягодный чай',
            description: 'Настой из свежей малины, черники и мяты.',
            price: '30 000 сум',
            image:
              'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'earl-grey',
            name: 'Эрл Грей',
            description: 'Классический чёрный чай с ароматом бергамота.',
            price: '24 000 сум',
            image:
              'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'sea-buckthorn',
            name: 'Облепиховый чай',
            description: 'Согревающий фруктовый чай с мёдом и имбирём.',
            price: '32 000 сум',
            image:
              'https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?auto=format&fit=crop&w=800&q=80',
          },
        ],
        cold: [
          {
            id: 'iced-latte',
            name: 'Айс Латте',
            description: 'Холодное молоко и двойной шот эспрессо со льдом.',
            price: '35 000 сум',
            image:
              'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'espresso-tonic',
            name: 'Эспрессо Тоник',
            description: 'Тоник, апельсин и яркий эспрессо из арабики.',
            price: '36 000 сум',
            image:
              'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'bumble-coffee',
            name: 'Бамбл Кофе',
            description: 'Свежевыжатый апельсиновый сок, карамель и эспрессо.',
            price: '38 000 сум',
            image:
              'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'iced-matcha',
            name: 'Айс Матча',
            description: 'Холодное молоко и отборный порошок зелёного чая.',
            price: '38 000 сум',
            image:
              'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80',
          },
        ],
        desserts: [
          {
            id: 'almond-croissant',
            name: 'Миндальный круассан',
            description: 'Хрустящее слоёное тесто с нежным миндальным кремом.',
            price: '28 000 сум',
            image:
              'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'san-sebastian',
            name: 'Чизкейк Сан-Себастьян',
            description: 'Нежный творожный торт с соусом из тёплого шоколада.',
            price: '42 000 сум',
            image:
              'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'cinnamon-roll',
            name: 'Булочка с корицей',
            description: 'С воздушной сливочной глазурью и ароматной корицей.',
            price: '26 000 сум',
            image:
              'https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=800&q=80',
          },
          {
            id: 'tiramisu',
            name: 'Классический Тирамису',
            description: 'Савоярди с пропиткой эспрессо и нежным маскарпоне.',
            price: '38 000 сум',
            image:
              'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
          },
        ],
      },
    },
    signature: {
      title: 'Наши фирменные напитки',
      subtitle: 'Уникальные вкусы, созданные нашими бариста по авторским рецептам',
      orderCta: 'Заказать',
      items: [
        {
          badge: '01 / Сезонный выбор',
          title: 'Солёный карамельный Soft Latte',
          description:
            'Нежное сочетание домашней карамели, морской соли и эфиопской арабики. В каждом глотке — баланс тёплой сладости и лёгкой солёной ноты.',
          image:
            'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=1000&q=80',
        },
        {
          badge: '02 / Выбор бариста',
          title: 'Лавандово-медовый Раф',
          description:
            'Сливочный раф с горным мёдом и настоем сушёной лаванды. Деликатный напиток, дарящий спокойствие и умиротворение в любое время дня.',
          image:
            'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80',
        },
        {
          badge: '03 / Освежающий',
          title: 'Цитрусовый Эспрессо Тоник',
          description:
            'Свежевыжатый апельсиновый сок, тоник и эспрессо с фруктовыми нотами. Лёгкое, бодрящее и неожиданное сочетание для тёплых дней.',
          image:
            'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1000&q=80',
        },
      ],
    },
    gallery: {
      title: 'Галерея',
      subtitle: 'Тёплые мгновения в нашей кофейне',
      followCta: 'Подписаться в Instagram',
    },
    reviews: {
      title: 'Отзывы гостей',
      subtitle: 'Что говорят наши постоянные гости',
      items: [
        {
          name: 'Мадина Каримова',
          role: 'Постоянный гость',
          quote:
            '«Самая спокойная и уютная кофейня в Ташкенте. Вкус Флэт Уайта идеально сбалансирован, а интерьер радует глаз.»',
          avatar:
            'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        },
        {
          name: 'Сардорбек Алимов',
          role: 'Дизайнер',
          quote:
            '«Лавандово-медовый Раф — мой любимый напиток! Очень удобная и умиротворяющая атмосфера для работы и чтения книг.»',
          avatar:
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
        },
        {
          name: 'Дильноза Рустамова',
          role: 'Кофеман',
          quote:
            '«Бариста очень приветливые и готовят каждый кофе с душой. Круассаны тоже всегда свежие и вкусные.»',
          avatar:
            'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
        },
      ],
    },
    contact: {
      title: 'Свяжитесь с нами',
      subtitle: 'Ждём вас каждый день с чашкой тёплого кофе.',
      addressLabel: 'Адрес',
      hoursLabel: 'Время работы',
      phoneLabel: 'Телефон',
      telegram: 'Telegram',
      instagram: 'Instagram',
      bookTelegram: 'Забронировать через Telegram',
      openMap: 'Открыть на карте',
    },
    footer: {
      copyright: '© 2025 Soft Bean. Все права защищены.',
    },
  },
};
