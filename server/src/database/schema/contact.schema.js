import { integer, jsonb, pgTable, text, timestamp } from 'drizzle-orm/pg-core';

export const contactSettings = pgTable('contact_settings', {
  id: integer('id').primaryKey().default(1),
  consultPhone: text('consult_phone').notNull(),
  consultEmail: text('consult_email').notNull(),
  footerIndiaAddress: text('footer_india_address').notNull(),
  footerIndiaPhone: text('footer_india_phone').notNull(),
  footerUsaAddress: text('footer_usa_address').notNull(),
  footerUsaPhone: text('footer_usa_phone').notNull(),
  contactMapEmbedUrl: text('contact_map_embed_url').notNull(),
  contactMapLinkUrl: text('contact_map_link_url').notNull(),
  contactOfficeHours: text('contact_office_hours').notNull(),
  termsOfService: jsonb('terms_of_service').notNull().default({}),
  privacyPolicy: jsonb('privacy_policy').notNull().default({}),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
