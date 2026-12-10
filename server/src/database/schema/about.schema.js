import { integer, jsonb, pgTable, text, timestamp } from 'drizzle-orm/pg-core';

export const aboutSettings = pgTable('about_settings', {
  id: integer('id').primaryKey().default(1),
  aboutHeroBgVideoUrl: text('about_hero_bg_video_url').default(''),
  aboutHeroEyebrow: text('about_hero_eyebrow').notNull(),
  aboutHeroTitleLine1: text('about_hero_title_line1').notNull(),
  aboutHeroTitleGradient: text('about_hero_title_gradient').notNull(),
  aboutHeroTitleLine2: text('about_hero_title_line2').notNull(),
  aboutHeroDescription: text('about_hero_description').notNull(),
  aboutHeroPills: jsonb('about_hero_pills').notNull(),
  aboutHeroCtaLabel: text('about_hero_cta_label').notNull(),
  aboutTransformEyebrow: text('about_transform_eyebrow').notNull(),
  aboutTransformTitle: text('about_transform_title').notNull(),
  aboutTransformTitleHighlight: text('about_transform_title_highlight').notNull(),
  aboutTransformPara1: text('about_transform_para1').notNull(),
  aboutTransformPara2: text('about_transform_para2').notNull(),
  aboutTransformPills: jsonb('about_transform_pills').notNull(),
  aboutCtaTitle: text('about_cta_title').notNull(),
  aboutCtaSubtitle: text('about_cta_subtitle').notNull(),
  aboutCtaButtonLabel: text('about_cta_button_label').notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
