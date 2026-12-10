import { integer, jsonb, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const homeSettings = pgTable('home_settings', {
  id: integer('id').primaryKey().default(1),
  heroEyebrow: text('hero_eyebrow').notNull(),
  heroTitleLine1: text('hero_title_line1').notNull(),
  heroTitleLine2: text('hero_title_line2').notNull(),
  heroTitleGradient: text('hero_title_gradient').notNull(),
  heroSubtitleBefore: text('hero_subtitle_before').notNull(),
  heroHighlight1: text('hero_highlight1').notNull(),
  heroSubtitleMid: text('hero_subtitle_mid').notNull(),
  heroHighlight2: text('hero_highlight2').notNull(),
  heroSubtitleAfter: text('hero_subtitle_after').notNull(),
  heroCtaLabel: text('hero_cta_label').notNull(),
  heroCtaHref: text('hero_cta_href').notNull(),
  heroBgVideoUrl: text('hero_bg_video_url').notNull(),
  heroBgPosterUrl: text('hero_bg_poster_url').default(''),
  heroBottomStat1: text('hero_bottom_stat1').notNull(),
  heroBottomStat2: text('hero_bottom_stat2').notNull(),
  heroBadgeText: text('hero_badge_text').notNull(),
  techStack: jsonb('tech_stack').notNull().default([]),

  aboutEyebrow: text('about_eyebrow').notNull(),
  aboutTitle: text('about_title').notNull(),
  aboutTitleHighlight: text('about_title_highlight').notNull(),
  aboutPara1: text('about_para1').notNull(),
  aboutPara2: text('about_para2').notNull(),
  aboutCtaLabel: text('about_cta_label').notNull(),
  aboutCtaHref: text('about_cta_href').notNull(),
  aboutFeatures: jsonb('about_features').notNull(),
  aboutCardFooterTitle: text('about_card_footer_title').notNull(),
  aboutCardFooterSubtitle: text('about_card_footer_subtitle').notNull(),

  whyEyebrow: text('why_eyebrow').notNull(),
  whyTitle: text('why_title').notNull(),
  whyTitleHighlight: text('why_title_highlight').notNull(),

  servicesEyebrow: text('services_eyebrow').notNull(),
  servicesTitle: text('services_title').notNull(),
  servicesTitleHighlight: text('services_title_highlight').notNull(),
  servicesSubtitle: text('services_subtitle').notNull(),

  statsEyebrow: text('stats_eyebrow').notNull(),
  statsTitle: text('stats_title').notNull(),
  statsTitleHighlight: text('stats_title_highlight').notNull(),

  globalTitle: text('global_title').notNull(),
  globalTitleHighlight: text('global_title_highlight').notNull(),
  globalSubtitle: text('global_subtitle').notNull(),

  partnersEyebrow: text('partners_eyebrow').notNull(),
  partnersTitle: text('partners_title').notNull(),
  partnersSubtitle: text('partners_subtitle').notNull(),

  supportEyebrow: text('support_eyebrow').notNull(),
  supportTitle: text('support_title').notNull(),
  supportHexagons: jsonb('support_hexagons').notNull(),

  analyticsTitle: text('analytics_title').notNull(),
  analyticsTitleHighlight: text('analytics_title_highlight').notNull(),
  analyticsSubtitle: text('analytics_subtitle').notNull(),
  totalVisitors: integer('total_visitors').notNull(),

  testimonialsEyebrow: text('testimonials_eyebrow').notNull(),
  testimonialsTitle: text('testimonials_title').notNull(),
  testimonialsTitleHighlight: text('testimonials_title_highlight').notNull(),

  consultBadge: text('consult_badge').notNull(),
  consultTitle: text('consult_title').notNull(),
  consultTitleHighlight: text('consult_title_highlight').notNull(),
  consultSubtitle: text('consult_subtitle').notNull(),
  consultSideText: text('consult_side_text').notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const whyChooseItems = pgTable('why_choose_items', {
  id: serial('id').primaryKey(),
  numberLabel: text('number_label').notNull(),
  icon: text('icon').notNull(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  sortOrder: integer('sort_order').notNull().default(0),
});

export const stats = pgTable('stats', {
  id: serial('id').primaryKey(),
  icon: text('icon').notNull(),
  value: text('value').notNull(),
  label: text('label').notNull(),
  sortOrder: integer('sort_order').notNull().default(0),
});

export const countries = pgTable('countries', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  flagCode: text('flag_code').notNull(),
  sortOrder: integer('sort_order').notNull().default(0),
});

export const partners = pgTable('partners', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  logoUrl: text('logo_url').default(''),
  websiteUrl: text('website_url').default('#'),
  rowGroup: integer('row_group').notNull().default(1),
  sortOrder: integer('sort_order').notNull().default(0),
});

export const visitorRegions = pgTable('visitor_regions', {
  id: serial('id').primaryKey(),
  region: text('region').notNull(),
  visitorsCount: integer('visitors_count').notNull(),
  percentage: integer('percentage').notNull(),
  color: text('color').notNull().default('#ec4899'),
  sortOrder: integer('sort_order').notNull().default(0),
});

export const testimonials = pgTable('testimonials', {
  id: serial('id').primaryKey(),
  quote: text('quote').notNull(),
  authorName: text('author_name').notNull(),
  authorRole: text('author_role').notNull(),
  initials: text('initials').notNull(),
  rating: integer('rating').notNull().default(5),
  sortOrder: integer('sort_order').notNull().default(0),
});
