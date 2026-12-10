import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const consultations = pgTable('consultations', {
  id: serial('id').primaryKey(),
  fullName: text('full_name').notNull(),
  email: text('email').notNull(),
  phone: text('phone').default(''),
  service: text('service').default(''),
  message: text('message').default(''),
  status: text('status').notNull().default('new'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const demoRequests = pgTable('demo_requests', {
  id: serial('id').primaryKey(),
  productName: text('product_name').notNull(),
  fullName: text('full_name').notNull(),
  email: text('email').notNull(),
  phone: text('phone').notNull(),
  companyName: text('company_name').default(''),
  message: text('message').default(''),
  status: text('status').notNull().default('new'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
