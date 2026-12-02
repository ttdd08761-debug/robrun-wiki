# ROB RUN Wiki

Быстрая двуязычная (RU/EN) вики по ROB RUN. Статический сайт на Astro: страницы открываются мгновенно и хорошо индексируются Google и Яндексом. Контент правится через браузерный редактор `/admin/`, код для этого трогать не нужно.

Что уже есть:
- разделы «Предметы», «Локации», «Гайды», «Патчи», поиск по всему сайту (Pagefind);
- каждая запись — отдельная SEO-страница: canonical, hreflang RU/EN, sitemap, schema.org;
- у каждой цифры есть метка источника: «Файлы игры», «Официально», «Сообщество» или «Не подтверждено»;
- живой онлайн из Steam в шапке сайта (`/api/online`);
- редактор `/admin/`: добавляешь предмет формой, сайт пересобирается сам.

---

## 1. Что установить (один раз)

1. **Node.js 22 LTS** — https://nodejs.org (ставь LTS, всё по умолчанию).
2. **Git** — https://git-scm.com/download/win (всё по умолчанию).
3. Аккаунт на **GitHub** (https://github.com) и на **Cloudflare** (https://dash.cloudflare.com). Оба бесплатные.

Проверка в терминале (PowerShell):
```
node -v
git --version
```

## 2. Запуск у себя на компьютере

Распакуй архив, например в `C:\robrun-wiki`, и выполни в PowerShell:
```
cd C:\robrun-wiki
npm install
npm run dev
```
Открой http://localhost:4321/ru/

Чтобы проверить полную сборку вместе с поиском:
```
npm run build
npm run preview
```
Поиск работает только после `npm run build`. Онлайн из Steam работает только на Cloudflare, локально счётчик скрыт, так и задумано.

## 3. Залить на GitHub

1. На GitHub нажми **New repository**, имя `robrun-wiki`, Public, без README.
2. В PowerShell, в папке проекта (замени `ЛОГИН` на свой логин GitHub):
```
git init
git add .
git commit -m "Первая версия вики"
git branch -M main
git remote add origin https://github.com/ЛОГИН/robrun-wiki.git
git push -u origin main
```
3. Открой `public/admin/config.yml` и замени `YOUR_GITHUB_LOGIN/robrun-wiki` на `ЛОГИН/robrun-wiki`. Затем:
```
git add .
git commit -m "Настройка редактора"
git push
```

## 4. Опубликовать на Cloudflare Pages (бесплатно)

1. Cloudflare → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → выбери `robrun-wiki`.
2. Настройки сборки:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
3. **Environment variables**:
   - `NODE_VERSION` = `22`
   - `SITE_URL` = адрес сайта, например `https://robrun-wiki.pages.dev`. Когда купишь домен, поменяй на него.
4. **Save and Deploy**. Через 1–2 минуты сайт будет доступен.

Дальше каждый `git push` и каждое сохранение в `/admin/` пересобирают сайт автоматически.

**Свой домен:** в проекте на Cloudflare Pages → **Custom domains** → добавь домен. После этого обнови `SITE_URL` и сделай redeploy.

## 5. Как добавлять контент (без кода)

### Вариант А — онлайн, с любого компьютера
1. GitHub → аватар → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.
   - Repository access: **Only select repositories** → `robrun-wiki`
   - Permissions → Repository permissions → **Contents: Read and write**
   - Скопируй токен. Никому его не давай.
2. Открой `https://твой-сайт/admin/` → **Sign In with Token** → вставь токен.
3. Выбери раздел (Предметы, Локации, Гайды…) → **New** → заполни поля → **Save**.
   Сохранение создаёт коммит в GitHub, и через 1–2 минуты Cloudflare выкладывает изменения на сайт.

### Вариант Б — локально
`npm run dev` → открой http://localhost:4321/admin/ в Chrome или Edge → **Work with Local Repository** → выбери папку проекта. Файлы меняются прямо на диске, потом делаешь `git push`.

### Правила данных (это наше главное отличие от конкурентов)
- **Не выдумывай цифры.** Не уверен — ставь источник «Не подтверждено» или оставь поле пустым.
- Всегда заполняй **«Проверено на патче»** и **дату обновления**.
- Если есть ссылка на источник (пост в Discord, Steam), вставь её.
- Адрес страницы пиши латиницей через дефис: `golden-fuse`, `city-bank`. После публикации его не меняй, иначе пропадёт трафик из Google.
- Английское название и описание можно заполнить позже: пока их нет, на EN-версии показывается русский текст.

## 6. Структура проекта

```
astro.config.mjs          настройки сайта и sitemap
src/site.config.ts        ссылка на Discord, Steam App ID
src/i18n.ts               все тексты интерфейса RU/EN
src/content.config.ts     схема данных (какие поля у предметов/локаций/гайдов)
src/content/items/        предметы, один JSON-файл на предмет
src/content/locations/    локации, один JSON-файл на локацию
src/content/guides/ru|en/ гайды в Markdown
src/content/patches/ru|en/ патчи в Markdown
src/pages/                страницы сайта
src/layouts/Base.astro    шапка, подвал, SEO-теги
src/styles/global.css     оформление
functions/api/online.js   онлайн из Steam (Cloudflare Pages Function)
public/admin/             редактор контента
```

Пример файла предмета `src/content/items/<адрес>.json` (значения в `<...>` — подсказки, не данные):
```json
{
  "slug": "<адрес-латиницей>",
  "name": { "ru": "<название>", "en": "<name>" },
  "category": { "ru": "<категория>", "en": "<category>" },
  "price": "<число или удали поле>",
  "how_to_get": { "ru": ["<способ 1>", "<способ 2>"] },
  "source": "community",
  "checked_patch": "<версия патча>",
  "updated": "2026-12-02"
}
```

## 7. Добавить язык

1. `src/i18n.ts`: добавь код языка в `LANGS` и словарь переводов (по образцу `en`).
2. `src/content.config.ts`: добавь язык в `z.enum([...])` у гайдов и патчей.
3. `public/admin/config.yml`: добавь поле языка в объекты `name`, `category` и т.д., плюс коллекции `guides_xx` и `patches_xx`.
4. `astro.config.mjs`: добавь локаль в `sitemap.i18n.locales`.
