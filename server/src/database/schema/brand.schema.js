import { integer, jsonb, pgTable, text, timestamp } from 'drizzle-orm/pg-core';

export const brandSettings = pgTable('brand_settings', {
  id: integer('id').primaryKey().default(1),
  brandName: text('brand_name').notNull(),
  brandSubtext: text('brand_subtext').notNull(),
  brandTagline: text('brand_tagline').notNull(),
  logoUrl: text('logo_url').default(''),
  navLinks: jsonb('nav_links').notNull(),
  navCtaLabel: text('nav_cta_label').notNull(),
  navCtaHref: text('nav_cta_href').notNull(),
  footerDescription: text('footer_description').notNull(),
  footerCopyright: text('footer_copyright').notNull(),
  footerTagline: text('footer_tagline').notNull(),
  socialLinks: jsonb('social_links').notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
