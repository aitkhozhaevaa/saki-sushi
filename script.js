// ===== TRANSLATIONS =====
const t = {
  ru: {
    nav: {
      home: 'Главная', menu: 'Меню', sets: 'Сеты',
      facilities: 'Залы', contacts: 'Контакты'
    },
    hero: {
      badge: '🚗 Доставка по всему Алматы',
      h1a: 'САКИ', h1b: 'СУШИ',
      city: 'АЛМАТЫ',
      desc: 'Суши · Пицца · Рыбные блюда · Лагман · Национальная кухня',
      p1i: '🕙', p1: 'Ежедневно', p1v: '10:00 — 00:00',
      p2i: '🚗', p2: 'Доставка по городу', p2v: 'бесплатно от...',
      p3i: '🍱', p3: 'Сеты', p3v: 'от 5 000 тг',
      p4i: '🎉', p4: 'Банкет до', p4v: '150 человек',
      btn1: 'Смотреть меню', btn2: 'Заказать в WhatsApp',
      scroll: 'прокрутите вниз'
    },
    feat: {
      f1t: 'Ежедневно', f1d: '10:00 — 00:00 без выходных',
      f2t: 'Доставка по городу', f2d: 'Быстро и горячо по всему Алматы',
      f3t: 'Банкет зал', f3d: '2 этаж · до 150 гостей',
      f4t: 'Кабинки Каraoke', f4d: '10–20 чел · приватный отдых',
      f5t: 'Сеты выгодно', f5d: 'Суши + Пицца от 5 000 тг'
    },
    menuSec: {
      tag: 'Наше меню', title: 'ПОЛНОЕ', titleS: 'МЕНЮ',
      sub: 'Казахская, восточная, европейская кухня и японские суши',
      galleryHint: 'Страницы меню — нажмите для увеличения',
      note: '* Цена указана за порцию · Обслуживание 10%'
    },
    menuTabs: [
      'Закуски','Первые блюда','Салаты','Рыбные блюда',
      'Нац. кухня','Европейская','Восточная','Лагман',
      'Паста','Пицца','Шашлыки','На компанию','Напитки'
    ],
    setsSec: {
      tag: 'Специальные предложения', title: 'НАШИ', titleS: 'СЕТЫ',
      sub: 'Суши + Пицца + Закуски — всё в одном наборе по выгодной цене'
    },
    setsToggle: { show: '▼ Состав набора', hide: '▲ Скрыть' },
    orderBtn: 'Заказать',
    facSec: {
      tag: 'Для ваших мероприятий', title: 'НАШИ', titleS: 'ЗАЛЫ',
      sub: 'Организуем праздник любого масштаба'
    },
    banquet: {
      title: 'Банкетный зал',
      cap: '👥 до 150 человек · 2 этаж',
      desc: 'Просторный банкетный зал на 2 этаже ресторана идеально подходит для свадеб, корпоративов, юбилеев и любых торжеств. Вместительность до 150 гостей, уютная атмосфера, полный сервис.',
      f1:'Вместимость до 150 гостей',f2:'2 этаж ресторана',
      f3:'Декорирование зала',f4:'Специальное банкетное меню',
      f5:'Полный ресторанный сервис',f6:'Аренда доступна',
      cta:'Забронировать зал'
    },
    karaoke: {
      title: 'Кабинки с Каraoke',
      cap: '🎤 10–20 человек · приватно',
      desc: 'Уютные приватные кабинки для отдыха с друзьями или коллегами. Пойте любимые песни в комфортной обстановке. Отличный выбор для компаний от 10 до 20 человек.',
      f1:'Приватные кабинки',f2:'Профессиональная аудиосистема',
      f3:'Большой выбор песен (KZ/RU/EN)',f4:'Компании 10–20 человек',
      f5:'Удобное время резерва',f6:'Вкусное меню рядом',
      cta:'Забронировать кабинку'
    },
    locSec: {
      tag: 'Как нас найти', title: 'АДРЕС И', titleS: 'КОНТАКТЫ',
      sub: 'Ждём вас каждый день'
    },
    locAddr: { h: 'Адрес', v: 'мкр. Туркестан, 76в, Алматы' },
    locHours: { h: 'Режим работы', v: 'Ежедневно: 10:00 — 00:00' },
    locPhone: { h: 'WhatsApp / Телефон', v: '+7 707 758 53 58' },
    loc2gis: 'Открыть в 2GIS',
    locWa: 'Написать в WhatsApp',
    instaSec: {
      tag: 'Мы в Instagram', title: 'СЛЕДИТЕ ЗА', titleS: 'НАМИ',
      sub: 'Новинки меню, акции, фото и видео из ресторана',
      btn: 'Подписаться @sakisushi_almaty'
    },
    footerDesc: 'Ресторан суши, пиццы и восточной кухни в сердце Алматы',
    footerLinks: { title: 'Навигация' },
    footerContact: { title: 'Контакты' },
    footerCopy: '© 2024 Саки Суши Алматы. Все права защищены.',
    waTooltip: 'Написать нам'
  },
  kz: {
    nav: {
      home: 'Басты бет', menu: 'Мәзір', sets: 'Сеттер',
      facilities: 'Залдар', contacts: 'Байланыс'
    },
    hero: {
      badge: '🚗 Алматы бойынша жеткізу',
      h1a: 'САКИ', h1b: 'СУШИ',
      city: 'АЛМАТЫ',
      desc: 'Суши · Пицца · Балық тағамдары · Лағман · Ұлттық асхана',
      p1i: '🕙', p1: 'Күнделікті', p1v: '10:00 — 00:00',
      p2i: '🚗', p2: 'Жеткізу', p2v: 'қала бойынша',
      p3i: '🍱', p3: 'Сеттер', p3v: '5 000 тг-дан',
      p4i: '🎉', p4: 'Банкет', p4v: '150 адамға дейін',
      btn1: 'Мәзірді қарау', btn2: 'WhatsApp-та жазу',
      scroll: 'төмен қарай жылжытыңыз'
    },
    feat: {
      f1t: 'Күнделікті', f1d: '10:00 — 00:00 демалыссыз',
      f2t: 'Жеткізу қызметі', f2d: 'Алматы бойынша жылдам жеткізу',
      f3t: 'Банкет залы', f3d: '2 қабат · 150 қонаққа дейін',
      f4t: 'Karaoke кабинкалары', f4d: '10–20 адам · жеке демалыс',
      f5t: 'Тиімді сеттер', f5d: 'Суши + Пицца 5 000 тг-дан'
    },
    menuSec: {
      tag: 'Біздің мәзір', title: 'ТОЛЫҚ', titleS: 'МӘЗІР',
      sub: 'Қазақ, шығыс, еуропа асханасы және жапон сушилері',
      galleryHint: 'Мәзір беттері — үлкейту үшін басыңыз',
      note: '* Баға бір порцияға · Қызмет көрсету 10%'
    },
    menuTabs: [
      'Жеңіл тағамдар','Ыстық тағамдар','Салаттар','Балық тағамдары',
      'Ұлттық','Еуропа','Шығыс','Лағман',
      'Паста','Пицца','Кәуаптар','Ортаға','Сусындар'
    ],
    setsSec: {
      tag: 'Арнайы ұсыныстар', title: 'БІЗДІҢ', titleS: 'СЕТТЕР',
      sub: 'Суши + Пицца + Тағамдар — бәрі бір жиынтықта тиімді бағамен'
    },
    setsToggle: { show: '▼ Жиынтық құрамы', hide: '▲ Жасыру' },
    orderBtn: 'Тапсырыс беру',
    facSec: {
      tag: 'Мерекелер үшін', title: 'БІЗДІҢ', titleS: 'ЗАЛДАР',
      sub: 'Кез-келген масштабтағы мерекені ұйымдастырамыз'
    },
    banquet: {
      title: 'Банкет залы',
      cap: '👥 150 адамға дейін · 2 қабат',
      desc: 'Ресторанның 2-ші қабатындағы кең банкет залы үйлену тойлары, корпоративтік іс-шаралар, мерейтойлар мен кез-келген тойларға өте қолайлы. 150 қонаққа дейін сыяды, жайлы атмосфера, толық сервис.',
      f1:'150 қонаққа дейін',f2:'Ресторанның 2-ші қабаты',
      f3:'Залды безендіру',f4:'Арнайы банкет мәзірі',
      f5:'Толық ресторан сервисі',f6:'Жалға алу мүмкін',
      cta:'Залды брондау'
    },
    karaoke: {
      title: 'Karaoke кабинкалары',
      cap: '🎤 10–20 адам · жеке',
      desc: 'Достармен немесе әріптестермен демалуға арналған жайлы жеке кабинкалар. Сүйікті әндерді жайлы ортада айтыңыз. 10-дан 20 адамға дейінгі компаниялар үшін тамаша таңдау.',
      f1:'Жеке кабинкалар',f2:'Кәсіби аудиожүйе',
      f3:'Әндер кең таңдауы (KZ/RU/EN)',f4:'10–20 адамдық компания',
      f5:'Ыңғайлы бронь уақыты',f6:'Дәмді мәзір қасында',
      cta:'Кабинканы брондау'
    },
    locSec: {
      tag: 'Бізді қайдан табуға болады', title: 'МЕКЕНЖАЙ ЖӘНЕ', titleS: 'БАЙЛАНЫС',
      sub: 'Сізді күнделікті күтеміз'
    },
    locAddr: { h: 'Мекенжай', v: 'Туркестан мкр, 76в, Алматы' },
    locHours: { h: 'Жұмыс уақыты', v: 'Күнделікті: 10:00 — 00:00' },
    locPhone: { h: 'WhatsApp / Телефон', v: '+7 707 758 53 58' },
    loc2gis: '2GIS-те ашу',
    locWa: 'WhatsApp-та жазу',
    instaSec: {
      tag: 'Біз Instagram-да', title: 'БІЗДІ', titleS: 'БАҚЫЛАҢЫЗ',
      sub: 'Жаңа тағамдар, акциялар, ресторан фото мен видеолары',
      btn: '@sakisushi_almaty-ға жазылу'
    },
    footerDesc: 'Алматының жүрегіндегі суши, пицца және шығыс асхана мейрамханасы',
    footerLinks: { title: 'Навигация' },
    footerContact: { title: 'Байланыс' },
    footerCopy: '© 2024 Саки Суши Алматы. Барлық құқықтар қорғалған.',
    waTooltip: 'Бізге жазу'
  }
};

// ===== MENU DATA =====
const menuData = {
  ru: [
    {
      id: 'zakuski', name: 'Закуски',
      items: [
        { name: 'Кавказская нарезка', sub: 'Кавказдық көкөністер жиынтығы', price: '1 800 тг' },
        { name: 'Мясное ассорти', sub: 'Салқын ет кесектері', price: '5 000 тг' },
        { name: 'Рыбное ассорти', sub: 'Салқын балық табағы', price: '6 000 тг' },
        { name: 'Куриные наггетсы', sub: 'Тауық наггетсі', price: '1 000 тг' },
        { name: 'Русская закуска', sub: '', price: '1 650 тг' },
        { name: 'Куриное ассорти', sub: '', price: '4 000 тг' },
      ]
    },
    {
      id: 'pervye', name: 'Первые блюда',
      items: [
        { name: 'Рамен говяжий', sub: 'Рамен кеспесі (сиыр етімен)', price: '1 700 тг' },
        { name: 'Рамен куриный', sub: 'Рамен (тауық етімен)', price: '1 700 тг' },
        { name: 'Сан тан Ру', sub: 'Сиыр еті қосылған крахмалды кеспе', price: '1 280 тг' },
        { name: 'Мампар', sub: 'Орта Азия сорпасы', price: '1 450 тг' },
        { name: 'Сорпа из баранины', sub: 'Қой сорпасы', price: '1 850 тг' },
        { name: 'Чечевичный суп', sub: 'Кремді жасымық сорпа', price: '1 300 тг' },
        { name: 'Солянка', sub: '', price: '1 300 тг' },
        { name: 'Нарын', sub: '', price: '1 750 тг' },
        { name: 'Кеспе көже', sub: '', price: '1 590 тг' },
        { name: 'Пельмени', sub: 'Түшпара', price: '1 690 тг' },
      ]
    },
    {
      id: 'salaty', name: 'Салаты',
      items: [
        { name: 'Цезарь с креветкой', sub: 'Айсберг, яйцо перепелиные, креветки, черри, пармезан', price: '2 490 тг' },
        { name: 'Цезарь с курицей', sub: 'Айсберг, яйцо перепелиные, куриное филе, черри, пармезан', price: '2 290 тг' },
        { name: 'Греческий', sub: 'Листья салата, огурцы, помидоры, перец светофор, маслины, лимон, сыр фета, р/масло', price: '1 790 тг' },
        { name: 'Пекинский', sub: 'Огурцы, помидоры, полугорький перец, говяжья вырезка, лук, кунжут, морковь, уксус, специи', price: '1 890 тг' },
        { name: 'Гнездо глухаря', sub: 'Ағаш торғай ұясы · куриное филе, яйцо, огурцы, картофель пай, майонез', price: '1 790 тг' },
        { name: 'Сельдь под шубой', sub: 'Майшабақ салаты', price: '1 490 тг' },
        { name: 'Оливье с говядиной', sub: '', price: '1 590 тг' },
        { name: 'Хрустящие баклажаны', sub: 'В кисло-сладком соусе', price: '1 890 тг' },
        { name: 'Ачучук', sub: '', price: '1 190 тг' },
        { name: 'Свежий салат', sub: 'Майонез или масло', price: '1 190 тг' },
        { name: 'Тёплый с телятиной', sub: 'Рукола, лист салата, лола росса, шпинат, мясо, апельсин, грецкий орех, гранат, черри, моцарелла, бальзамический соус, дрессинг соус', price: '2 290 тг' },
        { name: 'Микс с курицей', sub: 'Рукола, лист салата, шпинат, куриное филе, черри, моцарелла, дрессинг соус, гранат, кедровый орех, лола росса', price: '2 190 тг' },
        { name: 'Салат «Достар»', sub: 'Мясо говядины, соленые огурцы, қазы, лук, лист салата, лимон, дрессинг соус', price: '1 890 тг' },
        { name: 'Охотничий', sub: 'Колбаса, яйцо, черри, картошка, лист салата, сухари, майонез', price: '1 890 тг' },
        { name: 'Грибы по-Кавказски', sub: 'Шампиньон, брынза, помидор, чеснок, кинза, соя', price: '1 790 тг' },
      ]
    },
    {
      id: 'ryba', name: 'Рыбные блюда',
      items: [
        { name: 'Сазан жареный', sub: 'Қуырылған сазан', price: '4 990 тг' },
        { name: 'Стейк из сёмги', sub: 'Ақсерке стейгі', price: '3 690 тг' },
        { name: 'Речная форель', sub: 'Өзен форель', price: '2 690 тг' },
        { name: 'Судак с овощами', sub: 'Фольгада пісірілген көксерке балығы', price: '1 890 тг' },
      ]
    },
    {
      id: 'nac', name: 'Нац. кухня',
      items: [
        { name: 'Сірне', sub: '', price: '2 790 тг' },
        { name: 'Қуырдақ', sub: '', price: '2 590 тг' },
        { name: 'Хошан', sub: '', price: '1 890 тг' },
        { name: 'Палау', sub: '', price: '1 590 тг' },
        { name: 'Манты', sub: '', price: '1 750 тг' },
        { name: 'Манты с тыквой', sub: 'Асқабақпен манты', price: '1 750 тг' },
      ]
    },
    {
      id: 'euro', name: 'Европейская',
      items: [
        { name: 'Бефстрогонов', sub: 'Кілегейге бұқтырылған сиыр еті', price: '1 690 тг' },
        { name: 'Фрикасе', sub: 'Кілегейге бұқтырылған тауық еті', price: '1 490 тг' },
        { name: 'Бризоль', sub: '', price: '1 190 тг' },
      ]
    },
    {
      id: 'vostok', name: 'Восточная',
      items: [
        { name: 'Казан кебаб', sub: '', price: '2 750 тг' },
        { name: 'Фри с мясом', sub: '', price: '2 200 тг' },
        { name: 'Мясо по-тайски', sub: 'Тай еті', price: '1 890 тг' },
      ]
    },
    {
      id: 'lagman', name: 'Лагман',
      items: [
        { name: 'Дин дин цомян', sub: '', price: '1 900 тг' },
        { name: 'Лазру лагман', sub: '', price: '1 850 тг' },
        { name: 'Могру лагман', sub: '', price: '1 850 тг' },
        { name: 'Гуйру лагман', sub: '', price: '1 850 тг' },
        { name: 'Тудысыр лагман', sub: '', price: '1 750 тг' },
        { name: 'Хау-хау лагман', sub: '', price: '1 900 тг' },
        { name: 'Гуйру лагман', sub: '', price: '1 700 тг' },
        { name: 'Суйру лагман', sub: '', price: '1 700 тг' },
        { name: 'Могуру ганфан', sub: '', price: '1 750 тг' },
        { name: 'Үй лағманы', sub: 'Домашний лагман', price: '1 550 тг' },
        { name: 'Гуйру ганфан', sub: '', price: '1 650 тг' },
        { name: 'Суйру ганфан', sub: '', price: '1 650 тг' },
      ]
    },
    {
      id: 'pasta', name: 'Паста',
      items: [
        { name: 'Фетучини Альфредо', sub: '', price: '1 790 тг' },
        { name: 'Фетучини с курицей', sub: 'Тауық етімен фетучини', price: '1 790 тг' },
        { name: 'Спагетти Болонезе', sub: '', price: '1 790 тг' },
        { name: 'Спагетти с курицей и грибами', sub: 'Тауық пен саңырауқұлақ қосылған спагетти', price: '1 790 тг' },
      ]
    },
    {
      id: 'pizza', name: 'Пицца',
      items: [
        { name: 'Пицца с фаршем', sub: '', price: '2 190 тг' },
        { name: '4 сезона', sub: '4 мезгіл', price: '2 190 тг' },
        { name: 'Пицца курица с грибами', sub: '', price: '2 100 тг' },
        { name: 'Пицца курица-гриль', sub: '', price: '2 100 тг' },
        { name: 'Пепперони', sub: '', price: '1 990 тг' },
        { name: 'Маргарита', sub: '', price: '1 890 тг' },
        { name: 'Цезарь', sub: '', price: '2 190 тг' },
      ]
    },
    {
      id: 'shashlyk', name: 'Шашлыки',
      items: [
        { name: 'Утка', sub: 'Үйрек еті', price: '1 190 тг' },
        { name: 'Баранина', sub: 'Қой етінен', price: '1 290 тг' },
        { name: 'Люля кебаб', sub: '', price: '1 090 тг' },
        { name: 'Крылышки', sub: 'Тауық қанаттары', price: '980 тг' },
        { name: 'Окорочка', sub: 'Тауық еті', price: '980 тг' },
      ]
    },
    {
      id: 'kompaniya', name: 'На компанию',
      items: [
        { name: 'Бесбармақ', sub: '', price: '14 000 тг' },
        { name: 'Қуырдақ', sub: '', price: '13 000 тг' },
        { name: 'Мясо по-тайски', sub: 'Тай еті', price: '9 900 тг' },
        { name: 'Плов', sub: 'Палау', price: '8 000 тг' },
        { name: 'Манты', sub: '', price: '9 500 тг' },
        { name: 'Дапанджи', sub: '', price: '7 700 тг' },
      ]
    },
    {
      id: 'napitki', name: 'Напитки',
      items: [
        { name: 'Сок натуральный', sub: 'Табиғи шырын · 1 л', price: '890 тг' },
        { name: 'Pepsi', sub: '1 л', price: '800 тг' },
        { name: 'Минеральная вода', sub: 'Минералды су · 1 л', price: '450 тг' },
        { name: 'Манго-Маракуйя', sub: 'Фирменный лимонад', price: '1 550 тг' },
        { name: 'Ягодный микс', sub: 'Жидек қоспасы · фирменный лимонад', price: '1 550 тг' },
        { name: 'Мохито', sub: 'Фирменный лимонад', price: '1 550 тг' },
        { name: 'Персик-Клубника', sub: 'Өрік-Құлпынай · фирменный лимонад', price: '1 550 тг' },
        { name: 'Клубника-Маракуйя', sub: 'Құлпынай-Маракуйя · фирменный лимонад', price: '1 550 тг' },
        { name: 'Яблоко-Киви', sub: 'Алма-Киви · фирменный лимонад', price: '1 550 тг' },
        { name: 'Тархун', sub: 'Фирменный лимонад', price: '1 550 тг' },
      ]
    },
  ],
  kz: []
};
// KZ menu same items (just names mirrored):
menuData.kz = menuData.ru.map((cat, i) => ({
  ...cat,
  name: t.kz.menuTabs[i],
  items: cat.items.map(item => ({
    name: item.sub || item.name,
    sub: item.sub ? item.name : '',
    price: item.price
  }))
}));

// ===== SETS DATA =====
const setsData = [
  {
    id:'student', img:'images/sets/student.jpg', promo:false,
    name_ru:'СТУДЕНТ', name_kz:'СТУДЕНТ',
    price:'6 450 тг',
    summary_ru:'🔥 32 суши + пицца + фри + наггетсы + сырные палочки + кола',
    summary_kz:'🔥 32 суши + пицца + фри + наггетс + ірімшік таяқшалары + кола',
    items_ru:['Филадельфия — 10 шт','Цезарь (жареный) — 10 шт','Сырные палочки — 5 шт','Наггетсы — 4 шт','Картофель фри — 1 порция','Пицца «Маргарита»','Кола — 1 л'],
    items_kz:['Филадельфия — 10 дана','Цезарь (қуырылған) — 10 дана','Ірімшік таяқшалары — 5 дана','Наггетс — 4 дана','Картоп фри — 1 порция','«Маргарита» пиццасы','Кола — 1 л'],
  },
  {
    id:'saki', img:'images/sets/saki.jpg', promo:false,
    name_ru:'САКИ', name_kz:'САКИ',
    price:'5 490 тг',
    summary_ru:'🔥 50 роллов + пицца «Маргарита» + картофель фри',
    summary_kz:'🔥 50 ролл + «Маргарита» пиццасы + картоп фри',
    items_ru:['Бонито ролл — 10 шт','Цезарь (жареный) — 10 шт','Калифорния — 10 шт','Цезарь (запечённый) — 10 шт','Каппа (запечённый) — 10 шт','Пицца «Маргарита» 30 см','Картофель фри — 1 порция'],
    items_kz:['Бонито ролл — 10 дана','Цезарь (қуырылған) — 10 дана','Калифорния — 10 дана','Цезарь (пісірілген) — 10 дана','Каппа (пісірілген) — 10 дана','«Маргарита» пиццасы 30 см','Картоп фри — 1 порция'],
  },
  {
    id:'maki', img:'images/sets/maki.jpg', promo:true,
    name_ru:'МАКИ 🔥АКЦИЯ', name_kz:'МАКИ 🔥АКЦИЯ',
    price:'5 000 тг',
    summary_ru:'🎉 60 суши + пицца «Маргарита» + картофель фри — АКЦИЯ!',
    summary_kz:'🎉 60 суши + «Маргарита» пиццасы + картоп фри — АКЦИЯ!',
    items_ru:['Америка (лосось) — 10 шт','Краб темпура — 10 шт','Цезарь (жареный) — 10 шт','Каппа маки — 10 шт','Цезарь (запечённый) — 10 шт','Каппа маки (запечённый) — 10 шт','Пицца «Маргарита» 30 см','Картофель фри — 1 порция'],
    items_kz:['Америка (лосось) — 10 дана','Краб темпура — 10 дана','Цезарь (қуырылған) — 10 дана','Каппа маки — 10 дана','Цезарь (пісірілген) — 10 дана','Каппа маки (пісірілген) — 10 дана','«Маргарита» пиццасы 30 см','Картоп фри — 1 порция'],
  },
  {
    id:'luxe', img:'images/sets/luxe.jpg', promo:false,
    name_ru:'ЛЮКС', name_kz:'ЛЮКС',
    price:'6 950 тг',
    summary_ru:'🔥 20 суши + пицца «4 сезона» + крылышки + фри + наггетсы',
    summary_kz:'🔥 20 суши + «4 сезона» пиццасы + қанаттар + фри + наггетс',
    items_ru:['Филадельфия с огурцом — 10 шт','Цезарь (жареный) — 10 шт','Крылышки — 8 шт','Наггетсы — 4 шт','Картофель фри — 1 порция','Сырные палочки — 5 шт','Пицца «Четыре сезона»'],
    items_kz:['Қияр қосылған Филадельфия — 10 дана','Цезарь (қуырылған) — 10 дана','Тауық қанаттары — 8 дана','Наггетс — 4 дана','Картоп фри — 1 порция','Ірімшік таяқшалары — 5 дана','«Төрт мезгіл» пиццасы'],
  },
  {
    id:'sparta', img:'images/sets/sparta.jpg', promo:false,
    name_ru:'СПАРТА', name_kz:'СПАРТА',
    price:'6 450 тг',
    summary_ru:'🔥 40 суши + 2 пиццы + картофельные шарики',
    summary_kz:'🔥 40 суши + 2 пицца + картоп шарлары',
    items_ru:['Филадельфия — 10 шт','Америка темпура — 10 шт','Цезарь (запечённый) — 10 шт','Каппа маки — 10 шт','Пицца «Пепперони»','Пицца «Маргарита»','Картофельные шарики — 10 шт'],
    items_kz:['Филадельфия — 10 дана','Америка темпура — 10 дана','Цезарь (пісірілген) — 10 дана','Каппа маки — 10 дана','«Пепперони» пиццасы','«Маргарита» пиццасы','Картоп шарлары — 10 дана'],
  },
  {
    id:'rio', img:'images/sets/rio.jpg', promo:false,
    name_ru:'РИО', name_kz:'РИО',
    price:'8 950 тг',
    summary_ru:'🔥 70 суши + пицца «Пепперони» + картофель фри',
    summary_kz:'🔥 70 суши + «Пепперони» пиццасы + картоп фри',
    items_ru:['Филадельфия — 10 шт','Америка (жареный) — 10 шт','Краб темпура с кремом — 10 шт','Цезарь (жареный) — 20 шт','Калифорния — 10 шт','Каппа маки — 10 шт','Пицца «Пепперони» 30 см','Картофель фри — 1 порция'],
    items_kz:['Филадельфия — 10 дана','Америка (қуырылған) — 10 дана','Кремді краб темпура — 10 дана','Цезарь (қуырылған) — 20 дана','Калифорния — 10 дана','Каппа маки — 10 дана','«Пепперони» пиццасы 30 см','Картоп фри — 1 порция'],
  },
  {
    id:'klassik', img:'images/sets/klassik.jpg', promo:false,
    name_ru:'КЛАССИК', name_kz:'КЛАССИК',
    price:'9 550 тг',
    summary_ru:'🔥 60 суши + 2 пиццы + картофель фри в подарок',
    summary_kz:'🔥 60 суши + 2 пицца + картоп фри сыйлық',
    items_ru:['Филадельфия — 10 шт','Сырный ролл — 10 шт','Цезарь (жареный) — 10 шт','Калифорния с крабом — 10 шт','Каппа маки — 10 шт','Сяки маки — 10 шт','Пицца «Пепперони»','Пицца «Маргарита»','Картофель фри — 1 порция'],
    items_kz:['Филадельфия — 10 дана','Ірімшік ролл — 10 дана','Цезарь (қуырылған) — 10 дана','Крабты Калифорния — 10 дана','Каппа маки — 10 дана','Сяки маки — 10 дана','«Пепперони» пиццасы','«Маргарита» пиццасы','Картоп фри — 1 порция'],
  },
  {
    id:'mirana', img:'images/sets/mirana.jpg', promo:false,
    name_ru:'МИРАНА', name_kz:'МИРАНА',
    price:'10 950 тг',
    summary_ru:'🔥 50 суши + 3 пиццы + 16 крылышек + кола 1л',
    summary_kz:'🔥 50 суши + 3 пицца + 16 қанат + кола 1л',
    items_ru:['Филадельфия — 10 шт','Америка (жареный) — 10 шт','Цезарь (запечённый) — 10 шт','Калифорния (красная) — 10 шт','Каппа маки — 10 шт','Пицца «Маргарита»','Пицца «Пепперони»','Пицца «Сырная»','Крылышки — 16 шт 🎁','Кола — 1 л'],
    items_kz:['Филадельфия — 10 дана','Америка (қуырылған) — 10 дана','Цезарь (пісірілген) — 10 дана','Калифорния (қызыл) — 10 дана','Каппа маки — 10 дана','«Маргарита» пиццасы','«Пепперони» пиццасы','«Ірімшікті» пицца','Тауық қанаттары — 16 дана 🎁','Кола — 1 л'],
  },
  {
    id:'okean', img:'images/sets/okean.jpg', promo:false,
    name_ru:'ОКЕАН', name_kz:'МҰХИТ',
    price:'14 490 тг',
    summary_ru:'🌊 100 суши + 3 пиццы — для большой компании!',
    summary_kz:'🌊 100 суши + 3 пицца — үлкен компания үшін!',
    items_ru:['Филадельфия — 10 шт','Филадельфия гриль — 10 шт','Цезарь (жареный) — 20 шт','Америка темпура — 10 шт','Краб темпура — 10 шт','Краб темпура с кремом — 10 шт','Каппа маки — 10 шт','Кунжут ролл — 10 шт','Каппа (запечённый) — 10 шт','Пицца «Пепперони»','Пицца «Маргарита»','Пицца «Четыре сезона»'],
    items_kz:['Филадельфия — 10 дана','Филадельфия гриль — 10 дана','Цезарь (қуырылған) — 20 дана','Америка темпура — 10 дана','Краб темпура — 10 дана','Кремді краб темпура — 10 дана','Каппа маки — 10 дана','Кунжут ролл — 10 дана','Каппа (пісірілген) — 10 дана','«Пепперони» пиццасы','«Маргарита» пиццасы','«Төрт мезгіл» пиццасы'],
  },
  {
    id:'morskoy', img:'images/sets/morskoy.jpg', promo:false,
    name_ru:'МОРСКОЙ', name_kz:'ТЕҢІЗ',
    price:'12 990 тг',
    summary_ru:'🐟 Сазан + Судак + Луковые кольца + Кола 1л',
    summary_kz:'🐟 Сазан + Судак + Пияз сақиналары + Кола 1л',
    items_ru:['Сазан — 1 кг','Судак — 1 кг','Картофельные дольки — 200 г','Луковые кольца — 10 шт','Салат «Ачичук»','Лимон — 1 шт','Кола — 1 л'],
    items_kz:['Сазан — 1 кг','Судак — 1 кг','Картоп үлестері — 200 г','Пияз сақиналары — 10 дана','«Ачичук» салаты','Лимон — 1 дана','Кола — 1 л'],
  },
  {
    id:'vip', img:'images/sets/vip.jpg', promo:false,
    name_ru:'VIP АССОРТИ', name_kz:'VIP АССОРТИ',
    price:'10 250 тг',
    summary_ru:'🍕 6 пицц на выбор — отличный выбор для компании!',
    summary_kz:'🍕 6 пицца — компания үшін тамаша таңдау!',
    items_ru:['Пицца «Пепперони»','Пицца «Маргарита»','Пицца «Четыре сезона»','Пицца «Три сезона»','Пицца «Сырная»','Пицца с сёмгой'],
    items_kz:['«Пепперони» пиццасы','«Маргарита» пиццасы','«Төрт мезгіл» пиццасы','«Үш мезгіл» пиццасы','«Ірімшікті» пицца','Лосось қосылған пицца'],
  },
];

// ===== CURRENT LANGUAGE =====
let currentLang = 'kz';

// ===== CATEGORY ICONS =====
const catIcons = {
  zakuski:'🥗', pervye:'🍲', salaty:'🥙', ryba:'🐟',
  nac:'🏺', euro:'🍽️', vostok:'🫕', lagman:'🍜',
  pasta:'🍝', pizza:'🍕', shashlyk:'🍖', kompaniya:'👨‍👩‍👧‍👦', napitki:'🥤'
};

// Global registry: itemId → {name, price}
const menuItemRegistry = {};

// ===== RENDER MENU (ACCORDION) =====
function renderMenu(lang) {
  const data = menuData[lang];
  const otherData = menuData[lang === 'ru' ? 'kz' : 'ru'];
  const container = document.getElementById('menu-accordion');
  if (!container) return;
  container.innerHTML = '';

  data.forEach((cat, i) => {
    const otherCat = otherData[i];
    const isOpen = i === 0;

    const section = document.createElement('div');
    section.className = 'menu-cat' + (isOpen ? ' open' : '');

    // Build items HTML safely using DOM, store in registry
    const itemsHtml = cat.items.map((item, idx) => {
      const itemId = lang + '_' + cat.id + '_' + idx;
      menuItemRegistry[itemId] = { name: item.name, price: item.price };
      const tooltip = lang === 'kz' ? 'Себетке қосу' : 'В корзину';
      return `<div class="m-item">
        <div class="m-item-text">
          <div class="m-item-name">${item.name}</div>
          ${item.sub ? `<div class="m-item-sub">${item.sub}</div>` : ''}
          <div class="m-item-actions">
            <button class="add-cart-btn" data-item-id="${itemId}" title="${tooltip}">+</button>
          </div>
        </div>
        <div class="m-item-price">${item.price}</div>
      </div>`;
    }).join('');

    section.innerHTML = `
      <div class="menu-cat-head" onclick="toggleCat(this.parentElement)">
        <div class="menu-cat-icon">${catIcons[cat.id] || '🍴'}</div>
        <div class="menu-cat-info">
          <div class="menu-cat-name">${cat.name}</div>
          <div class="menu-cat-name-sub">${otherCat.name}</div>
        </div>
        <div class="menu-cat-count">${cat.items.length} ${lang === 'kz' ? 'тағам' : 'блюд'}</div>
        <div class="menu-cat-arrow">▼</div>
      </div>
      <div class="menu-cat-body">${itemsHtml}</div>
    `;
    container.appendChild(section);
  });
}

function toggleCat(el) {
  el.classList.toggle('open');
}

// ===== RENDER SETS (sorted cheapest → expensive) =====
function renderSets(lang) {
  const grid = document.getElementById('sets-grid');
  if (!grid) return;
  grid.innerHTML = '';

  // Sort by numeric price (parse "6 450 тг" → 6450)
  const sorted = [...setsData].sort((a, b) => {
    const pa = parseInt(a.price.replace(/\D/g,''));
    const pb = parseInt(b.price.replace(/\D/g,''));
    return pa - pb;
  });

  sorted.forEach(s => {
    const card = document.createElement('div');
    card.className = 'set-card' + (s.promo ? ' promo' : '');

    const name = lang === 'ru' ? s.name_ru : s.name_kz;
    const summary = lang === 'ru' ? s.summary_ru : s.summary_kz;
    const items = lang === 'ru' ? s.items_ru : s.items_kz;
    const orderTxt = t[lang].orderBtn;
    const showTxt = t[lang].setsToggle.show;
    const hideTxt = t[lang].setsToggle.hide;
    const waTxt = lang === 'ru'
      ? `Хочу заказать сет «${s.name_ru}» — ${s.price}`
      : `«${s.name_kz}» сетін тапсырыс бергім келеді — ${s.price}`;

    card.innerHTML = `
      ${s.promo ? '<div class="promo-tag">АКЦИЯ</div>' : ''}
      <div class="set-img-box">
        <img src="${s.img}" alt="${name}" loading="lazy">
        <div class="set-img-overlay"></div>
        <div class="set-label">${name}</div>
      </div>
      <div class="set-body">
        <div class="set-summary">${summary}</div>
        <button class="set-toggle-btn" onclick="toggleSet(this, '${showTxt}', '${hideTxt}')">
          ${showTxt} <span class="arrow">▼</span>
        </button>
        <div class="set-details">
          <ul>${items.map(it => `<li>${it}</li>`).join('')}</ul>
        </div>
      </div>
      <div class="set-footer">
        <div class="set-price">${s.price}</div>
        <a href="https://wa.me/77077585358?text=${encodeURIComponent(waTxt)}" target="_blank" class="set-order">
          <svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          ${orderTxt}
        </a>
      </div>
    `;
    grid.appendChild(card);
  });
}

function toggleSet(btn, showTxt, hideTxt) {
  const details = btn.nextElementSibling;
  const isOpen = details.classList.contains('open');
  details.classList.toggle('open', !isOpen);
  btn.classList.toggle('open', !isOpen);
  btn.innerHTML = (!isOpen ? hideTxt : showTxt) + ' <span class="arrow">' + (!isOpen ? '▼' : '▼') + '</span>';
}

// ===== UPDATE ALL TEXT =====
function updateText(lang) {
  const tx = t[lang];
  // Nav
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const keys = key.split('.');
    let val = tx;
    for (const k of keys) { val = val?.[k]; }
    if (val !== undefined) el.textContent = val;
  });
  // href attributes
  document.querySelectorAll('[data-i18n-href]').forEach(el => {
    const key = el.getAttribute('data-i18n-href');
    const keys = key.split('.');
    let val = tx;
    for (const k of keys) { val = val?.[k]; }
    if (val !== undefined) el.href = val;
  });
}

// ===== LANGUAGE TOGGLE =====
function setLang(lang) {
  currentLang = lang;
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-lang') === lang);
  });
  updateText(lang);
  renderMenu(lang);
  renderSets(lang);
}

// ===== MOBILE MENU =====
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const ham = document.querySelector('.hamburger');
  menu.classList.toggle('open');
  ham.classList.toggle('open');
}

// ===== SCROLL EFFECTS =====
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(5,5,5,0.98)';
  } else {
    navbar.style.background = 'rgba(10,10,10,0.96)';
  }
});

// ===== LIGHTBOX =====
function openLightbox(src) {
  const lb = document.getElementById('lightbox');
  document.getElementById('lb-img').src = src;
  lb.classList.add('open');
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}

// ===== GLOBAL CLICK DELEGATION =====
document.addEventListener('click', e => {
  // Smooth scroll
  const anchor = e.target.closest('a[href^="#"]');
  if (anchor) {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      document.getElementById('mobile-menu')?.classList.remove('open');
      document.querySelector('.hamburger')?.classList.remove('open');
    }
    return;
  }

  // Add-to-cart button (data-item-id)
  const cartBtn = e.target.closest('.add-cart-btn[data-item-id]');
  if (cartBtn) {
    e.stopPropagation();
    const id = cartBtn.getAttribute('data-item-id');
    const item = menuItemRegistry[id];
    if (item) addToCart(id, item.name, item.price);
  }
});

// ===== CART STATE =====
let cart = []; // [{id, name, price, qty}]
let selectedPayMethod = 'kaspi';

function parsePrice(str) {
  return parseInt(str.replace(/\D/g,'')) || 0;
}

function cartTotal() {
  return cart.reduce((s, i) => s + i.price * i.qty, 0);
}

function fmtPrice(n) {
  return n.toLocaleString('ru-KZ') + ' тг';
}

// ===== ADD TO CART =====
function addToCart(id, name, priceStr) {
  const price = parsePrice(priceStr);
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, name, price, qty: 1 });
  }
  updateCartBadge();
  renderCartItems();
  openCart();
  // Flash badge
  const badge = document.getElementById('cart-badge');
  badge.style.transform = 'scale(1.4)';
  setTimeout(() => badge.style.transform = '', 200);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCartBadge();
  renderCartItems();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else {
    updateCartBadge();
    renderCartItems();
  }
}

function clearCart() {
  cart = [];
  updateCartBadge();
  renderCartItems();
}

// ===== CART UI =====
function updateCartBadge() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById('cart-badge');
  if (!badge) return;
  badge.textContent = count;
  badge.classList.toggle('visible', count > 0);
}

function renderCartItems() {
  const list = document.getElementById('cart-items-list');
  const empty = document.getElementById('cart-empty');
  const foot = document.getElementById('cart-foot');
  if (!list) return;

  if (cart.length === 0) {
    list.style.display = 'none';
    empty.style.display = 'flex';
    foot.style.display = 'none';
    return;
  }
  list.style.display = 'flex';
  empty.style.display = 'none';
  foot.style.display = 'block';

  list.innerHTML = cart.map(item => `
    <div class="cart-item-row">
      <div class="cart-item-name">${item.name}</div>
      <div class="cart-item-ctrl">
        <button class="ci-btn" onclick="changeQty('${item.id}', -1)">−</button>
        <span class="ci-qty">${item.qty}</span>
        <button class="ci-btn" onclick="changeQty('${item.id}', 1)">+</button>
        <button class="ci-btn remove" onclick="removeFromCart('${item.id}')" title="Удалить">✕</button>
      </div>
      <div class="ci-price">${fmtPrice(item.price * item.qty)}</div>
    </div>
  `).join('');

  document.getElementById('cart-total-val').textContent = fmtPrice(cartTotal());
}

function openCart() {
  document.getElementById('cart-sidebar').classList.add('open');
  document.getElementById('cart-overlay').classList.add('open');
}
function closeCart() {
  document.getElementById('cart-sidebar').classList.remove('open');
  document.getElementById('cart-overlay').classList.remove('open');
}

// ===== CHECKOUT MODAL =====
let checkoutStep = 1;

function openCheckout() {
  if (cart.length === 0) return;
  closeCart();
  checkoutStep = 1;
  renderCheckoutStep();
  document.getElementById('checkout-modal').classList.add('open');
}
function closeCheckout() {
  document.getElementById('checkout-modal').classList.remove('open');
}

function renderCheckoutStep() {
  // Update step indicators
  document.querySelectorAll('.step-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i + 1 === checkoutStep);
    dot.classList.toggle('done', i + 1 < checkoutStep);
  });
  document.querySelectorAll('.step-line').forEach((line, i) => {
    line.classList.toggle('done', i + 1 < checkoutStep);
  });

  const step1 = document.getElementById('checkout-step1');
  const step2 = document.getElementById('checkout-step2');
  step1.style.display = checkoutStep === 1 ? 'block' : 'none';
  step2.style.display = checkoutStep === 2 ? 'block' : 'none';

  const backBtn = document.getElementById('modal-back-btn');
  const nextBtn = document.getElementById('modal-next-btn');
  const footerEl = document.getElementById('modal-footer');

  if (checkoutStep === 1) {
    // Render order summary
    renderOrderSummary('step1-summary');
    backBtn.style.display = 'inline-block';
    nextBtn.textContent = currentLang === 'kz' ? 'Төлемге өту →' : 'К оплате →';
    footerEl.style.display = 'flex';
  } else {
    renderOrderSummary('step2-summary');
    renderPaymentStep();
    footerEl.style.display = 'none';
  }
}

function renderOrderSummary(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = cart.map(item =>
    `<div class="order-summary-row"><span>${item.name} × ${item.qty}</span><span>${fmtPrice(item.price * item.qty)}</span></div>`
  ).join('') +
  `<div class="order-summary-row total"><span>${currentLang === 'kz' ? 'Жалпы сомасы:' : 'Итого:'}</span><span>${fmtPrice(cartTotal())}</span></div>`;
}

function goNextStep() {
  if (checkoutStep === 1) {
    // Validate form
    const name = document.getElementById('order-name').value.trim();
    const phone = document.getElementById('order-phone').value.trim();
    const delivery = document.querySelector('input[name="delivery"]:checked');
    if (!name) { alert(currentLang === 'kz' ? 'Атыңызды енгізіңіз' : 'Введите ваше имя'); return; }
    if (!phone) { alert(currentLang === 'kz' ? 'Телефон нөмірін енгізіңіз' : 'Введите номер телефона'); return; }
    if (!delivery) { alert(currentLang === 'kz' ? 'Жеткізу түрін таңдаңыз' : 'Выберите тип доставки'); return; }
    checkoutStep = 2;
    renderCheckoutStep();
  }
}

function goPrevStep() {
  if (checkoutStep > 1) {
    checkoutStep--;
    renderCheckoutStep();
  } else {
    closeCheckout();
    openCart();
  }
}

function selectPayMethod(method) {
  selectedPayMethod = method;
  document.querySelectorAll('.pay-card').forEach(c => c.classList.remove('selected'));
  document.getElementById('pay-' + method).classList.add('selected');
  renderPaymentStep();
}

function renderPaymentStep() {
  const total = cartTotal();
  const phone = '+7 707 758 53 58';
  const instructions = document.getElementById('pay-instructions');
  if (!instructions) return;

  instructions.innerHTML = `
    <div class="pay-instruction">
      <h4>${currentLang === 'kz' ? '📋 Төлем жасау нұсқаулығы:' : '📋 Инструкция по оплате:'}</h4>
      ${selectedPayMethod === 'kaspi' ? `
        <div class="pay-step"><span class="pay-step-num">1</span><span>${currentLang === 'kz' ? 'Kaspi.kz қосымшасын ашыңыз' : 'Откройте приложение Kaspi.kz'}</span></div>
        <div class="pay-step"><span class="pay-step-num">2</span><span>${currentLang === 'kz' ? '«Аударымдар» → «Телефон нөміріне»' : '«Переводы» → «По номеру телефона»'}</span></div>
        <div class="pay-step"><span class="pay-step-num">3</span><span>${currentLang === 'kz' ? 'Нөмір:' : 'Номер:'} <span class="pay-phone">${phone}</span></span></div>
        <div class="pay-step"><span class="pay-step-num">4</span><span>${currentLang === 'kz' ? 'Сома:' : 'Сумма:'} <span class="pay-amount">${fmtPrice(total)}</span></span></div>
        <div class="pay-step"><span class="pay-step-num">5</span><span>${currentLang === 'kz' ? 'Аударымды растаңыз және скриншот алыңыз' : 'Подтвердите перевод и сделайте скриншот'}</span></div>
      ` : `
        <div class="pay-step"><span class="pay-step-num">1</span><span>${currentLang === 'kz' ? 'Halyk Bank қосымшасын ашыңыз' : 'Откройте приложение Halyk Bank'}</span></div>
        <div class="pay-step"><span class="pay-step-num">2</span><span>${currentLang === 'kz' ? '«Аударым» → «Номер бойынша»' : '«Перевод» → «По номеру»'}</span></div>
        <div class="pay-step"><span class="pay-step-num">3</span><span>${currentLang === 'kz' ? 'Нөмір:' : 'Номер:'} <span class="pay-phone">${phone}</span></span></div>
        <div class="pay-step"><span class="pay-step-num">4</span><span>${currentLang === 'kz' ? 'Сома:' : 'Сумма:'} <span class="pay-amount">${fmtPrice(total)}</span></span></div>
        <div class="pay-step"><span class="pay-step-num">5</span><span>${currentLang === 'kz' ? 'Аударымды растаңыз және скриншот алыңыз' : 'Подтвердите перевод и сделайте скриншот'}</span></div>
      `}
    </div>
  `;
}

// ===== SEND ORDER TO WHATSAPP =====
function sendOrderToWhatsApp() {
  const name = document.getElementById('order-name')?.value.trim() || '';
  const phone = document.getElementById('order-phone')?.value.trim() || '';
  const address = document.getElementById('order-address')?.value.trim() || '';
  const deliveryEl = document.querySelector('input[name="delivery"]:checked');
  const delivery = deliveryEl?.value || '';
  const comment = document.getElementById('order-comment')?.value.trim() || '';
  const payMethod = selectedPayMethod === 'kaspi' ? 'Kaspi Pay' : 'Halyk Bank';

  const isKz = currentLang === 'kz';

  const deliveryLabel = {
    delivery: isKz ? '🚗 Жеткізу' : '🚗 Доставка',
    pickup: isKz ? '🛍 Алып кету' : '🛍 Самовывоз',
    dine: isKz ? '🍽 Залда' : '🍽 В зале',
  }[delivery] || delivery;

  let msg = isKz ? '🍣 *ТАПСЫРЫС / САКИ СУШИ*\n' : '🍣 *ЗАКАЗ / SAKI SUSHI*\n';
  msg += '━━━━━━━━━━━━━━━━━\n';

  cart.forEach(item => {
    msg += `• ${item.name} × ${item.qty} — ${fmtPrice(item.price * item.qty)}\n`;
  });

  msg += '━━━━━━━━━━━━━━━━━\n';
  msg += (isKz ? '💰 *Жалпы: ' : '💰 *Итого: ') + fmtPrice(cartTotal()) + '*\n';
  msg += '━━━━━━━━━━━━━━━━━\n';
  msg += (isKz ? '👤 Аты: ' : '👤 Имя: ') + name + '\n';
  msg += (isKz ? '📱 Телефон: ' : '📱 Телефон: ') + phone + '\n';
  msg += (isKz ? '📦 Жеткізу: ' : '📦 Доставка: ') + deliveryLabel + '\n';
  if (address) msg += (isKz ? '📍 Мекенжай: ' : '📍 Адрес: ') + address + '\n';
  if (comment) msg += (isKz ? '💬 Ескерту: ' : '💬 Комментарий: ') + comment + '\n';
  msg += '━━━━━━━━━━━━━━━━━\n';
  msg += (isKz ? '💳 Төлем: ' : '💳 Оплата: ') + payMethod + ' ✅\n';
  msg += isKz
    ? '\n📎 *Чек/скриншотты осы хабарламаға қосыңыз!*'
    : '\n📎 *Пожалуйста, прикрепите чек/скриншот оплаты!*';

  const url = 'https://wa.me/77077585358?text=' + encodeURIComponent(msg);
  window.open(url, '_blank');
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  setLang('kz');
  renderCartItems();
});
