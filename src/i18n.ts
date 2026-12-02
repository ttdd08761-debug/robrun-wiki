export const LANGS = ['ru', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'ru';

const ru = {
  'nav.find': 'Найти предмет',
  'nav.faq': 'Вопросы',
  skip: 'К содержимому',
  'menu.sell': 'Что продать',
  'menu.buy': 'Что купить',
  'menu.all': 'Все предметы',
  'lang.other': 'English',
  'footer.lede': 'Фанатская база по ROB RUN',
  'footer.data': 'Данные предметов: открытые данные ROB RUN Wiki',
  'items.none': 'Ничего не нашлось. Сбрось фильтр или проверь написание.',
  'items.reset': 'Сбросить фильтр',
  'item.related': 'Ещё из этой категории',
  'hero.title': 'Всё о ROB RUN — от первой кражи до теневого губернатора',
  'hero.text': 'Цены у скупщика, оружие, вайпы, полиция и патчи. У каждой цифры — источник и версия игры.',
  'search.placeholder': 'Предмет, оружие или вопрос',
  'search.go': 'Найти',
  hints: 'Часто ищут:',
  'board.title': 'Город сейчас',
  'board.online': 'Онлайн в Steam',
  'board.eu': 'Новый сервер EU',
  'board.euWhen': 'каждый день в 17:00 UTC',
  'board.us': 'Новый сервер East US',
  'board.usWhen': 'каждый день в 20:00 ET',
  'board.note': 'Сервер живёт около 7 дней до вайпа.',
  'home.start': 'С чего начать',
  'logo.suffix': 'вики',
  'site.name': 'ROB RUN Вики',
  'site.tagline': 'База знаний по ROB RUN: предметы, локации, гайды и патчи',
  'nav.home': 'Главная',
  'nav.items': 'Предметы',
  'nav.locations': 'Локации',
  'nav.guides': 'Гайды',
  'nav.patches': 'Патчи',
  'nav.search': 'Поиск',
  online: 'Онлайн в Steam',
  'home.sections': 'Разделы',
  'home.latestPatches': 'Последние патчи',
  'home.guides': 'Свежие гайды',
  'home.count': 'записей',
  'items.title': 'Предметы',
  'items.desc': 'Все предметы ROB RUN: цены, редкость и где достать.',
  'items.filter': 'Найти предмет…',
  'items.allCategories': 'Все категории',
  'items.empty': 'Предметов пока нет. Добавь первый через редактор (/admin/).',
  'col.name': 'Название',
  'col.category': 'Категория',
  'col.rarity': 'Редкость',
  'col.price': 'Цена',
  'col.sell': 'Цена у скупщика',
  'w.title': 'Характеристики оружия',
  'w.damage': 'Урон',
  'w.headshot': 'Урон в голову',
  'w.rpm': 'Скорострельность, выстр./мин',
  'w.magazine': 'Магазин',
  'w.range': 'Дальность полного урона, м',
  'w.dps': 'Урон в секунду',
  'item.auto': 'auto',
  credit: 'Данные',
  'nav.weapons': 'Оружие',
  'weapons.title': 'Сравнение оружия',
  'weapons.desc': 'Урон, скорострельность, магазин и дальность всего оружия ROB RUN в одной таблице.',
  'item.howToGet': 'Как получить',
  'item.description': 'Описание',
  'item.checked': 'Проверено на патче',
  'item.updated': 'Обновлено',
  'locations.title': 'Локации',
  'locations.desc': 'Районы, здания и точки интереса ROB RUN с лутом.',
  'locations.empty': 'Локаций пока нет. Добавь первую через редактор (/admin/).',
  'loc.district': 'Район',
  'loc.type': 'Тип',
  'loc.loot': 'Лут',
  'guides.title': 'Гайды',
  'guides.desc': 'Гайды по ROB RUN для новичков и опытных игроков.',
  'guides.empty': 'Гайдов на этом языке пока нет.',
  'patches.title': 'Патчи и новости',
  'patches.desc': 'История обновлений ROB RUN.',
  'patches.empty': 'Записей о патчах пока нет.',
  'patches.source': 'Источник',
  'search.title': 'Поиск по вики',
  'search.devNote': 'Поиск работает после сборки (npm run build && npm run preview).',
  'source.label': 'Источник данных',
  'source.game': 'Файлы игры',
  'source.official': 'Официально',
  'source.community': 'Сообщество',
  'source.unconfirmed': 'Не подтверждено',
  report: 'Нашёл ошибку? Напиши нам в Discord',
  'footer.disclaimer':
    'Неофициальный фанатский проект. Не связан с Kefir. Все торговые марки принадлежат их владельцам.',
  notfound: 'Страница не найдена',
  'notfound.back': 'На главную',
};

const en: Record<keyof typeof ru, string> = {
  'nav.find': 'Find an item',
  'nav.faq': 'Questions',
  skip: 'Skip to content',
  'menu.sell': 'What to sell',
  'menu.buy': 'What to buy',
  'menu.all': 'All items',
  'lang.other': 'Русский',
  'footer.lede': 'A fan-made ROB RUN database',
  'footer.data': 'Item data: ROB RUN Wiki open data',
  'items.none': 'Nothing found. Clear the filter or check the spelling.',
  'items.reset': 'Clear filter',
  'item.related': 'More in this category',
  'hero.title': 'Everything about ROB RUN, from your first theft to shadow governor',
  'hero.text': 'Fence prices, weapons, wipes, police and patches. Every number shows its source and game version.',
  'search.placeholder': 'Item, weapon or question',
  'search.go': 'Search',
  hints: 'Popular:',
  'board.title': 'The city right now',
  'board.online': 'Online on Steam',
  'board.eu': 'New EU server',
  'board.euWhen': 'daily at 17:00 UTC',
  'board.us': 'New East US server',
  'board.usWhen': 'daily at 20:00 ET',
  'board.note': 'A server lives about 7 days before wipe.',
  'home.start': 'Where to start',
  'logo.suffix': 'wiki',
  'site.name': 'ROB RUN Wiki',
  'site.tagline': 'ROB RUN knowledge base: items, locations, guides and patches',
  'nav.home': 'Home',
  'nav.items': 'Items',
  'nav.locations': 'Locations',
  'nav.guides': 'Guides',
  'nav.patches': 'Patches',
  'nav.search': 'Search',
  online: 'Online on Steam',
  'home.sections': 'Sections',
  'home.latestPatches': 'Latest patches',
  'home.guides': 'Latest guides',
  'home.count': 'entries',
  'items.title': 'Items',
  'items.desc': 'Every ROB RUN item: prices, rarity and where to get it.',
  'items.filter': 'Find an item…',
  'items.allCategories': 'All categories',
  'items.empty': 'No items yet. Add the first one in the editor (/admin/).',
  'col.name': 'Name',
  'col.category': 'Category',
  'col.rarity': 'Rarity',
  'col.price': 'Price',
  'col.sell': 'Fence price',
  'w.title': 'Weapon stats',
  'w.damage': 'Damage',
  'w.headshot': 'Headshot damage',
  'w.rpm': 'Fire rate, RPM',
  'w.magazine': 'Magazine',
  'w.range': 'Full-damage range, m',
  'w.dps': 'Damage per second',
  'item.auto': 'auto',
  credit: 'Data',
  'nav.weapons': 'Weapons',
  'weapons.title': 'Weapon comparison',
  'weapons.desc': 'Damage, fire rate, magazine and range for every ROB RUN weapon in one table.',
  'item.howToGet': 'How to get',
  'item.description': 'Description',
  'item.checked': 'Checked on patch',
  'item.updated': 'Updated',
  'locations.title': 'Locations',
  'locations.desc': 'ROB RUN districts, buildings and points of interest with loot.',
  'locations.empty': 'No locations yet. Add the first one in the editor (/admin/).',
  'loc.district': 'District',
  'loc.type': 'Type',
  'loc.loot': 'Loot',
  'guides.title': 'Guides',
  'guides.desc': 'ROB RUN guides for new and experienced players.',
  'guides.empty': 'No guides in this language yet.',
  'patches.title': 'Patches & news',
  'patches.desc': 'ROB RUN update history.',
  'patches.empty': 'No patch notes yet.',
  'patches.source': 'Source',
  'search.title': 'Search the wiki',
  'search.devNote': 'Search works after a build (npm run build && npm run preview).',
  'source.label': 'Data source',
  'source.game': 'Game files',
  'source.official': 'Official',
  'source.community': 'Community',
  'source.unconfirmed': 'Unconfirmed',
  report: 'Found a mistake? Tell us on Discord',
  'footer.disclaimer':
    'Unofficial fan project. Not affiliated with Kefir. All trademarks belong to their owners.',
  notfound: 'Page not found',
  'notfound.back': 'Back to home',
};

export const ui = { ru, en };
export type UIKey = keyof typeof ru;

export const t = (lang: Lang, key: UIKey): string => ui[lang][key] ?? ui.ru[key];

export const langPaths = () => LANGS.map((lang) => ({ params: { lang } }));

/** Текст на нужном языке; если перевода нет — берём русский. */
export const pick = (v: Partial<Record<Lang, string | null | undefined>> | undefined | null, lang: Lang): string =>
  (v?.[lang] || v?.ru || '').trim();

/** Список на нужном языке; если пуст — берём русский. */
export const pickList = (
  v: Partial<Record<Lang, string[] | null | undefined>> | undefined | null,
  lang: Lang,
): string[] => {
  const own = v?.[lang];
  return own && own.length ? own : v?.ru ?? [];
};

const locale = (lang: Lang) => (lang === 'ru' ? 'ru-RU' : 'en-US');

export const fmtDate = (d: Date, lang: Lang) =>
  d.toLocaleDateString(locale(lang), { year: 'numeric', month: 'long', day: 'numeric' });

export const fmtNum = (n: number | null | undefined, lang: Lang) =>
  typeof n === 'number' ? n.toLocaleString(locale(lang)) : '—';

/** CSS-класс редкости по русскому названию. */
const RARITY: Record<string, string> = {
  Обычный: 'common',
  Необычный: 'uncommon',
  Эпический: 'epic',
  Легендарный: 'legendary',
  Экзотический: 'exotic',
};
export const rarityClass = (ru: string | null | undefined) => (ru && RARITY[ru] ? `rar-${RARITY[ru]}` : '');

/** Цена в долларах игры: "$1 500" или диапазон "$1 500 – 2 250". */
export const fmtMoney = (min: number | null | undefined, max: number | null | undefined, lang: Lang) => {
  if (typeof min !== 'number') return '—';
  if (typeof max === 'number' && max !== min) return `$${fmtNum(min, lang)} – ${fmtNum(max, lang)}`;
  return `$${fmtNum(min, lang)}`;
};

export const paragraphs = (text: string) =>
  text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

/** Склонение: plural(5, ['предмет','предмета','предметов'], 'ru'). */
export const plural = (n: number, forms: [string, string, string] | [string, string], lang: Lang) => {
  if (lang === 'en') return n === 1 ? forms[0] : forms[1];
  const f = forms as [string, string, string];
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return f[0];
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return f[1];
  return f[2];
};
