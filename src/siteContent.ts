import { blogPostsList, blogPostsListFa, defaultNavigationMenus, defaultPortfolioProjects, defaultSeoMetadata } from './data';
import { ManagedBlogPost, NavigationMenu, PortfolioProject, SectionId, SeoMetadata, SiteContent, YoutubeItem } from './types';

export const sectionIds: SectionId[] = [
  'about',
  'experience',
  'academy',
  'store',
  'blog',
  'mbt',
  'youtube-playlists',
  'roadmap',
  'pricing',
  'portfolio',
];

export const defaultYoutubeItems: YoutubeItem[] = [
  {
    id: 'p1',
    url: 'https://www.youtube.com/playlist?list=PLxLRzzcS7ciYhSANsQqJKynTnIO0wQnV_',
    titleEn: 'The Sales Quadrangle Debate in Persian',
    titleFa: 'مناظره چهارضلعی فروش',
    descriptionEn: 'Deconstructing critical sales and communication concepts through debate.',
    descriptionFa: 'تحلیل عمیق مفاهیم انتقادی فروش و اصول متقاعدسازی در قالب جلسات مناظره.',
    videoCount: '6 videos',
    videoCountFa: '۶ ویدیو',
    coverVideoId: 'OMzcI8XFGvk',
  },
  {
    id: 'p2',
    url: 'https://www.youtube.com/playlist?list=PLxLRzzcS7ciaVOHHNFMyp9YjJDdGyoQc2',
    titleEn: 'How a Real Business Begins',
    titleFa: 'یک کسب‌وکار واقعی چگونه شروع می‌شود',
    descriptionEn: 'The step-by-step psychological and structural roadmap of launching enterprises.',
    descriptionFa: 'نقشه راه ساختاریافته و گام به گام روانشناسی راه‌اندازی استارت‌آپ‌ها و کسب‌وکارهای موفق.',
    videoCount: '16 episodes',
    videoCountFa: '۱۶ اپیزود',
    coverVideoId: '1He6qQgZ8p8',
  },
  {
    id: 'p3',
    url: 'https://www.youtube.com/playlist?list=PLxLRzzcS7ciabTlEDkbtoVf0BjZCxnNc-',
    titleEn: 'Marketing & Market Management',
    titleFa: 'بازاریابی و مدیریت بازار',
    descriptionEn: 'Advanced distribution strategies, market positioning, and demand capturing.',
    descriptionFa: 'استراتژی‌های پیشرفته بازاریابی، طراحی خندق برند و پاسخ به تقاضای نوین بازار.',
    videoCount: '1 video',
    videoCountFa: '۱ ویدیو',
    coverVideoId: '_BKF9ljOX9E',
  },
  {
    id: 'p4',
    url: 'https://www.youtube.com/playlist?list=PLxLRzzcS7cibsL5lAOdF72wLGwx1Ded2K',
    titleEn: 'Management & keeping job',
    titleFa: 'مدیریت و حفظ شغل در سازمان‌های بزرگ',
    descriptionEn: 'Executive career safety, upward management, and operational alignment.',
    descriptionFa: 'اصول ایمنی شغلی مدیران ارشد، همسویی عملیاتی و تکنیک‌های ارتقای رتبه سازمانی.',
    videoCount: '1 video',
    videoCountFa: '۱ ویدیو',
    coverVideoId: 'zoisvicj5Dc',
  },
  {
    id: 'p5',
    url: 'https://www.youtube.com/playlist?list=PLxLRzzcS7ciaPtxn2362h40jwqajJXJgg',
    titleEn: 'Techniques Of Salesmanship',
    titleFa: 'تکنیک‌های علمی فروشندگی',
    descriptionEn: 'Deep-dive methodologies into buyer psychology and high-ticket closing.',
    descriptionFa: 'روش‌شناسی علمی تعامل با مشتری، رد اعتراضات پیچیده و نهایی‌سازی قراردادهای تجاری.',
    videoCount: '1 video',
    videoCountFa: '۱ ویدیو',
    coverVideoId: 'j_FqdHj2wbU',
  },
  {
    id: 'p6',
    url: 'https://www.youtube.com/playlist?list=PLxLRzzcS7ciZ0J3NTxGvQupP2lcumRWsI',
    titleEn: 'Commercial Encounters',
    titleFa: 'برخوردهای تجاری و مذاکرات استراتژیک',
    descriptionEn: 'Tactical room dynamics, board communications, and win-win contract negotiations.',
    descriptionFa: 'تاکتیک‌های هدایت اتاق‌های مذاکره، زبان بدن قدرتمند و انعقاد تفاهم‌نامه‌های بین‌المللی.',
    videoCount: '2 videos',
    videoCountFa: '۲ ویدیو',
    coverVideoId: 'kappMN9NEjU',
  },
];

function mapBlogPosts(): ManagedBlogPost[] {
  const persianById = new Map(blogPostsListFa.map((post) => [post.id, post]));

  return blogPostsList.map((post) => {
    const persianPost = persianById.get(post.id);
    if (!persianPost) {
      throw new Error(`Missing Persian translation for blog post ${post.id}`);
    }

    return {
      id: post.id,
      titleEn: post.title,
      titleFa: persianPost.title,
      excerptEn: post.excerpt,
      excerptFa: persianPost.excerpt,
      contentEn: post.content,
      contentFa: persianPost.content,
      categoryEn: post.category,
      categoryFa: persianPost.category,
      authorEn: post.author,
      authorFa: persianPost.author,
      dateEn: post.date,
      dateFa: persianPost.date,
      readTimeEn: post.readTime,
      readTimeFa: persianPost.readTime,
      image: post.image,
    };
  });
}

export const defaultSiteContent: SiteContent = {
  sectionVisibility: Object.fromEntries(sectionIds.map((id) => [id, true])) as Record<SectionId, boolean>,
  blogPosts: mapBlogPosts(),
  youtubeItems: defaultYoutubeItems,
  portfolioProjects: defaultPortfolioProjects,
  navigationMenus: defaultNavigationMenus,
  seoMetadata: defaultSeoMetadata[0],
};
