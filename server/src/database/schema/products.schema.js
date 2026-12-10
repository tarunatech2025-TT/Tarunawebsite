import { integer, jsonb, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const productsSettings = pgTable('products_settings', {
  id: integer('id').primaryKey().default(1),
  productsHeroBgVideoUrl: text('products_hero_bg_video_url').default(''),
  productsHeroBadge: text('products_hero_badge').notNull(),
  productsHeroTitle: text('products_hero_title').notNull(),
  productsHeroTitleHighlight: text('products_hero_title_highlight').notNull(),
  productsHeroDescription: text('products_hero_description').notNull(),
  productsSectionEyebrow: text('products_section_eyebrow').notNull(),
  productsSectionTitle: text('products_section_title').notNull(),
  productsSectionTitleHighlight: text('products_section_title_highlight').notNull(),
  productsCtaTitle: text('products_cta_title').notNull(),
  productsCtaSubtitle: text('products_cta_subtitle').notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const products = pgTable('products', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  badge: text('badge').default(''),
  subtitle: text('subtitle').notNull(),
  description: text('description').notNull(),
  icon: text('icon').notNull().default('LayoutGrid'),
  color: text('color').notNull().default('purple'),
  features: jsonb('features').notNull().default([]),
  sortOrder: integer('sort_order').notNull().default(0),
});
