import { drizzle } from 'drizzle-orm/d1';
import { and, desc, eq, gt, lte, ne } from 'drizzle-orm';
import { deleteCookie, getCookie, setCookie } from 'hono/cookie';
import { Hono, MiddlewareHandler } from 'hono';
import { secureHeaders } from 'hono/secure-headers';
import { consultationPlansList, consultationPlansListFa } from '../src/data';
import { defaultSiteContent, sectionIds } from '../src/siteContent';
import { BookingSession, ManagedBlogPost, SectionId, SiteContent, YoutubeItem } from '../src/types';
import {
  adminLoginAttempts,
  adminSessions,
  appSettings,
  blogPosts,
  consultationBookings,
  sections,
  youtubeItems,
} from './db/schema';

type Bindings = {
  DB: D1Database;
  IMAGES: R2Bucket;
  ASSETS: Fetcher;
  ADMIN_USERNAME: string;
  ADMIN_PASSWORD: string;
};

type AppEnvironment = { Bindings: Bindings };
const app = new Hono<AppEnvironment>();
const sessionCookieName = 'admin_session';
const sessionLifetimeMs = 12 * 60 * 60 * 1000;
const seedSetting = 'initial_content_seed_v1';
const textEncoder = new TextEncoder();
const consultationTimeSlots = new Set(['09:00', '11:00', '14:00', '16:00', '19:00']);
const consultationPlans = [...consultationPlansList, ...consultationPlansListFa];

app.use('*', secureHeaders());

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isText(value: unknown, maximumLength = 10000): value is string {
  return typeof value === 'string' && value.trim().length > 0 && value.length <= maximumLength;
}

function isImageSource(value: unknown): value is string {
  if (typeof value !== 'string' || value.length > 7_000_000) return false;
  return /^https:\/\/\S+$/i.test(value)
    || /^\/api\/images\/images\/[0-9a-f-]+\.(?:jpg|png|webp|gif)$/i.test(value);
}

function isYoutubeUrl(value: unknown): value is string {
  if (typeof value !== 'string' || value.length > 500) return false;
  try {
    const url = new URL(value);
    if (!['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be'].includes(url.hostname)) return false;
    if (url.hostname === 'youtu.be') return /^[\w-]{11}$/.test(url.pathname.slice(1));
    if (url.pathname === '/watch') return /^[\w-]{11}$/.test(url.searchParams.get('v') ?? '');
    if (url.pathname === '/playlist') return /^[\w-]+$/.test(url.searchParams.get('list') ?? '');
    return /^\/(?:shorts|embed)\/[\w-]{11}$/.test(url.pathname);
  } catch {
    return false;
  }
}

function validateBlogPost(value: unknown): Omit<ManagedBlogPost, 'id'> | null {
  if (!isRecord(value)) return null;
  const textFields = [
    'titleEn', 'titleFa', 'excerptEn', 'excerptFa', 'contentEn', 'contentFa',
    'categoryEn', 'categoryFa', 'authorEn', 'authorFa', 'dateEn', 'dateFa',
    'readTimeEn', 'readTimeFa',
  ] as const;
  if (!textFields.every((field) => isText(value[field], field.startsWith('content') ? 20000 : 500))) return null;
  if (!isImageSource(value.image)) return null;
  return {
    titleEn: (value.titleEn as string).trim(),
    titleFa: (value.titleFa as string).trim(),
    excerptEn: (value.excerptEn as string).trim(),
    excerptFa: (value.excerptFa as string).trim(),
    contentEn: (value.contentEn as string).trim(),
    contentFa: (value.contentFa as string).trim(),
    categoryEn: (value.categoryEn as string).trim(),
    categoryFa: (value.categoryFa as string).trim(),
    authorEn: (value.authorEn as string).trim(),
    authorFa: (value.authorFa as string).trim(),
    dateEn: (value.dateEn as string).trim(),
    dateFa: (value.dateFa as string).trim(),
    readTimeEn: (value.readTimeEn as string).trim(),
    readTimeFa: (value.readTimeFa as string).trim(),
    image: value.image,
  };
}

function validateYoutubeItem(value: unknown): Omit<YoutubeItem, 'id' | 'coverVideoId' | 'videoCount' | 'videoCountFa'> | null {
  if (!isRecord(value)
    || !isText(value.titleEn, 200)
    || !isText(value.titleFa, 200)
    || !isText(value.descriptionEn, 1000)
    || !isText(value.descriptionFa, 1000)
    || !isYoutubeUrl(value.url)) return null;

  return {
    titleEn: value.titleEn.trim(),
    titleFa: value.titleFa.trim(),
    descriptionEn: value.descriptionEn.trim(),
    descriptionFa: value.descriptionFa.trim(),
    url: value.url,
  };
}

function isValidConsultationDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const maximumDate = today.getTime() + 90 * 24 * 60 * 60 * 1000;
  return !Number.isNaN(date.getTime())
    && date.toISOString().slice(0, 10) === value
    && date.getTime() > today.getTime()
    && date.getTime() <= maximumDate
    && date.getUTCDay() !== 0
    && date.getUTCDay() !== 6;
}

async function hashText(value: string): Promise<Uint8Array> {
  return new Uint8Array(await crypto.subtle.digest('SHA-256', textEncoder.encode(value)));
}

async function constantTimeMatch(candidate: string, expected: string): Promise<boolean> {
  const [candidateHash, expectedHash] = await Promise.all([hashText(candidate), hashText(expected)]);
  let difference = 0;
  for (let index = 0; index < candidateHash.length; index += 1) {
    difference |= candidateHash[index] ^ expectedHash[index];
  }
  return difference === 0;
}

function randomToken(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

async function ensureInitialContent(env: Bindings): Promise<void> {
  const db = drizzle(env.DB);
  const seeded = await db.select({ key: appSettings.key })
    .from(appSettings)
    .where(eq(appSettings.key, seedSetting))
    .get();
  if (seeded) return;

  const statements = [
    ...sectionIds.map((id) => env.DB.prepare(
      'INSERT OR IGNORE INTO site_sections (id, visible) VALUES (?, ?)',
    ).bind(id, 1)),
    ...defaultSiteContent.blogPosts.map((post, index) => env.DB.prepare(
      `INSERT OR IGNORE INTO blog_posts
        (id, title_en, title_fa, excerpt_en, excerpt_fa, content_en, content_fa,
         category_en, category_fa, author_en, author_fa, date_en, date_fa,
         read_time_en, read_time_fa, image, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    ).bind(
      post.id, post.titleEn, post.titleFa, post.excerptEn, post.excerptFa,
      post.contentEn, post.contentFa, post.categoryEn, post.categoryFa,
      post.authorEn, post.authorFa, post.dateEn, post.dateFa, post.readTimeEn,
      post.readTimeFa, post.image, Date.now() - index,
    )),
    ...defaultSiteContent.youtubeItems.map((item, index) => env.DB.prepare(
      `INSERT OR IGNORE INTO youtube_items
        (id, title_en, title_fa, description_en, description_fa, url,
         cover_video_id, video_count, video_count_fa, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    ).bind(
      item.id, item.titleEn, item.titleFa, item.descriptionEn, item.descriptionFa,
      item.url, item.coverVideoId ?? null, item.videoCount ?? null,
      item.videoCountFa ?? null, Date.now() - index,
    )),
    env.DB.prepare('INSERT OR IGNORE INTO app_settings (key, value) VALUES (?, ?)').bind(seedSetting, 'done'),
  ];

  await env.DB.batch(statements);
}

async function getSiteContent(env: Bindings): Promise<SiteContent> {
  await ensureInitialContent(env);
  const db = drizzle(env.DB);
  const [sectionRows, postRows, youtubeRows] = await Promise.all([
    db.select().from(sections),
    db.select().from(blogPosts).orderBy(desc(blogPosts.createdAt)),
    db.select().from(youtubeItems).orderBy(desc(youtubeItems.createdAt)),
  ]);
  const sectionVisibility = Object.fromEntries(
    sectionRows.map((section) => [section.id, section.visible]),
  ) as Record<SectionId, boolean>;

  for (const id of sectionIds) {
    if (typeof sectionVisibility[id] !== 'boolean') sectionVisibility[id] = true;
  }

  return {
    sectionVisibility,
    blogPosts: postRows.map(({ createdAt: _createdAt, ...post }) => post),
    youtubeItems: youtubeRows.map(({ createdAt: _createdAt, ...item }) => ({
      ...item,
      coverVideoId: item.coverVideoId ?? undefined,
      videoCount: item.videoCount ?? undefined,
      videoCountFa: item.videoCountFa ?? undefined,
    })),
  };
}

const requireAdmin: MiddlewareHandler<AppEnvironment> = async (c, next) => {
  const token = getCookie(c, sessionCookieName);
  if (!token) return c.json({ error: 'برای ادامه وارد پنل مدیریت شوید.' }, 401);

  const tokenHash = Array.from(await hashText(token), (byte) => byte.toString(16).padStart(2, '0')).join('');
  const db = drizzle(c.env.DB);
  const session = await db.select({ tokenHash: adminSessions.tokenHash })
    .from(adminSessions)
    .where(and(eq(adminSessions.tokenHash, tokenHash), gt(adminSessions.expiresAt, Date.now())))
    .get();
  if (!session) {
    deleteCookie(c, sessionCookieName, { path: '/' });
    return c.json({ error: 'نشست ورود منقضی شده است. دوباره وارد شوید.' }, 401);
  }
  await next();
};

const requireCsrf: MiddlewareHandler<AppEnvironment> = async (c, next) => {
  if (c.req.header('X-Admin-Request') !== '1') {
    return c.json({ error: 'درخواست مدیریت معتبر نیست.' }, 403);
  }
  await next();
};

app.post('/api/admin/login', async (c) => {
  if (!c.env.ADMIN_USERNAME || !c.env.ADMIN_PASSWORD) {
    return c.json({ error: 'نام کاربری و رمز عبور مدیریت در تنظیمات Cloudflare ثبت نشده‌اند.' }, 503);
  }

  let body: unknown;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: 'اطلاعات ورود نامعتبر است.' }, 400);
  }
  const username = isRecord(body) && typeof body.username === 'string' ? body.username : '';
  const password = isRecord(body) && typeof body.password === 'string' ? body.password : '';
  const now = Date.now();
  const clientIp = c.req.header('cf-connecting-ip') ?? 'unknown';
  const ipHash = Array.from(await hashText(clientIp), (byte) => byte.toString(16).padStart(2, '0')).join('');
  const db = drizzle(c.env.DB);
  const attempts = await db.select().from(adminLoginAttempts)
    .where(eq(adminLoginAttempts.ipHash, ipHash))
    .get();
  if (attempts && now - attempts.windowStartedAt < 60_000 && attempts.attempts >= 5) {
    return c.json({ error: 'تعداد تلاش‌ها زیاد است. یک دقیقه دیگر دوباره تلاش کنید.' }, 429);
  }

  const [usernameMatches, passwordMatches] = await Promise.all([
    constantTimeMatch(username, c.env.ADMIN_USERNAME),
    constantTimeMatch(password, c.env.ADMIN_PASSWORD),
  ]);
  if (!usernameMatches || !passwordMatches) {
    const sameWindow = Boolean(attempts && now - attempts.windowStartedAt < 60_000);
    const nextAttempts = sameWindow && attempts ? attempts.attempts + 1 : 1;
    const windowStartedAt = sameWindow && attempts ? attempts.windowStartedAt : now;
    await db.insert(adminLoginAttempts).values({
      ipHash,
      attempts: nextAttempts,
      windowStartedAt,
    }).onConflictDoUpdate({
      target: adminLoginAttempts.ipHash,
      set: { attempts: nextAttempts, windowStartedAt },
    });
    return c.json({ error: 'نام کاربری یا رمز عبور نادرست است.' }, 401);
  }

  await db.delete(adminLoginAttempts).where(eq(adminLoginAttempts.ipHash, ipHash));
  await db.delete(adminSessions).where(lte(adminSessions.expiresAt, now));
  const token = randomToken();
  const tokenHash = Array.from(await hashText(token), (byte) => byte.toString(16).padStart(2, '0')).join('');
  await db.insert(adminSessions).values({
    tokenHash,
    createdAt: now,
    expiresAt: now + sessionLifetimeMs,
  });
  setCookie(c, sessionCookieName, token, {
    httpOnly: true,
    secure: new URL(c.req.url).protocol === 'https:',
    sameSite: 'Strict',
    path: '/',
    maxAge: sessionLifetimeMs / 1000,
  });
  return c.json({ authenticated: true });
});

app.get('/api/admin/session', requireAdmin, (c) => c.json({ authenticated: true }));

app.post('/api/admin/logout', requireAdmin, requireCsrf, async (c) => {
  const token = getCookie(c, sessionCookieName);
  if (token) {
    const tokenHash = Array.from(await hashText(token), (byte) => byte.toString(16).padStart(2, '0')).join('');
    await drizzle(c.env.DB).delete(adminSessions).where(eq(adminSessions.tokenHash, tokenHash));
  }
  deleteCookie(c, sessionCookieName, { path: '/' });
  return c.body(null, 204);
});

app.get('/api/public/content', async (c) => c.json(await getSiteContent(c.env)));
app.get('/api/admin/content', requireAdmin, async (c) => c.json(await getSiteContent(c.env)));

app.get('/api/public/availability/:date', async (c) => {
  const date = c.req.param('date');
  if (!isValidConsultationDate(date)) {
    return c.json({ error: 'تاریخ انتخابی معتبر نیست.' }, 400);
  }
  const booked = await drizzle(c.env.DB).select({ timeSlot: consultationBookings.timeSlot })
    .from(consultationBookings)
    .where(and(eq(consultationBookings.date, date), ne(consultationBookings.status, 'cancelled')));
  return c.json({ bookedSlots: booked.map((entry) => entry.timeSlot) });
});

app.post('/api/public/bookings', async (c) => {
  let body: unknown;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: 'اطلاعات رزرو معتبر نیست.' }, 400);
  }
  if (!isRecord(body)
    || !isValidConsultationDate(body.date)
    || typeof body.timeSlot !== 'string'
    || !consultationTimeSlots.has(body.timeSlot)
    || typeof body.planId !== 'string'
    || !consultationPlans.some((plan) => plan.id === body.planId)
    || (body.language !== 'fa' && body.language !== 'en')
    || !isText(body.clientName, 120)
    || typeof body.clientEmail !== 'string'
    || body.clientEmail.length > 254
    || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.clientEmail)
    || (body.notes !== undefined && (typeof body.notes !== 'string' || body.notes.length > 2000))) {
    return c.json({ error: 'تاریخ، ساعت، طرح یا اطلاعات تماس معتبر نیست.' }, 400);
  }

  const localizedPlans = body.language === 'fa' ? consultationPlansListFa : consultationPlansList;
  const plan = localizedPlans.find((candidate) => candidate.id === body.planId);
  if (!plan) return c.json({ error: 'طرح انتخاب‌شده پیدا نشد.' }, 400);

  const booking: BookingSession = {
    id: crypto.randomUUID(),
    planId: body.planId,
    planName: plan.name,
    date: body.date,
    timeSlot: body.timeSlot,
    clientName: body.clientName.trim(),
    clientEmail: body.clientEmail.trim().toLowerCase(),
    notes: typeof body.notes === 'string' ? body.notes.trim() : '',
    status: 'pending',
    createdAt: Date.now(),
  };
  const result = await c.env.DB.prepare(
    `INSERT INTO consultation_bookings
      (id, plan_id, plan_name, date, time_slot, client_name, client_email, notes, status, created_at)
     SELECT ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?
     WHERE NOT EXISTS (
       SELECT 1 FROM consultation_bookings
       WHERE date = ? AND time_slot = ? AND status IN ('pending', 'confirmed')
     )`,
  ).bind(
    booking.id,
    booking.planId,
    booking.planName,
    booking.date,
    booking.timeSlot,
    booking.clientName,
    booking.clientEmail,
    booking.notes,
    booking.createdAt,
    booking.date,
    booking.timeSlot,
  ).run();
  if (!result.meta.changes) {
    return c.json({ error: 'این ساعت به‌تازگی رزرو شده است. لطفاً زمان دیگری انتخاب کنید.' }, 409);
  }
  return c.json(booking, 201);
});

app.get('/api/admin/bookings', requireAdmin, async (c) => {
  const bookings = await drizzle(c.env.DB).select().from(consultationBookings)
    .orderBy(desc(consultationBookings.date), desc(consultationBookings.timeSlot));
  return c.json(bookings);
});

app.patch('/api/admin/bookings/:id', requireAdmin, requireCsrf, async (c) => {
  let body: unknown;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: 'وضعیت رزرو معتبر نیست.' }, 400);
  }
  const status = isRecord(body) ? body.status : null;
  if (status !== 'pending' && status !== 'confirmed' && status !== 'cancelled') {
    return c.json({ error: 'وضعیت رزرو معتبر نیست.' }, 400);
  }
  const [booking] = await drizzle(c.env.DB).update(consultationBookings)
    .set({ status })
    .where(eq(consultationBookings.id, c.req.param('id')))
    .returning();
  if (!booking) return c.json({ error: 'رزرو پیدا نشد.' }, 404);
  return c.json(booking);
});

app.patch('/api/admin/sections', requireAdmin, requireCsrf, async (c) => {
  let body: unknown;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: 'تنظیمات نمایش بخش‌ها معتبر نیست.' }, 400);
  }
  const visibility = isRecord(body) ? body.sectionVisibility : null;
  if (!isRecord(visibility) || !sectionIds.every((id) => typeof visibility[id] === 'boolean')) {
    return c.json({ error: 'تنظیمات نمایش بخش‌ها معتبر نیست.' }, 400);
  }
  const statements = sectionIds.map((id) => c.env.DB.prepare(
    'INSERT INTO site_sections (id, visible) VALUES (?, ?) ON CONFLICT(id) DO UPDATE SET visible = excluded.visible',
  ).bind(id, visibility[id] ? 1 : 0));
  await c.env.DB.batch(statements);
  return c.json(await getSiteContent(c.env));
});

app.post('/api/admin/images', requireAdmin, requireCsrf, async (c) => {
  const form = await c.req.formData();
  const file = form.get('file');
  if (!(file instanceof File) || file.size <= 0 || file.size > 5 * 1024 * 1024) {
    return c.json({ error: 'انتخاب تصویر تا حجم ۵ مگابایت الزامی است.' }, 400);
  }
  const extensions: Record<string, string> = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
    'image/gif': 'gif',
  };
  const extension = extensions[file.type];
  if (!extension) return c.json({ error: 'فرمت تصویر باید JPEG، PNG، WebP یا GIF باشد.' }, 400);

  const key = `images/${crypto.randomUUID()}.${extension}`;
  await c.env.IMAGES.put(key, file.stream(), {
    httpMetadata: { contentType: file.type, cacheControl: 'public, max-age=31536000, immutable' },
  });
  return c.json({ image: `/api/images/${key}` }, 201);
});

app.get('/api/images/*', async (c) => {
  const key = c.req.param('*');
  if (!/^images\/[0-9a-f-]+\.(?:jpg|png|webp|gif)$/i.test(key)) {
    return c.json({ error: 'تصویر پیدا نشد.' }, 404);
  }
  const object = await c.env.IMAGES.get(key);
  if (!object) return c.json({ error: 'تصویر پیدا نشد.' }, 404);
  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set('ETag', object.httpEtag);
  headers.set('X-Content-Type-Options', 'nosniff');
  return new Response(object.body, { headers });
});

app.post('/api/admin/blog', requireAdmin, requireCsrf, async (c) => {
  let body: unknown;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: 'اطلاعات مقاله نامعتبر است.' }, 400);
  }
  const post = validateBlogPost(body);
  if (!post) return c.json({ error: 'اطلاعات مقاله کامل نیست یا تصویر معتبر نیست.' }, 400);
  const created = { ...post, id: crypto.randomUUID() };
  await drizzle(c.env.DB).insert(blogPosts).values({ ...created, createdAt: Date.now() });
  return c.json(created, 201);
});

app.put('/api/admin/blog/:id', requireAdmin, requireCsrf, async (c) => {
  let body: unknown;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: 'اطلاعات مقاله نامعتبر است.' }, 400);
  }
  const post = validateBlogPost(body);
  if (!post) return c.json({ error: 'اطلاعات مقاله کامل نیست یا تصویر معتبر نیست.' }, 400);
  const [updated] = await drizzle(c.env.DB).update(blogPosts).set(post)
    .where(eq(blogPosts.id, c.req.param('id')))
    .returning({ id: blogPosts.id });
  if (!updated) return c.json({ error: 'مقاله پیدا نشد.' }, 404);
  return c.json({ ...post, id: updated.id });
});

app.delete('/api/admin/blog/:id', requireAdmin, requireCsrf, async (c) => {
  const [deleted] = await drizzle(c.env.DB).delete(blogPosts)
    .where(eq(blogPosts.id, c.req.param('id')))
    .returning({ id: blogPosts.id });
  if (!deleted) return c.json({ error: 'مقاله پیدا نشد.' }, 404);
  return c.body(null, 204);
});

app.post('/api/admin/youtube', requireAdmin, requireCsrf, async (c) => {
  let body: unknown;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: 'اطلاعات ویدیو نامعتبر است.' }, 400);
  }
  const item = validateYoutubeItem(body);
  if (!item) return c.json({ error: 'لینک و اطلاعات ویدیوی یوتیوب معتبر نیست.' }, 400);
  const created: YoutubeItem = { ...item, id: crypto.randomUUID() };
  await drizzle(c.env.DB).insert(youtubeItems).values({ ...created, createdAt: Date.now() });
  return c.json(created, 201);
});

app.delete('/api/admin/youtube/:id', requireAdmin, requireCsrf, async (c) => {
  const [deleted] = await drizzle(c.env.DB).delete(youtubeItems)
    .where(eq(youtubeItems.id, c.req.param('id')))
    .returning({ id: youtubeItems.id });
  if (!deleted) return c.json({ error: 'ویدیو یا پلی‌لیست پیدا نشد.' }, 404);
  return c.body(null, 204);
});

app.all('/api/*', (c) => c.json({ error: 'مسیر API پیدا نشد.' }, 404));
app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw));

app.onError((error, c) => {
  console.error(error);
  return c.json({ error: 'درخواست انجام نشد. گزارش‌های Cloudflare را بررسی کنید.' }, 500);
});

export default app;
