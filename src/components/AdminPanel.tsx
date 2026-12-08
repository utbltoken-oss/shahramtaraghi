import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  Check,
  Clock3,
  Eye,
  EyeOff,
  ImagePlus,
  Link2,
  LoaderCircle,
  LogOut,
  Mail,
  Plus,
  Save,
  Trash2,
  Youtube,
} from 'lucide-react';
import {
  AdminApiError,
  checkAdminSession,
  deleteBlogPost,
  deleteYoutubeItem,
  fetchAdminBookings,
  fetchAdminContent,
  loginAdmin,
  logoutAdmin,
  saveBlogPost,
  saveYoutubeItem,
  updateBookingStatus,
  uploadAdminImage,
  updateSectionVisibility,
} from '../adminApi';
import { BookingSession, ManagedBlogPost, SectionId, SiteContent, YoutubeItem } from '../types';
import { sectionIds } from '../siteContent';

type AdminTab = 'sections' | 'blog' | 'youtube' | 'bookings';

const sectionLabels: Record<SectionId, string> = {
  about: 'درباره من',
  experience: 'مسیر حرفه‌ای',
  academy: 'آکادمی',
  store: 'کتاب‌فروشی',
  blog: 'وبلاگ',
  mbt: 'بخش MBT',
  'youtube-playlists': 'ویدیوهای یوتیوب',
  roadmap: 'نقشه راه',
  pricing: 'رزرو و قیمت‌ها',
};

const emptyPost = (): Omit<ManagedBlogPost, 'id'> => ({
  titleEn: '',
  titleFa: '',
  excerptEn: '',
  excerptFa: '',
  contentEn: '',
  contentFa: '',
  categoryEn: '',
  categoryFa: '',
  authorEn: 'Shahram Taraghi',
  authorFa: 'شهرام ترقی',
  dateEn: new Date().toISOString().slice(0, 10),
  dateFa: new Intl.DateTimeFormat('fa-IR', { dateStyle: 'long' }).format(new Date()),
  readTimeEn: '5 min read',
  readTimeFa: '۵ دقیقه مطالعه',
  image: '',
});

const emptyYoutubeItem = (): Omit<YoutubeItem, 'id'> => ({
  titleEn: '',
  titleFa: '',
  descriptionEn: '',
  descriptionFa: '',
  url: '',
});

const textFields: { key: keyof Omit<ManagedBlogPost, 'id' | 'image'>; label: string; multiline?: boolean }[] = [
  { key: 'titleFa', label: 'عنوان فارسی' },
  { key: 'titleEn', label: 'عنوان انگلیسی' },
  { key: 'excerptFa', label: 'خلاصه فارسی' },
  { key: 'excerptEn', label: 'خلاصه انگلیسی' },
  { key: 'contentFa', label: 'متن کامل فارسی', multiline: true },
  { key: 'contentEn', label: 'متن کامل انگلیسی', multiline: true },
  { key: 'categoryFa', label: 'دسته‌بندی فارسی' },
  { key: 'categoryEn', label: 'دسته‌بندی انگلیسی' },
  { key: 'authorFa', label: 'نویسنده فارسی' },
  { key: 'authorEn', label: 'نویسنده انگلیسی' },
  { key: 'dateFa', label: 'تاریخ فارسی' },
  { key: 'dateEn', label: 'تاریخ انگلیسی' },
  { key: 'readTimeFa', label: 'زمان مطالعه فارسی' },
  { key: 'readTimeEn', label: 'زمان مطالعه انگلیسی' },
];

export default function AdminPanel() {
  const [authenticated, setAuthenticated] = useState(false);
  const [sessionChecked, setSessionChecked] = useState(false);
  const [content, setContent] = useState<SiteContent | null>(null);
  const [bookings, setBookings] = useState<BookingSession[]>([]);
  const [tab, setTab] = useState<AdminTab>('sections');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [postForm, setPostForm] = useState(emptyPost);
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [youtubeForm, setYoutubeForm] = useState(emptyYoutubeItem);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    checkAdminSession()
      .then(() => setAuthenticated(true))
      .catch((cause: unknown) => {
        if (!(cause instanceof AdminApiError && cause.status === 401)) {
          setError(cause instanceof Error ? cause.message : 'بررسی نشست ورود ناموفق بود.');
        }
      })
      .finally(() => setSessionChecked(true));
  }, []);

  useEffect(() => {
    if (!authenticated) return;
    fetchAdminContent()
      .then(setContent)
      .catch((cause: unknown) => {
        if (cause instanceof AdminApiError && cause.status === 401) {
          setAuthenticated(false);
          return;
        }
        setError(cause instanceof Error ? cause.message : 'دریافت اطلاعات پنل انجام نشد.');
      });
  }, [authenticated]);

  useEffect(() => {
    if (!authenticated) return;
    fetchAdminBookings()
      .then(setBookings)
      .catch((cause: unknown) => {
        setError(cause instanceof Error ? cause.message : 'دریافت رزروها ناموفق بود.');
      });
  }, [authenticated]);

  const runAction = async (action: () => Promise<void>, successMessage: string) => {
    setBusy(true);
    setError('');
    setNotice('');
    try {
      await action();
      setNotice(successMessage);
    } catch (cause) {
      if (cause instanceof AdminApiError && cause.status === 401) {
        setAuthenticated(false);
        setContent(null);
      }
      setError(cause instanceof Error ? cause.message : 'عملیات انجام نشد.');
    } finally {
      setBusy(false);
    }
  };

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await loginAdmin(username, password);
      setAuthenticated(true);
      setContent(null);
      setUsername('');
      setPassword('');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'ورود انجام نشد.');
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logoutAdmin();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'خروج از سرور انجام نشد.');
    }
    setAuthenticated(false);
    setContent(null);
  };

  const handleSectionToggle = (section: SectionId) => {
    if (!content || !authenticated) return;
    const sectionVisibility = {
      ...content.sectionVisibility,
      [section]: !content.sectionVisibility[section],
    };
    void runAction(async () => {
      const updated = await updateSectionVisibility(sectionVisibility);
      setContent(updated);
    }, 'وضعیت نمایش بخش ذخیره شد.');
  };

  const handlePostSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!authenticated || !content) return;
    void runAction(async () => {
      const post = await saveBlogPost(postForm, editingPostId ?? undefined);
      setContent((current) => current && ({
        ...current,
        blogPosts: editingPostId
          ? current.blogPosts.map((item) => item.id === post.id ? post : item)
          : [post, ...current.blogPosts],
      }));
      setPostForm(emptyPost());
      setEditingPostId(null);
    }, editingPostId ? 'مقاله ویرایش شد.' : 'مقاله منتشر شد.');
  };

  const handleYoutubeSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!authenticated || !content) return;
    void runAction(async () => {
      const item = await saveYoutubeItem(youtubeForm);
      setContent((current) => current && ({
        ...current,
        youtubeItems: [item, ...current.youtubeItems],
      }));
      setYoutubeForm(emptyYoutubeItem());
    }, 'ویدیو یا پلی‌لیست به سایت اضافه شد.');
  };

  const changeBookingStatus = (booking: BookingSession, status: BookingSession['status']) => {
    void runAction(async () => {
      const updated = await updateBookingStatus(booking.id, status);
      setBookings((current) => current.map((item) => item.id === updated.id ? updated : item));
    }, 'وضعیت رزرو به‌روزرسانی شد.');
  };

  const removePost = (id: string) => {
    if (!authenticated || !content || !window.confirm('این مقاله برای همیشه حذف شود؟')) return;
    void runAction(async () => {
      await deleteBlogPost(id);
      setContent((current) => current && ({
        ...current,
        blogPosts: current.blogPosts.filter((post) => post.id !== id),
      }));
    }, 'مقاله حذف شد.');
  };

  const removeYoutubeItem = (id: string) => {
    if (!authenticated || !content || !window.confirm('این ویدیو یا پلی‌لیست از سایت حذف شود؟')) return;
    void runAction(async () => {
      await deleteYoutubeItem(id);
      setContent((current) => current && ({
        ...current,
        youtubeItems: current.youtubeItems.filter((item) => item.id !== id),
      }));
    }, 'ویدیو یا پلی‌لیست حذف شد.');
  };

  const editPost = (post: ManagedBlogPost) => {
    const { id, ...fields } = post;
    setPostForm(fields);
    setEditingPostId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleImageFile = (file?: File) => {
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type) || file.size > 5 * 1024 * 1024) {
      setError('فقط فایل تصویر تا حجم ۵ مگابایت قابل استفاده است.');
      return;
    }
    void runAction(async () => {
      const result = await uploadAdminImage(file);
      setPostForm((current) => ({ ...current, image: result.image }));
    }, 'تصویر با موفقیت در فضای ذخیره‌سازی بارگذاری شد.');
  };

  const fieldClass = 'w-full rounded-xl border border-[#263452] bg-[#0b1020] px-4 py-3 text-sm text-white outline-none focus:border-[#ffd400]/70';
  const labelClass = 'mb-2 block text-xs font-bold text-[#9fb3da]';

  if (!sessionChecked) {
    return (
      <main dir="rtl" className="grid min-h-screen place-items-center bg-[#0b1020] text-[#eaf1ff]">
        <LoaderCircle className="h-8 w-8 animate-spin text-[#ffd400]" />
      </main>
    );
  }

  if (!authenticated) {
    return (
      <main dir="rtl" className="min-h-screen bg-[#0b1020] px-4 py-20 text-[#eaf1ff]">
        <form onSubmit={handleLogin} className="mx-auto mt-12 max-w-md space-y-6 rounded-3xl border border-[#263452] bg-[#11192e] p-8 shadow-2xl">
          <div className="space-y-2 text-center">
            <h1 className="text-2xl font-black text-white">ورود به مدیریت سایت</h1>
            <p className="text-sm text-[#9fb3da]">برای ورود، رمز مدیریت تنظیم‌شده روی سرور را وارد کنید.</p>
          </div>
          {error && <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">{error}</p>}
          <label className="block">
            <span className={labelClass}>نام کاربری</span>
            <input autoComplete="username" value={username} onChange={(event) => setUsername(event.target.value)} className={fieldClass} required />
          </label>
          <label className="block">
            <span className={labelClass}>رمز عبور</span>
            <input autoComplete="current-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} className={fieldClass} required />
          </label>
          <button disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#ffd400] px-4 py-3 font-black text-[#0b1020] disabled:opacity-60">
            {busy && <LoaderCircle className="h-4 w-4 animate-spin" />}
            ورود امن
          </button>
        </form>
      </main>
    );
  }

  if (!content) {
    return (
      <main dir="rtl" className="grid min-h-screen place-items-center bg-[#0b1020] text-[#eaf1ff]">
        <div className="text-center">
          {error ? <p role="alert" className="text-red-300">{error}</p> : <LoaderCircle className="mx-auto h-8 w-8 animate-spin text-[#ffd400]" />}
          {error && <button onClick={handleLogout} className="mt-4 text-sm text-[#ffd400]">بازگشت به ورود</button>}
        </div>
      </main>
    );
  }

  const tabs: { id: AdminTab; title: string; icon: typeof BookOpen }[] = [
    { id: 'sections', title: 'بخش‌های سایت', icon: Eye },
    { id: 'blog', title: 'وبلاگ', icon: BookOpen },
    { id: 'youtube', title: 'یوتیوب', icon: Youtube },
    { id: 'bookings', title: `رزروها (${bookings.length})`, icon: CalendarDays },
  ];
  const homeUrl = window.location.hostname.startsWith('sh.')
    ? 'https://shahramtaraghi.com/'
    : '/';

  return (
    <main dir="rtl" className="min-h-screen bg-[#0b1020] px-4 pb-20 pt-10 text-[#eaf1ff] sm:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#263452] pb-6">
          <div>
            <a href={homeUrl} className="mb-2 inline-flex items-center gap-2 text-xs text-[#9fb3da] hover:text-[#ffd400]"><ArrowLeft className="h-4 w-4" /> بازگشت به سایت</a>
            <h1 className="text-3xl font-black text-white">مدیریت سایت</h1>
          </div>
          <button onClick={() => void handleLogout()} className="inline-flex items-center gap-2 rounded-xl border border-[#263452] px-4 py-2 text-sm text-[#9fb3da] hover:border-red-400/40 hover:text-red-200">
            <LogOut className="h-4 w-4" /> خروج
          </button>
        </header>

        {(error || notice) && (
          <div role={error ? 'alert' : 'status'} className={`rounded-xl border p-4 text-sm ${error ? 'border-red-500/30 bg-red-500/10 text-red-200' : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-100'}`}>
            {error || notice}
          </div>
        )}

        <nav className="flex flex-wrap gap-2">
          {tabs.map(({ id, title, icon: Icon }) => (
            <button key={id} onClick={() => setTab(id)} className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold transition ${tab === id ? 'border-[#ffd400]/50 bg-[#ffd400]/10 text-[#ffd400]' : 'border-[#263452] text-[#9fb3da] hover:text-white'}`}>
              <Icon className="h-4 w-4" /> {title}
            </button>
          ))}
        </nav>

        {tab === 'sections' && (
          <section className="space-y-4">
            <div>
              <h2 className="text-xl font-black text-white">نمایش بخش‌ها و منوی سایت</h2>
              <p className="mt-1 text-sm text-[#9fb3da]">هر بخش را روشن یا خاموش کنید؛ بخش‌های خاموش از صفحه و منوی اصلی برداشته می‌شوند.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {sectionIds.map((section) => {
                const enabled = content.sectionVisibility[section];
                return (
                  <button disabled={busy} key={section} onClick={() => handleSectionToggle(section)} className="flex items-center justify-between rounded-2xl border border-[#263452] bg-[#11192e]/70 p-5 text-right disabled:opacity-60">
                    <span className="font-bold">{sectionLabels[section]}</span>
                    <span className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-black ${enabled ? 'bg-emerald-500/10 text-emerald-300' : 'bg-slate-700/40 text-slate-400'}`}>
                      {enabled ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                      {enabled ? 'نمایش' : 'مخفی'}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {tab === 'blog' && (
          <section className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(300px,0.8fr)]">
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-black text-white">مقاله‌ها ({content.blogPosts.length})</h2>
                <p className="mt-1 text-sm text-[#9fb3da]">مقاله‌های فعلی و نوشته‌های جدید را ویرایش یا حذف کنید.</p>
              </div>
              <div className="space-y-3">
                {content.blogPosts.map((post) => (
                  <article key={post.id} className="flex gap-4 rounded-2xl border border-[#263452] bg-[#11192e]/70 p-4">
                    {post.image && <img src={post.image} alt="" className="h-20 w-28 rounded-xl object-cover" />}
                    <div className="min-w-0 flex-1">
                      <h3 className="line-clamp-2 font-bold text-white">{post.titleFa || post.titleEn}</h3>
                      <p className="mt-1 line-clamp-2 text-xs text-[#9fb3da]">{post.excerptFa || post.excerptEn}</p>
                      <div className="mt-3 flex gap-2">
                        <button onClick={() => editPost(post)} className="rounded-lg border border-[#263452] px-3 py-1.5 text-xs text-[#ffd400]">ویرایش</button>
                        <button disabled={busy} onClick={() => removePost(post.id)} className="inline-flex items-center gap-1 rounded-lg border border-red-500/20 px-3 py-1.5 text-xs text-red-300 disabled:opacity-50"><Trash2 className="h-3 w-3" /> حذف</button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <form onSubmit={handlePostSubmit} className="space-y-4 rounded-2xl border border-[#263452] bg-[#11192e]/70 p-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-black text-white">{editingPostId ? 'ویرایش مقاله' : 'نوشتن مقاله'}</h2>
                {editingPostId && <button type="button" onClick={() => { setEditingPostId(null); setPostForm(emptyPost()); }} className="text-xs text-[#9fb3da]">لغو ویرایش</button>}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {textFields.map(({ key, label, multiline }) => (
                  <label key={key} className={`block ${multiline ? 'sm:col-span-2' : ''}`}>
                    <span className={labelClass}>{label}</span>
                    {multiline ? (
                      <textarea rows={key.startsWith('content') ? 6 : 3} value={postForm[key]} onChange={(event) => setPostForm((current) => ({ ...current, [key]: event.target.value }))} className={`${fieldClass} resize-y`} required />
                    ) : (
                      <input value={postForm[key]} onChange={(event) => setPostForm((current) => ({ ...current, [key]: event.target.value }))} className={fieldClass} required />
                    )}
                  </label>
                ))}
              </div>
              <label className="block">
                <span className={labelClass}>آدرس تصویر یا انتخاب فایل تصویر (حداکثر ۵ مگابایت)</span>
                <input value={postForm.image} onChange={(event) => setPostForm((current) => ({ ...current, image: event.target.value }))} placeholder="https://..." className={fieldClass} />
                <span className="mt-2 flex items-center gap-2 text-xs text-[#9fb3da]"><ImagePlus className="h-4 w-4" /> یا فایل را انتخاب کنید</span>
                <input type="file" accept="image/*" onChange={(event) => handleImageFile(event.target.files?.[0])} className="mt-2 block w-full text-xs text-[#9fb3da] file:ml-3 file:rounded-lg file:border-0 file:bg-[#263452] file:px-3 file:py-2 file:text-[#eaf1ff]" />
              </label>
              {postForm.image && <img src={postForm.image} alt="پیش‌نمایش تصویر مقاله" className="max-h-48 w-full rounded-xl object-cover" />}
              <button disabled={busy} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#ffd400] px-4 py-3 font-black text-[#0b1020] disabled:opacity-60">
                {busy ? <LoaderCircle className="h-4 w-4 animate-spin" /> : editingPostId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                {editingPostId ? 'ذخیره تغییرات' : 'انتشار مقاله'}
              </button>
            </form>
          </section>
        )}

        {tab === 'youtube' && (
          <section className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(300px,0.75fr)]">
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-black text-white">ویدیوها و پلی‌لیست‌ها ({content.youtubeItems.length})</h2>
                <p className="mt-1 text-sm text-[#9fb3da]">موارد فعال روی لندینگ نمایش داده می‌شوند؛ برای حذف هر مورد از دکمه حذف استفاده کنید.</p>
              </div>
              <div className="space-y-3">
                {content.youtubeItems.map((item) => (
                  <article key={item.id} className="flex items-center gap-4 rounded-2xl border border-[#263452] bg-[#11192e]/70 p-4">
                    <Youtube className="h-8 w-8 shrink-0 text-red-500" />
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-bold text-white">{item.titleFa || item.titleEn}</h3>
                      <a href={item.url} target="_blank" rel="noreferrer" className="mt-1 block truncate text-xs text-[#9fb3da]">{item.url}</a>
                    </div>
                    <button disabled={busy} onClick={() => removeYoutubeItem(item.id)} className="inline-flex items-center gap-1 rounded-lg border border-red-500/20 px-3 py-2 text-xs text-red-300 disabled:opacity-50"><Trash2 className="h-3.5 w-3.5" /> حذف</button>
                  </article>
                ))}
              </div>
            </div>

            <form onSubmit={handleYoutubeSubmit} className="space-y-4 rounded-2xl border border-[#263452] bg-[#11192e]/70 p-5">
              <h2 className="text-lg font-black text-white">افزودن ویدیو یا پلی‌لیست</h2>
              <label className="block">
                <span className={labelClass}>لینک ویدیوی یوتیوب یا پلی‌لیست</span>
                <input type="url" required value={youtubeForm.url} onChange={(event) => setYoutubeForm((current) => ({ ...current, url: event.target.value }))} placeholder="https://www.youtube.com/watch?v=..." className={fieldClass} />
                <span className="mt-2 flex items-center gap-1 text-[11px] text-[#9fb3da]"><Link2 className="h-3.5 w-3.5" /> لینک استاندارد YouTube یا youtu.be وارد کنید.</span>
              </label>
              {([
                ['titleFa', 'عنوان فارسی'],
                ['titleEn', 'عنوان انگلیسی'],
                ['descriptionFa', 'توضیح فارسی'],
                ['descriptionEn', 'توضیح انگلیسی'],
              ] as const).map(([key, label]) => (
                <label key={key} className="block">
                  <span className={labelClass}>{label}</span>
                  <textarea rows={key.startsWith('description') ? 3 : 1} required value={youtubeForm[key]} onChange={(event) => setYoutubeForm((current) => ({ ...current, [key]: event.target.value }))} className={fieldClass} />
                </label>
              ))}
              <button disabled={busy} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#ffd400] px-4 py-3 font-black text-[#0b1020] disabled:opacity-60">
                <Plus className="h-4 w-4" /> افزودن به لندینگ
              </button>
            </form>
          </section>
        )}

        {tab === 'bookings' && (
          <section className="space-y-5">
            <div>
              <h2 className="text-xl font-black text-white">رزروهای مشاوره ({bookings.length})</h2>
              <p className="mt-1 text-sm text-[#9fb3da]">رزروها به‌صورت مرکزی ذخیره می‌شوند؛ با لغو یک رزرو، زمان آن دوباره آزاد می‌شود.</p>
            </div>
            {bookings.length === 0 ? (
              <div className="rounded-2xl border border-[#263452] bg-[#11192e]/70 p-8 text-center text-sm text-[#9fb3da]">هنوز رزروی ثبت نشده است.</div>
            ) : (
              <div className="grid gap-4 lg:grid-cols-2">
                {bookings.map((booking) => (
                  <article key={booking.id} className="space-y-4 rounded-2xl border border-[#263452] bg-[#11192e]/70 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-black text-white">{booking.clientName}</h3>
                        <p className="mt-1 text-sm text-[#ffd400]">{booking.planName}</p>
                      </div>
                      <select
                        aria-label={`وضعیت رزرو ${booking.clientName}`}
                        value={booking.status}
                        disabled={busy}
                        onChange={(event) => changeBookingStatus(booking, event.target.value as BookingSession['status'])}
                        className="rounded-lg border border-[#263452] bg-[#0b1020] px-3 py-2 text-xs text-white disabled:opacity-50"
                      >
                        <option value="pending">در انتظار تأیید</option>
                        <option value="confirmed">تأیید شده</option>
                        <option value="cancelled">لغو شده</option>
                      </select>
                    </div>
                    <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#9fb3da]">
                      <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5 text-[#ffd400]" />{booking.date}</span>
                      <span className="inline-flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5 text-[#ffd400]" />{booking.timeSlot} UTC</span>
                      <a href={`mailto:${booking.clientEmail}`} className="inline-flex items-center gap-1.5 hover:text-white"><Mail className="h-3.5 w-3.5" />{booking.clientEmail}</a>
                    </div>
                    {booking.notes && <p className="whitespace-pre-wrap border-t border-[#263452] pt-3 text-sm leading-6 text-[#c8d4ed]">{booking.notes}</p>}
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {notice && <span className="sr-only"><Check /></span>}
      </div>
    </main>
  );
}
