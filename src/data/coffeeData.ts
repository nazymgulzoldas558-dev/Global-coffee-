export type Lang = 'kk' | 'ru' | 'en';
export type PageView = 'home' | 'menu' | 'reviews';

export type DrinkSize = [volume: string, price: number];

export interface DrinkItem {
  id: string;
  categoryId: CategoryId;
  kz: string;
  ru: string;
  en: string;
  sizes: DrinkSize[];
  desc?: Record<Lang, string>;
  gift?: boolean;
  image?: string;
}

export type CategoryId = 'sparkling' | 'classic' | 'signature' | 'cold' | 'tea';

export interface MenuCategory {
  id: CategoryId;
  kzLabel: string;
  ruLabel: string;
  enLabel: string;
  items: DrinkItem[];
}

export interface AddonItem {
  id: string;
  kz: string;
  ru: string;
  en: string;
  price: number;
}

export interface CartItem {
  key: string;
  drinkId?: string;
  kz: string;
  ru: string;
  en: string;
  volume: string;
  meta: string;
  price: number;
  qty: number;
  isAddon?: boolean;
}

export type VisitType = 'dine' | 'takeaway';

export interface ReviewItem {
  id: string;
  author: string;
  branch: VisitType;
  drink: string;
  rating: number;
  tags: string[];
  text: string;
  date: string;
}

export const IMAGES = {
  hero: '/src/assets/images/hero_coffee_pour_1797722039994.jpg',
  interior: '/src/assets/images/cafe_interior_1797722039681.jpg',
  espresso: '/src/assets/images/drink_espresso_1797722039133.jpg',
  americano: '/src/assets/images/drink_americano_1797722040873.jpg',
  latte: '/src/assets/images/drink_latte_1797722040752.jpg',
  honeyRaf: '/src/assets/images/drink_honey_raf_1797722041804.jpg',
} as const;

export const STORAGE_KEYS = {
  lang: 'global_coffee_lang_v1',
  cart: 'global_coffee_cart_v1',
  reviews: 'global_coffee_reviews_v1',
} as const;

export const DECAF_PRICE = 390;

export function formatPrice(n: number): string {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0') + '\u00A0₸';
}

export const INSTAGRAM_URL = 'https://www.instagram.com/global_coffee_kz?jplx=M3N1MmFwbW41MXFr';
export const GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.cascompany.clienterp';

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'sparkling',
    kzLabel: 'Маусымдық сусындар',
    ruLabel: 'Sparkling Season',
    enLabel: 'Sparkling Season',
    items: [
      {
        id: 'sea-buckthorn',
        categoryId: 'sparkling',
        kz: 'Шырғанақ шайы',
        ru: 'Облепиховый чай',
        en: 'Sea Buckthorn Tea',
        sizes: [['300 мл', 990], ['400 мл', 1190], ['1 л', 2390]],
        gift: true,
        desc: {
          kk: 'Піскен шырғанақ пен жеңіл цитрус қышқылдығы бар жылытатын жарқын шай.',
          ru: 'Яркий согревающий чай из спелой облепихи с лёгкой цитрусовой кислинкой.',
          en: 'Bright warming tea made from ripe sea buckthorn with a gentle citrus finish.',
        },
      },
      {
        id: 'amethyst-tea',
        categoryId: 'sparkling',
        kz: 'Аметист шайы',
        ru: 'Аметистовый чай',
        en: 'Amethyst Tea',
        sizes: [['300 мл', 1090], ['400 мл', 1290], ['1 л', 2390]],
        gift: true,
        desc: {
          kk: 'Гүлді-жидекті ноталары бар хош иісті маусымдық тұнба.',
          ru: 'Ароматный сезонный настой с цветочными и ягодными нотами.',
          en: 'Aromatic seasonal infusion layered with delicate floral and berry notes.',
        },
      },
      {
        id: 'maple-cacao',
        categoryId: 'sparkling',
        kz: 'Үйеңкі какао',
        ru: 'Кленовый какао',
        en: 'Maple Cacao',
        sizes: [['200 мл', 1290], ['300 мл', 1490], ['400 мл', 1690]],
        gift: true,
        image: IMAGES.honeyRaf,
        desc: {
          kk: 'Жылы үйеңкі сиропы мен кілегейлі көбігі бар барқыт какао.',
          ru: 'Бархатный какао с тёплым кленовым сиропом и сливочной пенкой.',
          en: 'Velvety cacao infused with warm maple syrup and creamy microfoam.',
        },
      },
      {
        id: 'raf-medovik',
        categoryId: 'sparkling',
        kz: 'Раф бал тортының дәмімен',
        ru: 'Раф медовик',
        en: 'Honey Cake Raf',
        sizes: [['300 мл', 1490], ['400 мл', 1690]],
        gift: true,
        image: IMAGES.honeyRaf,
        desc: {
          kk: 'Карамельді бал, бисквит ноталары және барқыт көбігі бар нәзік кілегейлі раф.',
          ru: 'Нежный сливочный раф с карамельным мёдом, нотами бисквита и бархатной пенкой.',
          en: 'Velvety cream raf with caramelized honey, toasted biscuit notes, and silky foam.',
        },
      },
      {
        id: 'hazelnut-latte',
        categoryId: 'sparkling',
        kz: 'Фундук латте',
        ru: 'Фундучный латте',
        en: 'Hazelnut Latte',
        sizes: [['300 мл', 1590], ['400 мл', 1790]],
        gift: true,
        image: IMAGES.latte,
        desc: {
          kk: 'Қуырылған фундук пен жібектей сүт көбігі үйлескен жылы латте.',
          ru: 'Согревающий латте с ароматом жареного фундука и шелковистой пенкой.',
          en: 'Warm espresso latte infused with roasted hazelnut and velvety steamed milk.',
        },
      },
    ],
  },
  {
    id: 'classic',
    kzLabel: 'Классикалық сусындар',
    ruLabel: 'Классические',
    enLabel: 'Classics',
    items: [
      {
        id: 'americano',
        categoryId: 'classic',
        kz: 'Американо',
        ru: 'Американо',
        en: 'Americano',
        sizes: [['300 мл', 1090], ['400 мл', 1290]],
        image: IMAGES.americano,
        desc: {
          kk: '93°C температурада 100% арабикадан дайындалған таза, терең дәмді қара кофе.',
          ru: 'Чистый насыщенный чёрный кофе из 100% арабики, приготовленный при 93°C.',
          en: 'Clean, full-bodied black coffee brewed from 100% Arabica beans at 93°C.',
        },
      },
      {
        id: 'cappuccino',
        categoryId: 'classic',
        kz: 'Капучино',
        ru: 'Капучино',
        en: 'Cappuccino',
        sizes: [['300 мл', 1290], ['400 мл', 1490]],
        image: IMAGES.latte,
        desc: {
          kk: 'Қанық эспрессо мен тығыз, тәтті сүт микрокөбігінің классикалық теңгерімі.',
          ru: 'Классический баланс насыщенного эспрессо и плотной сладкой молочной пенки.',
          en: 'Classic balance of rich espresso and dense, naturally sweet microfoam.',
        },
      },
      {
        id: 'latte',
        categoryId: 'classic',
        kz: 'Латте',
        ru: 'Латте',
        en: 'Latte',
        sizes: [['300 мл', 1190], ['400 мл', 1390]],
        image: IMAGES.latte,
        desc: {
          kk: 'Жұмсақ эспрессо мен жібектей буланған сүттің нәзік үйлесімі.',
          ru: 'Мягкий эспрессо и шелковистое молоко в нежной сбалансированной подаче.',
          en: 'Smooth espresso folded into silky steamed milk for a gentle daily classic.',
        },
      },
      {
        id: 'raf',
        categoryId: 'classic',
        kz: 'Раф',
        ru: 'Раф',
        en: 'Raf Coffee',
        sizes: [['300 мл', 1490], ['400 мл', 1690]],
        image: IMAGES.honeyRaf,
        desc: {
          kk: 'Ванильді қант пен кілегеймен бірге буланған қанық әрі жұмсақ эспрессо.',
          ru: 'Нежный десертный кофе из эспрессо, сливок и ванильного сахара.',
          en: 'Plush dessert-like coffee steamed together with rich cream and vanilla sugar.',
        },
      },
      {
        id: 'espresso',
        categoryId: 'classic',
        kz: 'Эспрессо',
        ru: 'Эспрессо',
        en: 'Espresso',
        sizes: [['30 мл', 850], ['60 мл', 950]],
        image: IMAGES.espresso,
        desc: {
          kk: '9 бар қысымда алынған алтын кремалы, қуатты 100% арабика эспрессосы.',
          ru: 'Классический эспрессо с плотной золотистой крема при давлении 9 бар.',
          en: 'Intense single-origin Arabica pulled at 9 bar with thick golden crema.',
        },
      },
      {
        id: 'flat-white',
        categoryId: 'classic',
        kz: 'Флэт Уайт',
        ru: 'Флэт Уайт',
        en: 'Flat White',
        sizes: [['200 мл', 1190]],
        image: IMAGES.latte,
      },
      {
        id: 'hot-chocolate',
        categoryId: 'classic',
        kz: 'Ыстық шоколад',
        ru: 'Горячий шоколад',
        en: 'Hot Chocolate',
        sizes: [['200 мл', 1090], ['300 мл', 1290], ['400 мл', 1490]],
        image: IMAGES.honeyRaf,
      },
      {
        id: 'iced-americano',
        categoryId: 'classic',
        kz: 'Айс Американо',
        ru: 'Айс Американо',
        en: 'Iced Americano',
        sizes: [['400 мл', 1390]],
        image: IMAGES.americano,
      },
      {
        id: 'frappuccino',
        categoryId: 'classic',
        kz: 'Фраппучино',
        ru: 'Фраппучино',
        en: 'Frappuccino',
        sizes: [['400 мл', 2290]],
      },
      {
        id: 'filter-coffee',
        categoryId: 'classic',
        kz: 'Фильтр кофе',
        ru: 'Фильтр кофе',
        en: 'Filter Coffee',
        sizes: [['200 мл', 790], ['300 мл', 890], ['400 мл', 990], ['200 мл (қос)', 790], ['600 мл', 1390]],
        image: IMAGES.americano,
      },
    ],
  },
  {
    id: 'signature',
    kzLabel: 'Фирмалық сусындар',
    ruLabel: 'Фирменные',
    enLabel: 'Signature',
    items: [
      {
        id: 'coffee-cherry',
        categoryId: 'signature',
        kz: 'Кофелі шие',
        ru: 'Кофейная вишня',
        en: 'Coffee Cherry',
        sizes: [['300 мл', 1890], ['400 мл', 2090]],
        gift: true,
        image: IMAGES.espresso,
        desc: {
          kk: 'Қос эспрессо мен шырынды піскен шиенің фирмалық үйлесімі.',
          ru: 'Фирменный баланс двойного эспрессо и сочной спелой вишни.',
          en: 'Signature balance of double espresso and bright ripe cherry.',
        },
      },
      {
        id: 'berry-mulled',
        categoryId: 'signature',
        kz: 'Жидекті глинтвейн',
        ru: 'Ягодный глинтвейн',
        en: 'Berry Mulled Tea',
        sizes: [['300 мл', 1090], ['400 мл', 1290]],
        gift: true,
      },
      {
        id: 'matcha-latte',
        categoryId: 'signature',
        kz: 'Матча латте',
        ru: 'Латте матча',
        en: 'Matcha Latte',
        sizes: [['300 мл', 1290], ['400 мл', 1490]],
        gift: true,
        image: IMAGES.latte,
        desc: {
          kk: 'Жібектей сүт текстурасы бар жапондық салтанатты көк шай.',
          ru: 'Японский церемониальный зелёный чай с шелковистой молочной текстурой.',
          en: 'Ceremonial Japanese green tea whisked with silky steamed milk.',
        },
      },
      {
        id: 'mochaccino',
        categoryId: 'signature',
        kz: 'Моккачино',
        ru: 'Моккачино',
        en: 'Mochaccino',
        sizes: [['300 мл', 1590], ['400 мл', 1790]],
        gift: true,
        image: IMAGES.honeyRaf,
      },
      {
        id: 'cacao',
        categoryId: 'signature',
        kz: 'Какао',
        ru: 'Какао',
        en: 'Cacao',
        sizes: [['200 мл', 1290], ['300 мл', 1490], ['400 мл', 1690]],
        gift: true,
        image: IMAGES.honeyRaf,
      },
      {
        id: 'iced-urbech-caf',
        categoryId: 'signature',
        kz: 'Айс Урбеч, кофеинмен',
        ru: 'Айс Урбеч, с кофеином',
        en: 'Iced Urbech (Caffeinated)',
        sizes: [['400 мл', 2690]],
        gift: true,
      },
      {
        id: 'iced-urbech-decaf',
        categoryId: 'signature',
        kz: 'Айс Урбеч, кофеинсіз',
        ru: 'Айс Урбеч, без кофеина',
        en: 'Iced Urbech (Caffeine-free)',
        sizes: [['400 мл', 2390]],
        gift: true,
      },
      {
        id: 'batch-brew',
        categoryId: 'signature',
        kz: 'Batch brew',
        ru: 'Batch brew',
        en: 'Batch Brew',
        sizes: [['200 мл', 890], ['300 мл', 990]],
        image: IMAGES.americano,
      },
    ],
  },
  {
    id: 'cold',
    kzLabel: 'Салқын сусындар',
    ruLabel: 'Холодные',
    enLabel: 'Cold Drinks',
    items: [
      { id: 'espresso-tonic', categoryId: 'cold', kz: 'Эспрессо тоник', ru: 'Эспрессо тоник', en: 'Espresso Tonic', sizes: [['400 мл', 1790]], image: IMAGES.espresso },
      { id: 'iced-latte', categoryId: 'cold', kz: 'Айс Латте', ru: 'Айс Латте', en: 'Iced Latte', sizes: [['400 мл', 1590], ['500 мл', 1790]], image: IMAGES.latte },
      { id: 'bumble', categoryId: 'cold', kz: 'Бамбл', ru: 'Бамбл', en: 'Bumble Coffee', sizes: [['400 мл', 1490], ['500 мл', 1690]] },
      { id: 'caramel-frappe', categoryId: 'cold', kz: 'Фраппе, карамельді банан', ru: 'Фраппе, карамель-банан', en: 'Caramel Banana Frappe', sizes: [['400 мл', 1890]] },
      { id: 'glace', categoryId: 'cold', kz: 'Гляссе', ru: 'Гляссе', en: 'Glace Coffee', sizes: [['400 мл', 1990], ['500 мл', 2190]] },
      { id: 'iced-matcha', categoryId: 'cold', kz: 'Мұзды матча', ru: 'Айс Матча', en: 'Iced Matcha', sizes: [['400 мл', 1790], ['500 мл', 1890]] },
      { id: 'iced-matcha-strawberry', categoryId: 'cold', kz: 'Мұзды матча, құлпынайлы', ru: 'Айс Матча клубника', en: 'Iced Strawberry Matcha', sizes: [['400 мл', 1790], ['500 мл', 1890]] },
      { id: 'lemonade-kiwi', categoryId: 'cold', kz: 'Лимонад «Киви - Лайм»', ru: 'Лимонад «Киви - Лайм»', en: 'Kiwi-Lime Lemonade', sizes: [['400 мл', 1490], ['500 мл', 1690]] },
      { id: 'lemonade-curacao', categoryId: 'cold', kz: 'Лимонад «Блю Кюрасао»', ru: 'Лимонад «Блю Кюрасао»', en: 'Blue Curacao Lemonade', sizes: [['400 мл', 1390], ['500 мл', 1590]] },
      { id: 'lemonade-berry', categoryId: 'cold', kz: 'Лимонад «Жидек қосылған»', ru: 'Лимонад «Ягодный»', en: 'Berry Lemonade', sizes: [['400 мл', 1490], ['500 мл', 1690]] },
      { id: 'lemonade-pomegranate', categoryId: 'cold', kz: 'Лимонад «Сергітетін анар»', ru: 'Лимонад «Гранатовая свежесть»', en: 'Pomegranate Fresh Lemonade', sizes: [['400 мл', 1490], ['500 мл', 1690]] },
      { id: 'lemonade-sakura', categoryId: 'cold', kz: 'Лимонад «Сакура»', ru: 'Лимонад «Сакура»', en: 'Sakura Lemonade', sizes: [['400 мл', 1590], ['500 мл', 1790]] },
      { id: 'lemonade-peach', categoryId: 'cold', kz: 'Лимонад «Шабдалы - Манго»', ru: 'Лимонад «Персик - Манго»', en: 'Peach-Mango Lemonade', sizes: [['400 мл', 1490], ['500 мл', 1690]] },
      { id: 'smoothie', categoryId: 'cold', kz: 'Смузи', ru: 'Смузи: фруктовый / ягодный / банан-клубника', en: 'Smoothie: fruit / berry / banana-strawberry', sizes: [['400 мл', 1790], ['500 мл', 1990]] },
      { id: 'milkshake', categoryId: 'cold', kz: 'Шейк', ru: 'Шейк: банановый, баблгам, клубничный, орео, ванильный', en: 'Milkshake: banana, bubblegum, strawberry, oreo, vanilla', sizes: [['400 мл', 1690], ['500 мл', 1890]] },
    ],
  },
  {
    id: 'tea',
    kzLabel: 'Шәй картасы',
    ruLabel: 'Чай',
    enLabel: 'Tea',
    items: [
      { id: 'lemon-ginger', categoryId: 'tea', kz: 'Лимон - зімбір', ru: 'Лимон - имбирь', en: 'Lemon & Ginger Tea', sizes: [['300 мл', 990], ['400 мл', 1190], ['1 л', 2290]] },
      { id: 'orange-tea', categoryId: 'tea', kz: 'Апельсинді', ru: 'Апельсиновый', en: 'Orange Tea', sizes: [['300 мл', 990], ['400 мл', 1190], ['1 л', 2290]] },
      { id: 'mango-passion', categoryId: 'tea', kz: 'Манго - маракуйя', ru: 'Манго - маракуйя', en: 'Mango & Passionfruit Tea', sizes: [['300 мл', 1090], ['400 мл', 1290], ['1 л', 2390]] },
      { id: 'berry-tea', categoryId: 'tea', kz: 'Жидекті', ru: 'Ягодный', en: 'Berry Tea', sizes: [['300 мл', 990], ['400 мл', 1190], ['1 л', 2290]] },
      { id: 'pomegranate-tea', categoryId: 'tea', kz: 'Анарлы', ru: 'Гранатовый', en: 'Pomegranate Tea', sizes: [['300 мл', 990], ['400 мл', 1190], ['1 л', 2290]] },
      { id: 'tary-tea', categoryId: 'tea', kz: 'Тарымен шәй', ru: 'Чай тары', en: 'Tary Millet Tea', sizes: [['300 мл', 890], ['400 мл', 1090], ['1 л', 2090]] },
    ],
  },
];

export const ALL_DRINKS: DrinkItem[] = MENU_CATEGORIES.flatMap((c) => c.items);

export const FEATURED_MODAL_IDS = [
  'raf-medovik',
  'sea-buckthorn',
  'maple-cacao',
  'coffee-cherry',
  'matcha-latte',
];

export const LANDING_SHOWCASE: { drinkId: string; image: string; price: number }[] = [
  { drinkId: 'espresso', image: IMAGES.espresso, price: 850 },
  { drinkId: 'americano', image: IMAGES.americano, price: 1090 },
  { drinkId: 'latte', image: IMAGES.latte, price: 1190 },
  { drinkId: 'raf-medovik', image: IMAGES.honeyRaf, price: 1490 },
];

export const ADDONS_DATA: AddonItem[] = [
  { id: 'alt-milk', kz: 'Баламалы сүт', ru: 'Альтернативное молоко', en: 'Alternative milk', price: 590 },
  { id: 'syrup', kz: 'Сироптар', ru: 'Сиропы', en: 'Syrups', price: 170 },
  { id: 'milk', kz: 'Сүт', ru: 'Молоко', en: 'Milk', price: 140 },
  { id: 'cream-10', kz: 'Кілегей 10%', ru: 'Сливки 10%', en: 'Cream 10%', price: 260 },
  { id: 'honey', kz: 'Бал', ru: 'Мёд', en: 'Honey', price: 170 },
  { id: 'topping', kz: 'Топпингтер', ru: 'Топпинг', en: 'Topping', price: 250 },
  { id: 'cheese-foam', kz: 'Ірімшік көбігі', ru: 'Сырная пенка', en: 'Cheese foam', price: 190 },
  { id: 'cream-foam', kz: 'Кілегейлі көбік', ru: 'Сливочная пенка', en: 'Cream foam', price: 150 },
];

export const DEFAULT_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Айгерім С.',
    branch: 'dine',
    drink: 'Раф бал торты',
    rating: 5,
    tags: ['coffee', 'gift'],
    text: 'Раф медовик тура бал торты сияқты жұмсақ әрі хош иісті екен! Тапсырыспен бірге сыйлық ашықхат бергені өте қуантты.',
    date: 'Бүгін · 14:20',
  },
  {
    id: 'rev-2',
    author: 'Данияр К.',
    branch: 'takeaway',
    drink: 'Фильтр кофе',
    rating: 5,
    tags: ['service', 'coffee'],
    text: 'Таңертең сергітуге таптырмас фильтр кофе. Бариста 2 минутта дайындап берді.',
    date: 'Кеше · 09:45',
  },
  {
    id: 'rev-3',
    author: 'Мәдина Т.',
    branch: 'dine',
    drink: 'Шырғанақ шайы',
    rating: 5,
    tags: ['vibe', 'coffee'],
    text: 'Кешкі серуеннен кейін шырғанақ шайы ішкен керемет болды. Іші жайлы, музыкасы да өте жағымды.',
    date: '2 күн бұрын',
  },
  {
    id: 'rev-4',
    author: 'Ерлан Б.',
    branch: 'takeaway',
    drink: 'Кофелі шие',
    rating: 4,
    tags: ['coffee'],
    text: 'Шие мен эспрессоның үйлесімі ерекше, сәл қышқылтым нотасы ұнады. Келесі жолы 400 мл аламын.',
    date: '3 күн бұрын',
  },
];

export function getDrinkTitle(item: { kz: string; ru: string; en: string }, lang: Lang): string {
  if (lang === 'kk') return item.kz;
  if (lang === 'ru') return item.ru || item.kz;
  return item.en || item.kz;
}

export function getDrinkSub(item: { kz: string; ru: string; en: string }, lang: Lang): string {
  if (lang === 'kk') return item.ru && item.ru !== item.kz ? item.ru : '';
  return item.kz;
}

export function getCategoryTitle(cat: MenuCategory, lang: Lang): string {
  if (lang === 'kk') return cat.kzLabel;
  if (lang === 'ru') return cat.ruLabel;
  return cat.enLabel;
}

export function getCategorySub(cat: MenuCategory, lang: Lang): string {
  if (lang === 'kk') return cat.ruLabel;
  return cat.kzLabel;
}

export function getAddonTitle(addon: AddonItem, lang: Lang): string {
  if (lang === 'kk') return addon.kz;
  if (lang === 'ru') return addon.ru;
  return addon.en;
}

export interface TranslationPack {
  nav_home: string;
  nav_menu: string;
  nav_about: string;
  nav_reviews: string;
  nav_contacts: string;
  cta_order: string;
  hero_script: string;
  hero_desc: string;
  hero_menu_btn: string;
  hero_app_btn: string;
  feat_1: string;
  feat_2: string;
  feat_3: string;
  menu_title: string;
  menu_sub: string;
  menu_all_btn: string;
  about_title: string;
  about_desc: string;
  about_btn: string;
  about_callout_line1: string;
  about_callout_line2: string;
  steps_title: string;
  steps_sub: string;
  step_1: string;
  step_2: string;
  step_3: string;
  step_4: string;
  reviews_title: string;
  reviews_sub: string;
  reviews_btn: string;
  landing_rev_1_name: string;
  landing_rev_1_text: string;
  landing_rev_2_name: string;
  landing_rev_2_text: string;
  landing_rev_3_name: string;
  landing_rev_3_text: string;
  footer_hours_label: string;
  footer_hours_val: string;
  footer_cta: string;
  footer_copy: string;
  menu_page_title: string;
  menu_page_sub: string;
  gift_note: string;
  search_ph: string;
  cats_kicker: string;
  all_cats: string;
  pos_unit: string;
  from_price: string;
  addons_title: string;
  decaf_label: string;
  decaf_desc: string;
  no_results: string;
  reset_filters: string;
  customize_hint: string;
  footer_app_title: string;
  store_available: string;
  bar_prefix: string;
  bar_view: string;
  sheet_title: string;
  sheet_total: string;
  sheet_empty: string;
  sheet_clear: string;
  sheet_submit: string;
  sheet_confirm: string;
  addon_prefix: string;
  addon_meta: string;
  checkout_visit: string;
  checkout_name: string;
  checkout_name_ph: string;
  checkout_phone: string;
  checkout_phone_ph: string;
  checkout_note: string;
  checkout_note_ph: string;
  checkout_back: string;
  checkout_done_title: string;
  checkout_done_sub: string;
  checkout_new_order: string;
  modal_quick_view: string;
  modal_size: string;
  modal_addons: string;
  modal_add: string;
  modal_no_addons: string;
  modal_added: string;
  modal_to_checkout: string;
  modal_gift: string;
  rev_kicker: string;
  rev_hero_title: string;
  rev_hero_lead: string;
  rev_form_title: string;
  rev_form_sub: string;
  rev_lbl_visit: string;
  visit_dine: string;
  visit_take: string;
  rev_lbl_drink: string;
  rev_opt_service: string;
  rev_lbl_rating: string;
  rev_lbl_tags: string;
  tag_coffee: string;
  tag_vibe: string;
  tag_service: string;
  tag_gift: string;
  rev_lbl_name: string;
  rev_name_ph: string;
  rev_lbl_text: string;
  rev_text_ph: string;
  rev_btn_submit: string;
  rev_flt_all: string;
  rev_count_word: string;
  rev_err_empty: string;
  rev_ok_sent: string;
  rev_guest: string;
  rev_just_now: string;
  rev_hints: Record<number, string>;
}

export const UI_DICT: Record<Lang, TranslationPack> = {
  kk: {
    nav_home: 'Басты бет',
    nav_menu: 'Мәзір',
    nav_about: 'Біз туралы',
    nav_reviews: 'Пікірлер',
    nav_contacts: 'Байланыс',
    cta_order: 'Онлайн тапсырыс',
    hero_script: 'Жай ғана кофеден артық!',
    hero_desc: 'Жайлы атмосфера, жаңа қуырылған 100% арабика және күн сайынғы тамаша көңіл-күй.',
    hero_menu_btn: 'Кофехана мәзірі',
    hero_app_btn: 'Google Play',
    feat_1: 'Премиум кофе',
    feat_2: 'Балғын десерттер',
    feat_3: 'Жайлы атмосфера',
    menu_title: 'Біздің мәзір',
    menu_sub: 'Шабыт сыйлайтын дәм · Қонақтарымыздың сүйікті таңдауы',
    menu_all_btn: 'Толық мәзір',
    about_title: 'Біздің кофехана туралы',
    about_desc: 'GLOBAL COFFEE — жақсы идеялар туатын, достар бас қосатын және жайлы атмосфера орнаған кеңістік. Әр шыныаяқ 93°C температура мен 9 бар қысымда сүйіспеншілікпен дайындалады.',
    about_btn: 'Толығырақ',
    about_callout_line1: 'Бізді біріктіретін',
    about_callout_line2: 'кофе',
    steps_title: 'Біз қалай жұмыс істейміз?',
    steps_sub: 'Небәрі 4 қарапайым қадам',
    step_1: 'Сусынды таңдаңыз',
    step_2: 'Ыңғайлы тәсілмен төлеңіз',
    step_3: 'Тапсырысты күтіңіз',
    step_4: 'Кофеден ләззат алыңыз!',
    reviews_title: 'Қонақтардың пікірлері',
    reviews_sub: 'Сіздің пікіріңіз бізді шабыттандырады',
    reviews_btn: 'Пікір қалдыру',
    landing_rev_1_name: 'Аружан',
    landing_rev_1_text: 'Қаладағы ең дәмді кофе! Кофехананың атмосферасы ерекше жайлы.',
    landing_rev_2_name: 'Данияр',
    landing_rev_2_text: 'Әрқашан дәмді әрі жылдам қызмет. Қосымша арқылы тапсырыс берген өте ыңғайлы!',
    landing_rev_3_name: 'Әйгерім',
    landing_rev_3_text: 'Достармен кездесетін сүйікті орнымыз. Фильтр-кофе мен раф өте керемет.',
    footer_hours_label: 'Жұмыс уақыты',
    footer_hours_val: 'Күн сайын: 08:00 – 23:00',
    footer_cta: 'Онлайн тапсырыс',
    footer_copy: '© 2026 Global Coffee. Барлық құқықтар қорғалған.',
    menu_page_title: 'Мәзір',
    menu_page_sub: 'Күнделікті кофе, какао және шай. Бағалар теңгемен көрсетілген',
    gift_note: 'Фирмалық сусын алғанда — ашықхат сыйлыққа',
    search_ph: 'Сусын атауы бойынша іздеу...',
    cats_kicker: 'Сусын санаттары',
    all_cats: 'Барлық санаттар',
    pos_unit: 'түр',
    from_price: 'бастап',
    addons_title: 'Қосымшалар',
    decaf_label: 'DECAF — 390 ₸',
    decaf_desc: 'Кофеинсіз кофе — табиғи дәмі сақталған, жұмсақ әрі үйлесімді.',
    no_results: 'Сұранысыңыз бойынша сусын табылмады.',
    reset_filters: 'Сүзгіні тазалау',
    customize_hint: 'Баптау',
    footer_app_title: 'Global Coffee қосымшасын жүктеп алыңыз',
    store_available: 'Қолжетімді',
    bar_prefix: 'Тапсырыс:',
    bar_view: 'Көру',
    sheet_title: 'Сіздің тапсырысыңыз',
    sheet_total: 'Барлығы',
    sheet_empty: 'Себетіңіз әзірге бос. Мәзірден сүйікті сусыныңызды таңдаңыз.',
    sheet_clear: 'Тазалау',
    sheet_submit: 'Тапсырысты рәсімдеу',
    sheet_confirm: 'Тапсырысты растау',
    addon_prefix: 'Қосымша:',
    addon_meta: 'қосымша',
    checkout_visit: 'Тапсырыс түрі',
    checkout_name: 'Атыңыз',
    checkout_name_ph: 'Мысалы: Данияр',
    checkout_phone: 'Телефон нөмірі',
    checkout_phone_ph: '+7 700 000 00 00',
    checkout_note: 'Түсініктеме',
    checkout_note_ph: 'Қант мөлшері, температура немесе дайындық уақыты...',
    checkout_back: 'Себетке оралу',
    checkout_done_title: 'Тапсырыс қабылданды',
    checkout_done_sub: 'Бариста сусыныңызды 93°C температурада дайындап жатыр.',
    checkout_new_order: 'Мәзірге оралу',
    modal_quick_view: 'Жылдам қарау',
    modal_size: 'Көлемі',
    modal_addons: 'Қосымшалар',
    modal_add: 'Қосу',
    modal_no_addons: 'қосымшасыз',
    modal_added: 'Себетке қосылды:',
    modal_to_checkout: 'Рәсімдеуге',
    modal_gift: 'Ашықхат сыйлыққа',
    rev_kicker: 'Қонақтар кітабы · Құнды пікірлер',
    rev_hero_title: 'Пікір қалдыру',
    rev_hero_lead: 'Сіздің әсеріңіз бізге маңызды: сусынның дәмін, бариста қызметін және кофехана атмосферасын бағалаңыз.',
    rev_form_title: 'Жаңа пікір жазу',
    rev_form_sub: 'Тіркелусіз баға беріп, ойыңызбен бөлісіңіз — пікір бірден тізімге қосылады.',
    rev_lbl_visit: 'Тапсырыс түрі',
    visit_dine: 'Кофеханада',
    visit_take: 'Өзімен бірге',
    rev_lbl_drink: 'Сусын немесе бөлім',
    rev_opt_service: 'Қызмет көрсету және атмосфера',
    rev_lbl_rating: 'Бағаңыз',
    rev_lbl_tags: 'Не ұнады?',
    tag_coffee: 'Дәмді кофе',
    tag_vibe: 'Жылы атмосфера',
    tag_service: 'Жылдам сервис',
    tag_gift: 'Сыйлық ашықхат',
    rev_lbl_name: 'Атыңыз',
    rev_name_ph: 'Мысалы: Аружан М.',
    rev_lbl_text: 'Пікіріңіз',
    rev_text_ph: 'Сусынның дәмі, температурасы немесе бариста қызметі туралы жазыңыз...',
    rev_btn_submit: 'Пікір жіберу',
    rev_flt_all: 'Барлығы',
    rev_count_word: 'пікір',
    rev_err_empty: 'Пікір мәтінін жазыңыз.',
    rev_ok_sent: 'Рақмет! Пікіріңіз сәтті жарияланды.',
    rev_guest: 'Қонақ',
    rev_just_now: 'Жаңа ғана',
    rev_hints: {
      1: '1 / 5 · Жақсарту керек',
      2: '2 / 5 · Орташадан төмен',
      3: '3 / 5 · Жақсы',
      4: '4 / 5 · Өте жақсы',
      5: '5 / 5 · Өте тамаша!',
    },
  },
  ru: {
    nav_home: 'Главная',
    nav_menu: 'Меню',
    nav_about: 'О нас',
    nav_reviews: 'Отзывы',
    nav_contacts: 'Контакты',
    cta_order: 'Онлайн заказ',
    hero_script: 'Больше, чем просто кофе!',
    hero_desc: 'Уютная атмосфера, свежеобжаренная 100% арабика и отличное настроение каждый день.',
    hero_menu_btn: 'Меню кофейни',
    hero_app_btn: 'Google Play',
    feat_1: 'Премиум кофе',
    feat_2: 'Свежие десерты',
    feat_3: 'Уютная атмосфера',
    menu_title: 'Наше меню',
    menu_sub: 'Вкус, который вдохновляет · Любимый выбор гостей',
    menu_all_btn: 'Всё меню',
    about_title: 'О нашей кофейне',
    about_desc: 'GLOBAL COFFEE — пространство, где рождаются лучшие идеи, встречаются друзья и царит уютная атмосфера. Каждая чашка готовится с любовью при 93°C и 9 бар.',
    about_btn: 'Подробнее',
    about_callout_line1: 'Кофе, который',
    about_callout_line2: 'объединяет',
    steps_title: 'Как мы работаем?',
    steps_sub: 'Всего 4 простых шага',
    step_1: 'Выберите напиток',
    step_2: 'Оплатите удобным способом',
    step_3: 'Дождитесь заказа',
    step_4: 'Наслаждайтесь кофе!',
    reviews_title: 'Отзывы гостей',
    reviews_sub: 'Ваши впечатления вдохновляют нас',
    reviews_btn: 'Оставить отзыв',
    landing_rev_1_name: 'Аружан',
    landing_rev_1_text: 'Самый вкусный кофе в городе! Атмосфера кофейни невероятно уютная.',
    landing_rev_2_name: 'Данияр',
    landing_rev_2_text: 'Всегда вкусно и быстрый сервис. Очень удобно заказывать через приложение!',
    landing_rev_3_name: 'Айгерим',
    landing_rev_3_text: 'Наше любимое место для встреч с друзьями. Фильтр-кофе и раф просто супер.',
    footer_hours_label: 'Режим работы',
    footer_hours_val: 'Ежедневно: 08:00 – 23:00',
    footer_cta: 'Онлайн заказ',
    footer_copy: '© 2026 Global Coffee. Все права защищены.',
    menu_page_title: 'Меню',
    menu_page_sub: 'Кофе, какао и чай на каждый день. Цены указаны в тенге',
    gift_note: 'При заказе фирменного напитка — открытка в подарок',
    search_ph: 'Поиск по названию напитка...',
    cats_kicker: 'Категории напитков',
    all_cats: 'Все категории',
    pos_unit: 'поз.',
    from_price: 'от',
    addons_title: 'Добавки',
    decaf_label: 'DECAF — 390 ₸',
    decaf_desc: 'Кофе без кофеина — мягкий и сбалансированный вкус.',
    no_results: 'По вашему запросу напитки не найдены.',
    reset_filters: 'Сбросить фильтры',
    customize_hint: 'Настроить',
    footer_app_title: 'Скачайте приложение Global Coffee',
    store_available: 'Доступно в',
    bar_prefix: 'Заказ:',
    bar_view: 'Смотреть',
    sheet_title: 'Ваш заказ',
    sheet_total: 'Итого',
    sheet_empty: 'Корзина пока пуста. Выберите любимый напиток из меню.',
    sheet_clear: 'Очистить',
    sheet_submit: 'Оформить заказ',
    sheet_confirm: 'Подтвердить заказ',
    addon_prefix: 'Добавка:',
    addon_meta: 'добавка',
    checkout_visit: 'Формат получения',
    checkout_name: 'Ваше имя',
    checkout_name_ph: 'Например: Данияр',
    checkout_phone: 'Номер телефона',
    checkout_phone_ph: '+7 700 000 00 00',
    checkout_note: 'Комментарий',
    checkout_note_ph: 'Пожелания по сахару, температуре или времени готовности...',
    checkout_back: 'Назад к корзине',
    checkout_done_title: 'Заказ подтверждён',
    checkout_done_sub: 'Бариста уже готовит ваш напиток при 93°C.',
    checkout_new_order: 'Вернуться в меню',
    modal_quick_view: 'Быстрый просмотр',
    modal_size: 'Объём',
    modal_addons: 'Добавки',
    modal_add: 'Добавить',
    modal_no_addons: 'без добавок',
    modal_added: 'Добавлено в корзину:',
    modal_to_checkout: 'К оформлению',
    modal_gift: 'Открытка в подарок',
    rev_kicker: 'Книга гостей · Ваши впечатления',
    rev_hero_title: 'Оставить отзыв',
    rev_hero_lead: 'Нам важно ваше мнение: оцените вкус напитка, работу бариста и атмосферу кофейни.',
    rev_form_title: 'Новый отзыв',
    rev_form_sub: 'Оставьте оценку без регистрации — отзыв сразу появится в списке.',
    rev_lbl_visit: 'Формат визита',
    visit_dine: 'В кофейне',
    visit_take: 'С собой',
    rev_lbl_drink: 'Напиток или раздел',
    rev_opt_service: 'Сервис и атмосфера',
    rev_lbl_rating: 'Ваша оценка',
    rev_lbl_tags: 'Что понравилось?',
    tag_coffee: 'Вкусный кофе',
    tag_vibe: 'Уютная атмосфера',
    tag_service: 'Быстрый сервис',
    tag_gift: 'Открытка в подарок',
    rev_lbl_name: 'Ваше имя',
    rev_name_ph: 'Например: Аружан М.',
    rev_lbl_text: 'Ваш отзыв',
    rev_text_ph: 'Поделитесь впечатлениями о вкусе напитка, подаче или работе бариста...',
    rev_btn_submit: 'Отправить отзыв',
    rev_flt_all: 'Все',
    rev_count_word: 'отзывов',
    rev_err_empty: 'Пожалуйста, напишите текст отзыва.',
    rev_ok_sent: 'Спасибо! Ваш отзыв успешно опубликован.',
    rev_guest: 'Гость',
    rev_just_now: 'Только что',
    rev_hints: {
      1: '1 / 5 · Нужно улучшить',
      2: '2 / 5 · Ниже среднего',
      3: '3 / 5 · Хорошо',
      4: '4 / 5 · Очень хорошо',
      5: '5 / 5 · Превосходно!',
    },
  },
  en: {
    nav_home: 'Home',
    nav_menu: 'Menu',
    nav_about: 'About',
    nav_reviews: 'Reviews',
    nav_contacts: 'Contacts',
    cta_order: 'Order Online',
    hero_script: 'More than just coffee!',
    hero_desc: 'Cozy atmosphere, freshly roasted 100% Arabica beans, and a warm mood every single day.',
    hero_menu_btn: 'Explore Menu',
    hero_app_btn: 'Google Play',
    feat_1: 'Premium Coffee',
    feat_2: 'Fresh Desserts',
    feat_3: 'Cozy Atmosphere',
    menu_title: 'Our Menu',
    menu_sub: 'Inspiring flavor · Guest favorites',
    menu_all_btn: 'Full Menu',
    about_title: 'About Our Coffee House',
    about_desc: 'GLOBAL COFFEE is a welcoming space where great ideas spark, friends gather, and every cup is brewed with care at 93°C and 9 bar pressure.',
    about_btn: 'Learn More',
    about_callout_line1: 'Coffee that',
    about_callout_line2: 'unites us',
    steps_title: 'How It Works',
    steps_sub: 'Just 4 simple steps',
    step_1: 'Choose your drink',
    step_2: 'Pay your way',
    step_3: 'Wait for your order',
    step_4: 'Enjoy your coffee!',
    reviews_title: 'Guest Reviews',
    reviews_sub: 'Your feedback inspires our craft',
    reviews_btn: 'Leave a Review',
    landing_rev_1_name: 'Aruzhan',
    landing_rev_1_text: 'Best coffee in town! The atmosphere is warm, inviting, and stylish.',
    landing_rev_2_name: 'Daniyar',
    landing_rev_2_text: 'Always delicious with fast service. Ordering via the app is super convenient!',
    landing_rev_3_name: 'Aigerim',
    landing_rev_3_text: 'Our favorite spot to meet with friends. The filter coffee and raf are amazing.',
    footer_hours_label: 'Opening Hours',
    footer_hours_val: 'Daily: 08:00 – 23:00',
    footer_cta: 'Order Online',
    footer_copy: '© 2026 Global Coffee. All rights reserved.',
    menu_page_title: 'Menu',
    menu_page_sub: 'Craft coffee, cacao, and tea for every day. Prices in KZT',
    gift_note: 'Free postcard gift with every signature drink',
    search_ph: 'Search drinks by name...',
    cats_kicker: 'Drink Categories',
    all_cats: 'All categories',
    pos_unit: 'items',
    from_price: 'from',
    addons_title: 'Add-ons',
    decaf_label: 'DECAF — 390 ₸',
    decaf_desc: 'Decaf coffee — smooth, balanced, and full of natural flavor.',
    no_results: 'No drinks matched your search.',
    reset_filters: 'Reset filters',
    customize_hint: 'Customize',
    footer_app_title: 'Download the Global Coffee App',
    store_available: 'Get it on',
    bar_prefix: 'Order:',
    bar_view: 'View',
    sheet_title: 'Your Order',
    sheet_total: 'Total',
    sheet_empty: 'Your order is empty. Pick a drink from the menu to get started.',
    sheet_clear: 'Clear',
    sheet_submit: 'Checkout',
    sheet_confirm: 'Confirm Order',
    addon_prefix: 'Add-on:',
    addon_meta: 'add-on',
    checkout_visit: 'Order Type',
    checkout_name: 'Your Name',
    checkout_name_ph: 'e.g., Daniyar',
    checkout_phone: 'Phone Number',
    checkout_phone_ph: '+7 700 000 00 00',
    checkout_note: 'Note for Barista',
    checkout_note_ph: 'Sweetness, temperature, or pickup time...',
    checkout_back: 'Back to Cart',
    checkout_done_title: 'Order Confirmed',
    checkout_done_sub: 'Our barista is preparing your drink at 93°C.',
    checkout_new_order: 'Back to Menu',
    modal_quick_view: 'Quick View',
    modal_size: 'Size',
    modal_addons: 'Add-ons',
    modal_add: 'Add',
    modal_no_addons: 'no add-ons',
    modal_added: 'Added to order:',
    modal_to_checkout: 'Checkout',
    modal_gift: 'Free postcard gift',
    rev_kicker: 'Guest Book · Share Your Thoughts',
    rev_hero_title: 'Leave a Review',
    rev_hero_lead: 'Your feedback matters to us: rate the drink flavor, barista craft, and coffee house atmosphere.',
    rev_form_title: 'Write a Review',
    rev_form_sub: 'No sign-up needed — share your thoughts and your review appears right away.',
    rev_lbl_visit: 'Visit Type',
    visit_dine: 'Dine-in',
    visit_take: 'Takeaway',
    rev_lbl_drink: 'Drink or Topic',
    rev_opt_service: 'Service & Atmosphere',
    rev_lbl_rating: 'Your Rating',
    rev_lbl_tags: 'What stood out?',
    tag_coffee: 'Great Coffee',
    tag_vibe: 'Cozy Vibe',
    tag_service: 'Fast Service',
    tag_gift: 'Gift Postcard',
    rev_lbl_name: 'Your Name',
    rev_name_ph: 'e.g., Aruzhan M.',
    rev_lbl_text: 'Your Review',
    rev_text_ph: 'Tell us about the flavor, temperature, or barista service...',
    rev_btn_submit: 'Publish Review',
    rev_flt_all: 'All',
    rev_count_word: 'reviews',
    rev_err_empty: 'Please write a short review before submitting.',
    rev_ok_sent: 'Thank you! Your review has been published.',
    rev_guest: 'Guest',
    rev_just_now: 'Just now',
    rev_hints: {
      1: '1 / 5 · Needs work',
      2: '2 / 5 · Fair',
      3: '3 / 5 · Good',
      4: '4 / 5 · Very good',
      5: '5 / 5 · Outstanding!',
    },
  },
};
