import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const sections = sqliteTable('site_sections', {
  id: text('id').primaryKey(),
  visible: integer('visible', { mode: 'boolean' }).notNull().default(true),
});

export const blogPosts = sqliteTable('blog_posts', {
  id: text('id').primaryKey(),
  titleEn: text('title_en').notNull(),
  titleFa: text('title_fa').notNull(),
  excerptEn: text('excerpt_en').notNull(),
  excerptFa: text('excerpt_fa').notNull(),
  contentEn: text('content_en').notNull(),
  contentFa: text('content_fa').notNull(),
  categoryEn: text('category_en').notNull(),
  categoryFa: text('category_fa').notNull(),
  authorEn: text('author_en').notNull(),
  authorFa: text('author_fa').notNull(),
  dateEn: text('date_en').notNull(),
  dateFa: text('date_fa').notNull(),
  readTimeEn: text('read_time_en').notNull(),
  readTimeFa: text('read_time_fa').notNull(),
  image: text('image').notNull(),
  createdAt: integer('created_at').notNull(),
});

export const youtubeItems = sqliteTable('youtube_items', {
  id: text('id').primaryKey(),
  titleEn: text('title_en').notNull(),
  titleFa: text('title_fa').notNull(),
  descriptionEn: text('description_en').notNull(),
  descriptionFa: text('description_fa').notNull(),
  url: text('url').notNull(),
  coverVideoId: text('cover_video_id'),
  videoCount: text('video_count'),
  videoCountFa: text('video_count_fa'),
  createdAt: integer('created_at').notNull(),
});

export const consultationBookings = sqliteTable('consultation_bookings', {
  id: text('id').primaryKey(),
  planId: text('plan_id').notNull(),
  planName: text('plan_name').notNull(),
  date: text('date').notNull(),
  timeSlot: text('time_slot').notNull(),
  clientName: text('client_name').notNull(),
  clientEmail: text('client_email').notNull(),
  notes: text('notes').notNull().default(''),
  status: text('status').$type<'pending' | 'confirmed' | 'cancelled'>().notNull().default('pending'),
  createdAt: integer('created_at').notNull(),
});

export const adminSessions = sqliteTable('admin_sessions', {
  tokenHash: text('token_hash').primaryKey(),
  expiresAt: integer('expires_at').notNull(),
  createdAt: integer('created_at').notNull(),
});

export const adminLoginAttempts = sqliteTable('admin_login_attempts', {
  ipHash: text('ip_hash').primaryKey(),
  attempts: integer('attempts').notNull(),
  windowStartedAt: integer('window_started_at').notNull(),
});

export const appSettings = sqliteTable('app_settings', {
  key: text('key').primaryKey(),
  value: text('value').notNull(),
});
