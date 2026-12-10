import { integer, jsonb, pgTable, text, timestamp } from 'drizzle-orm/pg-core';

export const globalSettings = pgTable('global_settings', {
  id: integer('id').primaryKey().default(1),
  heroBgVideoUrl: text('hero_bg_video_url').default(''),
  heroBadge: text('hero_badge').notNull(),
  heroTitle1: text('hero_title_1').notNull(),
  heroTitleHighlight: text('hero_title_highlight').notNull(),
  heroTitle2: text('hero_title_2').notNull(),
  heroDesc1: text('hero_desc_1').notNull(),
  heroDesc2: text('hero_desc_2').notNull(),
  heroPills: jsonb('hero_pills').notNull().default([]),

  presenceEyebrow: text('presence_eyebrow').notNull(),
  presenceTitle: text('presence_title').notNull(),
  presenceTitleHighlight: text('presence_title_highlight').notNull(),
  presenceSubtitle: text('presence_subtitle').notNull(),
  presenceHubs: jsonb('presence_hubs').notNull().default([]),

  servicesEyebrow: text('services_eyebrow').notNull(),
  servicesTitle: text('services_title').notNull(),
  servicesTitleHighlight: text('services_title_highlight').notNull(),
  servicesSubtitle: text('services_subtitle').notNull(),
  globalServices: jsonb('global_services').notNull().default([]),

  standardsEyebrow: text('standards_eyebrow').notNull(),
  standardsTitle: text('standards_title').notNull(),
  standardsTitleHighlight: text('standards_title_highlight').notNull(),
  standardsSubtitle: text('standards_subtitle').notNull(),
  globalStandards: jsonb('global_standards').notNull().default([]),

  impactEyebrow: text('impact_eyebrow').notNull(),
  impactTitle: text('impact_title').notNull(),
  impactTitleHighlight: text('impact_title_highlight').notNull(),
  impactStats: jsonb('impact_stats').notNull().default([]),

  partnerEyebrow: text('partner_eyebrow').notNull(),
  partnerTitle: text('partner_title').notNull(),
  partnerTitleHighlight: text('partner_title_highlight').notNull(),
  partnerPillars: jsonb('partner_pillars').notNull().default([]),

  ctaBadge: text('cta_badge').notNull(),
  ctaTitle: text('cta_title').notNull(),
  ctaTitleHighlight: text('cta_title_highlight').notNull(),
  ctaSubtitle: text('cta_subtitle').notNull(),
  ctaPills: jsonb('cta_pills').notNull().default([]),

  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
