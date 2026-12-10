CREATE TABLE "career_settings" (
	"id" integer PRIMARY KEY DEFAULT 1 NOT NULL,
	"careers_hero_bg_video_url" text DEFAULT '',
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "home_settings" ADD COLUMN "tech_stack" jsonb DEFAULT '[]'::jsonb NOT NULL;