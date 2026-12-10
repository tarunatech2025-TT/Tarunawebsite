import { boolean, integer, jsonb, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const careerSettings = pgTable('career_settings', {
  id: integer('id').primaryKey().default(1),
  careersHeroBgVideoUrl: text('careers_hero_bg_video_url').default(''),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const careerJobs = pgTable('career_jobs', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  department: text('department').notNull().default('Engineering'),
  location: text('location').notNull().default('Vadodara / Hybrid'),
  employmentType: text('employment_type').notNull().default('Full-time'),
  experience: text('experience').notNull().default('1–3 Years'),
  salaryRange: text('salary_range').default(''),
  description: text('description').notNull(),
  requirements: jsonb('requirements').notNull().default([]),
  skills: jsonb('skills').notNull().default([]),
  isActive: boolean('is_active').notNull().default(true),
  sortOrder: integer('sort_order').notNull().default(0),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const careerApplications = pgTable('career_applications', {
  id: serial('id').primaryKey(),
  jobId: integer('job_id'),
  jobTitle: text('job_title').notNull(),
  fullName: text('full_name').notNull(),
  email: text('email').notNull(),
  phone: text('phone').notNull(),
  experience: text('experience').default(''),
  portfolioUrl: text('portfolio_url').default(''),
  coverLetter: text('cover_letter').default(''),
  resumePath: text('resume_path').notNull().default(''),
  resumeOriginalName: text('resume_original_name').notNull().default(''),
  resumeSizeBytes: integer('resume_size_bytes').notNull().default(0),
  resumeCompressedBytes: integer('resume_compressed_bytes').notNull().default(0),
  isCompressed: boolean('is_compressed').notNull().default(false),
  status: text('status').notNull().default('new'),
  reviewedAt: timestamp('reviewed_at'),
  resumeExpiresAt: timestamp('resume_expires_at'),
  resumeDeletedAt: timestamp('resume_deleted_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
