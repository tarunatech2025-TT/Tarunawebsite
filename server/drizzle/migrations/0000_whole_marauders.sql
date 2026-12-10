`CREATE TABLE "admins" (
	"id" serial PRIMARY KEY NOT NULL,
	"username" text NOT NULL,
	"password_hash" text NOT NULL,
	"role" text DEFAULT 'admin' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "admins_username_unique" UNIQUE("username")
);
--> statement-breakpoint
CREATE TABLE "brand_settings" (
	"id" integer PRIMARY KEY DEFAULT 1 NOT NULL,
	"brand_name" text NOT NULL,
	"brand_subtext" text NOT NULL,
	"brand_tagline" text NOT NULL,
	"logo_url" text DEFAULT '',
	"nav_links" jsonb NOT NULL,
	"nav_cta_label" text NOT NULL,
	"nav_cta_href" text NOT NULL,
	"footer_description" text NOT NULL,
	"footer_copyright" text NOT NULL,
	"footer_tagline" text NOT NULL,
	"social_links" jsonb NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "countries" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"flag_code" text NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "home_settings" (
	"id" integer PRIMARY KEY DEFAULT 1 NOT NULL,
	"hero_eyebrow" text NOT NULL,
	"hero_title_line1" text NOT NULL,
	"hero_title_line2" text NOT NULL,
	"hero_title_gradient" text NOT NULL,
	"hero_subtitle_before" text NOT NULL,
	"hero_highlight1" text NOT NULL,
	"hero_subtitle_mid" text NOT NULL,
	"hero_highlight2" text NOT NULL,
	"hero_subtitle_after" text NOT NULL,
	"hero_cta_label" text NOT NULL,
	"hero_cta_href" text NOT NULL,
	"hero_bg_video_url" text NOT NULL,
	"hero_bg_poster_url" text DEFAULT '',
	"hero_bottom_stat1" text NOT NULL,
	"hero_bottom_stat2" text NOT NULL,
	"hero_badge_text" text NOT NULL,
	"about_eyebrow" text NOT NULL,
	"about_title" text NOT NULL,
	"about_title_highlight" text NOT NULL,
	"about_para1" text NOT NULL,
	"about_para2" text NOT NULL,
	"about_cta_label" text NOT NULL,
	"about_cta_href" text NOT NULL,
	"about_features" jsonb NOT NULL,
	"about_card_footer_title" text NOT NULL,
	"about_card_footer_subtitle" text NOT NULL,
	"why_eyebrow" text NOT NULL,
	"why_title" text NOT NULL,
	"why_title_highlight" text NOT NULL,
	"services_eyebrow" text NOT NULL,
	"services_title" text NOT NULL,
	"services_title_highlight" text NOT NULL,
	"services_subtitle" text NOT NULL,
	"stats_eyebrow" text NOT NULL,
	"stats_title" text NOT NULL,
	"stats_title_highlight" text NOT NULL,
	"global_title" text NOT NULL,
	"global_title_highlight" text NOT NULL,
	"global_subtitle" text NOT NULL,
	"partners_eyebrow" text NOT NULL,
	"partners_title" text NOT NULL,
	"partners_subtitle" text NOT NULL,
	"support_eyebrow" text NOT NULL,
	"support_title" text NOT NULL,
	"support_hexagons" jsonb NOT NULL,
	"analytics_title" text NOT NULL,
	"analytics_title_highlight" text NOT NULL,
	"analytics_subtitle" text NOT NULL,
	"total_visitors" integer NOT NULL,
	"testimonials_eyebrow" text NOT NULL,
	"testimonials_title" text NOT NULL,
	"testimonials_title_highlight" text NOT NULL,
	"consult_badge" text NOT NULL,
	"consult_title" text NOT NULL,
	"consult_title_highlight" text NOT NULL,
	"consult_subtitle" text NOT NULL,
	"consult_side_text" text NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "partners" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"logo_url" text DEFAULT '',
	"website_url" text DEFAULT '#',
	"row_group" integer DEFAULT 1 NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "stats" (
	"id" serial PRIMARY KEY NOT NULL,
	"icon" text NOT NULL,
	"value" text NOT NULL,
	"label" text NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "testimonials" (
	"id" serial PRIMARY KEY NOT NULL,
	"quote" text NOT NULL,
	"author_name" text NOT NULL,
	"author_role" text NOT NULL,
	"initials" text NOT NULL,
	"rating" integer DEFAULT 5 NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "visitor_regions" (
	"id" serial PRIMARY KEY NOT NULL,
	"region" text NOT NULL,
	"visitors_count" integer NOT NULL,
	"percentage" integer NOT NULL,
	"color" text DEFAULT '#ec4899' NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "why_choose_items" (
	"id" serial PRIMARY KEY NOT NULL,
	"number_label" text NOT NULL,
	"icon" text NOT NULL,
	"title" text NOT NULL,
	"description" text NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "about_settings" (
	"id" integer PRIMARY KEY DEFAULT 1 NOT NULL,
	"about_hero_bg_video_url" text DEFAULT '',
	"about_hero_eyebrow" text NOT NULL,
	"about_hero_title_line1" text NOT NULL,
	"about_hero_title_gradient" text NOT NULL,
	"about_hero_title_line2" text NOT NULL,
	"about_hero_description" text NOT NULL,
	"about_hero_pills" jsonb NOT NULL,
	"about_hero_cta_label" text NOT NULL,
	"about_transform_eyebrow" text NOT NULL,
	"about_transform_title" text NOT NULL,
	"about_transform_title_highlight" text NOT NULL,
	"about_transform_para1" text NOT NULL,
	"about_transform_para2" text NOT NULL,
	"about_transform_pills" jsonb NOT NULL,
	"about_cta_title" text NOT NULL,
	"about_cta_subtitle" text NOT NULL,
	"about_cta_button_label" text NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "services" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" text DEFAULT '',
	"title" text NOT NULL,
	"subtitle" text DEFAULT 'Professional IT Service — Taruna Technology',
	"description" text NOT NULL,
	"offers" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"icon" text NOT NULL,
	"color" text DEFAULT 'purple' NOT NULL,
	"link" text DEFAULT '#consultation' NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "services_settings" (
	"id" integer PRIMARY KEY DEFAULT 1 NOT NULL,
	"services_hero_bg_video_url" text DEFAULT '',
	"services_hero_badge" text NOT NULL,
	"services_hero_title" text NOT NULL,
	"services_hero_title_highlight" text NOT NULL,
	"services_hero_description" text NOT NULL,
	"services_hero_subnote" text NOT NULL,
	"services_perf_stat1_value" text NOT NULL,
	"services_perf_stat1_label" text NOT NULL,
	"services_perf_stat1_sub" text NOT NULL,
	"services_perf_stat2_value" text NOT NULL,
	"services_perf_stat2_label" text NOT NULL,
	"services_perf_stat2_sub" text NOT NULL,
	"services_perf_roi" text NOT NULL,
	"services_process_badge" text NOT NULL,
	"services_process_title" text NOT NULL,
	"services_process_title_highlight" text NOT NULL,
	"services_process_subtitle" text NOT NULL,
	"services_process_steps" jsonb NOT NULL,
	"services_cta_title" text NOT NULL,
	"services_cta_subtitle" text NOT NULL,
	"services_cta_button_label" text NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "products" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"badge" text DEFAULT '',
	"subtitle" text NOT NULL,
	"description" text NOT NULL,
	"icon" text DEFAULT 'LayoutGrid' NOT NULL,
	"color" text DEFAULT 'purple' NOT NULL,
	"features" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "products_settings" (
	"id" integer PRIMARY KEY DEFAULT 1 NOT NULL,
	"products_hero_bg_video_url" text DEFAULT '',
	"products_hero_badge" text NOT NULL,
	"products_hero_title" text NOT NULL,
	"products_hero_title_highlight" text NOT NULL,
	"products_hero_description" text NOT NULL,
	"products_section_eyebrow" text NOT NULL,
	"products_section_title" text NOT NULL,
	"products_section_title_highlight" text NOT NULL,
	"products_cta_title" text NOT NULL,
	"products_cta_subtitle" text NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "courses" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"badge" text DEFAULT '',
	"description" text NOT NULL,
	"duration" text DEFAULT '3 Months' NOT NULL,
	"level" text DEFAULT 'Beginner Friendly' NOT NULL,
	"icon" text DEFAULT 'Code2' NOT NULL,
	"color" text DEFAULT 'purple' NOT NULL,
	"tags" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"details" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "education_settings" (
	"id" integer PRIMARY KEY DEFAULT 1 NOT NULL,
	"edu_hero_bg_video_url" text DEFAULT '',
	"edu_hero_badge" text NOT NULL,
	"edu_hero_title_line1" text NOT NULL,
	"edu_hero_title_gradient" text NOT NULL,
	"edu_hero_title_line2" text NOT NULL,
	"edu_hero_description" text NOT NULL,
	"edu_hero_subnote" text NOT NULL,
	"edu_section_badge" text NOT NULL,
	"edu_section_title" text NOT NULL,
	"edu_section_title_highlight" text NOT NULL,
	"edu_section_subtitle" text NOT NULL,
	"edu_cta_badge" text NOT NULL,
	"edu_cta_title" text NOT NULL,
	"edu_cta_subtitle" text NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "contact_settings" (
	"id" integer PRIMARY KEY DEFAULT 1 NOT NULL,
	"consult_phone" text NOT NULL,
	"consult_email" text NOT NULL,
	"footer_india_address" text NOT NULL,
	"footer_india_phone" text NOT NULL,
	"footer_usa_address" text NOT NULL,
	"footer_usa_phone" text NOT NULL,
	"contact_map_embed_url" text NOT NULL,
	"contact_map_link_url" text NOT NULL,
	"contact_office_hours" text NOT NULL,
	"terms_of_service" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"privacy_policy" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "consultations" (
	"id" serial PRIMARY KEY NOT NULL,
	"full_name" text NOT NULL,
	"email" text NOT NULL,
	"phone" text DEFAULT '',
	"service" text DEFAULT '',
	"message" text DEFAULT '',
	"status" text DEFAULT 'new' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "demo_requests" (
	"id" serial PRIMARY KEY NOT NULL,
	"product_name" text NOT NULL,
	"full_name" text NOT NULL,
	"email" text NOT NULL,
	"phone" text NOT NULL,
	"company_name" text DEFAULT '',
	"message" text DEFAULT '',
	"status" text DEFAULT 'new' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "blog_posts" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"slug" text NOT NULL,
	"excerpt" text NOT NULL,
	"content" text NOT NULL,
	"cover_image_url" text DEFAULT '',
	"category" text DEFAULT 'Engineering' NOT NULL,
	"tags" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"author_name" text DEFAULT 'Taruna Editorial' NOT NULL,
	"author_role" text DEFAULT 'Engineering Team' NOT NULL,
	"read_time" text DEFAULT '5 min read' NOT NULL,
	"published_at" text DEFAULT '2026-12-01' NOT NULL,
	"is_featured" boolean DEFAULT false NOT NULL,
	"is_published" boolean DEFAULT true NOT NULL,
	"color" text DEFAULT 'purple' NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "blog_posts_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "blog_settings" (
	"id" integer PRIMARY KEY DEFAULT 1 NOT NULL,
	"blog_hero_bg_video_url" text DEFAULT '',
	"blog_hero_badge" text NOT NULL,
	"blog_hero_title" text NOT NULL,
	"blog_hero_title_highlight" text NOT NULL,
	"blog_hero_description" text NOT NULL,
	"blog_featured_eyebrow" text NOT NULL,
	"blog_section_eyebrow" text NOT NULL,
	"blog_section_title" text NOT NULL,
	"blog_section_title_highlight" text NOT NULL,
	"blog_cta_title" text NOT NULL,
	"blog_cta_subtitle" text NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "projects" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"slug" text NOT NULL,
	"client_name" text NOT NULL,
	"client_logo_url" text DEFAULT '',
	"cover_image_url" text DEFAULT '',
	"industry" text DEFAULT 'Enterprise' NOT NULL,
	"summary" text NOT NULL,
	"challenge" text NOT NULL,
	"solution" text NOT NULL,
	"business_impact" text NOT NULL,
	"research_notes" text DEFAULT '',
	"metrics" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"technologies" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"live_url" text DEFAULT '',
	"timeline" text DEFAULT '12 Weeks' NOT NULL,
	"color" text DEFAULT 'purple' NOT NULL,
	"is_featured" boolean DEFAULT false NOT NULL,
	"is_published" boolean DEFAULT true NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"seo_title" text DEFAULT '',
	"seo_description" text DEFAULT '',
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "projects_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "projects_settings" (
	"id" integer PRIMARY KEY DEFAULT 1 NOT NULL,
	"projects_hero_bg_video_url" text DEFAULT '',
	"projects_hero_badge" text NOT NULL,
	"projects_hero_title" text NOT NULL,
	"projects_hero_title_highlight" text NOT NULL,
	"projects_hero_description" text NOT NULL,
	"projects_section_eyebrow" text NOT NULL,
	"projects_section_title" text NOT NULL,
	"projects_section_title_highlight" text NOT NULL,
	"projects_cta_title" text NOT NULL,
	"projects_cta_subtitle" text NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "global_settings" (
	"id" integer PRIMARY KEY DEFAULT 1 NOT NULL,
	"hero_bg_video_url" text DEFAULT '',
	"hero_badge" text NOT NULL,
	"hero_title_1" text NOT NULL,
	"hero_title_highlight" text NOT NULL,
	"hero_title_2" text NOT NULL,
	"hero_desc_1" text NOT NULL,
	"hero_desc_2" text NOT NULL,
	"hero_pills" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"presence_eyebrow" text NOT NULL,
	"presence_title" text NOT NULL,
	"presence_title_highlight" text NOT NULL,
	"presence_subtitle" text NOT NULL,
	"presence_hubs" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"services_eyebrow" text NOT NULL,
	"services_title" text NOT NULL,
	"services_title_highlight" text NOT NULL,
	"services_subtitle" text NOT NULL,
	"global_services" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"standards_eyebrow" text NOT NULL,
	"standards_title" text NOT NULL,
	"standards_title_highlight" text NOT NULL,
	"standards_subtitle" text NOT NULL,
	"global_standards" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"impact_eyebrow" text NOT NULL,
	"impact_title" text NOT NULL,
	"impact_title_highlight" text NOT NULL,
	"impact_stats" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"partner_eyebrow" text NOT NULL,
	"partner_title" text NOT NULL,
	"partner_title_highlight" text NOT NULL,
	"partner_pillars" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"cta_badge" text NOT NULL,
	"cta_title" text NOT NULL,
	"cta_title_highlight" text NOT NULL,
	"cta_subtitle" text NOT NULL,
	"cta_pills" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "career_applications" (
	"id" serial PRIMARY KEY NOT NULL,
	"job_id" integer,
	"job_title" text NOT NULL,
	"full_name" text NOT NULL,
	"email" text NOT NULL,
	"phone" text NOT NULL,
	"experience" text DEFAULT '',
	"portfolio_url" text DEFAULT '',
	"cover_letter" text DEFAULT '',
	"resume_path" text DEFAULT '' NOT NULL,
	"resume_original_name" text DEFAULT '' NOT NULL,
	"resume_size_bytes" integer DEFAULT 0 NOT NULL,
	"resume_compressed_bytes" integer DEFAULT 0 NOT NULL,
	"is_compressed" boolean DEFAULT false NOT NULL,
	"status" text DEFAULT 'new' NOT NULL,
	"reviewed_at" timestamp,
	"resume_expires_at" timestamp,
	"resume_deleted_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "career_jobs" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"department" text DEFAULT 'Engineering' NOT NULL,
	"location" text DEFAULT 'Vadodara / Hybrid' NOT NULL,
	"employment_type" text DEFAULT 'Full-time' NOT NULL,
	"experience" text DEFAULT '1–3 Years' NOT NULL,
	"salary_range" text DEFAULT '',
	"description" text NOT NULL,
	"requirements" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"skills" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
