import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Текст на двух языках. Русский обязателен, английский можно добавить позже.
const text = z.object({
  ru: z.string(),
  en: z.string().nullish(),
});
const textOpt = z.object({
  ru: z.string().nullish(),
  en: z.string().nullish(),
});
const list = z.object({
  ru: z.array(z.string()).nullish(),
  en: z.array(z.string()).nullish(),
});

// Откуда взята информация. Показывается на каждой странице — это наше доверие.
const source = z.enum(['game', 'official', 'community', 'unconfirmed']);

const items = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/items' }),
  schema: z.object({
    slug: z.string().optional(),
    name: text,
    category: text,
    rarity: textOpt.nullish(),
    price: z.number().nullish(),
    sell_price: z.number().nullish(),
    // верхняя граница цены у скупщика (если цена — диапазон)
    sell_price_max: z.number().nullish(),
    // характеристики оружия
    weapon: z
      .object({
        damage: z.number().nullish(),
        headshot_damage: z.number().nullish(),
        rpm: z.number().nullish(),
        magazine: z.number().nullish(),
        range_m: z.number().nullish(),
        dps: z.number().nullish(),
      })
      .nullish(),
    how_to_get: list.nullish(),
    description: textOpt.nullish(),
    image: z.string().nullish(),
    source,
    source_url: z.string().nullish(),
    // чьи это данные (для указания авторства по условиям лицензии)
    credit: z.string().nullish(),
    checked_patch: z.string().nullish(),
    updated: z.coerce.date(),
  }),
});

const locations = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/locations' }),
  schema: z.object({
    slug: z.string().optional(),
    name: text,
    district: textOpt.nullish(),
    type: textOpt.nullish(),
    loot: list.nullish(),
    description: textOpt.nullish(),
    image: z.string().nullish(),
    source,
    source_url: z.string().nullish(),
    checked_patch: z.string().nullish(),
    updated: z.coerce.date(),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lang: z.enum(['ru', 'en']),
    updated: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

const patches = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/patches' }),
  schema: z.object({
    title: z.string(),
    lang: z.enum(['ru', 'en']),
    date: z.coerce.date(),
    source_url: z.string().nullish(),
  }),
});

export const collections = { items, locations, guides, patches };
