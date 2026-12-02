import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Домен сайта. На Cloudflare Pages задаётся переменной окружения SITE_URL.
const SITE_URL = process.env.SITE_URL || 'https://robrun-wiki.pages.dev';

export default defineConfig({
  site: SITE_URL,
  integrations: [
    sitemap({
      // корневая страница — только редирект на /ru/ или /en/, в sitemap не нужна
      filter: (page) => new URL(page).pathname !== '/',
      i18n: {
        defaultLocale: 'ru',
        locales: { ru: 'ru-RU', en: 'en-US' },
      },
    }),
  ],
});
