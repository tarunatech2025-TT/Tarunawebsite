import { integer, jsonb, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const educationSettings = pgTable('education_settings', {
  id: integer('id').primaryKey().default(1),
  eduHeroBgVideoUrl: text('edu_hero_bg_video_url').default(''),
  eduHeroBadge: text('edu_hero_badge').notNull(),
  eduHeroTitleLine1: text('edu_hero_title_line1').notNull(),
  eduHeroTitleGradient: text('edu_hero_title_gradient').notNull(),
  eduHeroTitleLine2: text('edu_hero_title_line2').notNull(),
  eduHeroDescription: text('edu_hero_description').notNull(),
  eduHeroSubnote: text('edu_hero_subnote').notNull(),
  eduSectionBadge: text('edu_section_badge').notNull(),
  eduSectionTitle: text('edu_section_title').notNull(),
  eduSectionTitleHighlight: text('edu_section_title_highlight').notNull(),
  eduSectionSubtitle: text('edu_section_subtitle').notNull(),
  eduCtaBadge: text('edu_cta_badge').notNull(),
  eduCtaTitle: text('edu_cta_title').notNull(),
  eduCtaSubtitle: text('edu_cta_subtitle').notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const courses = pgTable('courses', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  badge: text('badge').default(''),
  description: text('description').notNull(),
  duration: text('duration').notNull().default('3 Months'),
  level: text('level').notNull().default('Beginner Friendly'),
  icon: text('icon').notNull().default('Code2'),
  color: text('color').notNull().default('purple'),
  tags: jsonb('tags').notNull().default([]),
  details: jsonb('details').notNull().default({}),
  sortOrder: integer('sort_order').notNull().default(0),
});
