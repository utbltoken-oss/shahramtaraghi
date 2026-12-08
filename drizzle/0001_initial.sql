CREATE TABLE IF NOT EXISTS site_sections (
  id TEXT PRIMARY KEY NOT NULL,
  visible INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS blog_posts (
  id TEXT PRIMARY KEY NOT NULL,
  title_en TEXT NOT NULL,
  title_fa TEXT NOT NULL,
  excerpt_en TEXT NOT NULL,
  excerpt_fa TEXT NOT NULL,
  content_en TEXT NOT NULL,
  content_fa TEXT NOT NULL,
  category_en TEXT NOT NULL,
  category_fa TEXT NOT NULL,
  author_en TEXT NOT NULL,
  author_fa TEXT NOT NULL,
  date_en TEXT NOT NULL,
  date_fa TEXT NOT NULL,
  read_time_en TEXT NOT NULL,
  read_time_fa TEXT NOT NULL,
  image TEXT NOT NULL,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS youtube_items (
  id TEXT PRIMARY KEY NOT NULL,
  title_en TEXT NOT NULL,
  title_fa TEXT NOT NULL,
  description_en TEXT NOT NULL,
  description_fa TEXT NOT NULL,
  url TEXT NOT NULL,
  cover_video_id TEXT,
  video_count TEXT,
  video_count_fa TEXT,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS admin_sessions (
  token_hash TEXT PRIMARY KEY NOT NULL,
  expires_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS admin_login_attempts (
  ip_hash TEXT PRIMARY KEY NOT NULL,
  attempts INTEGER NOT NULL,
  window_started_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS app_settings (
  key TEXT PRIMARY KEY NOT NULL,
  value TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS admin_sessions_expiry_idx ON admin_sessions (expires_at);
CREATE INDEX IF NOT EXISTS blog_posts_created_idx ON blog_posts (created_at DESC);
CREATE INDEX IF NOT EXISTS youtube_items_created_idx ON youtube_items (created_at DESC);
