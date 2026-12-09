/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'en' | 'fa';

export interface Lesson {
  id: string;
  title: string;
  duration: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'همه‌ سطوح' | 'مبتدی' | 'متوسط' | 'پیشرفته';
  lessons: Lesson[];
  image: string;
}

export interface Review {
  id: string;
  name: string;
  text: string;
  rating: number;
  date: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  coverImage: string;
  stars: number;
  personalTakeaway: string;
  amazonLink: string;
  reviews: Review[];
}

export interface ConsultationPlan {
  id: string;
  name: string;
  tag: string;
  price: string;
  period: string;
  lead: string;
  features: string[];
  color: string;
}

export interface BookingSession {
  id: string;
  planId: string;
  planName: string;
  date: string;
  timeSlot: string;
  clientName: string;
  clientEmail: string;
  notes?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
}

export interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
}

export type SectionId =
  | 'about'
  | 'experience'
  | 'academy'
  | 'store'
  | 'blog'
  | 'mbt'
  | 'youtube-playlists'
  | 'roadmap'
  | 'pricing'
  | 'portfolio';

export interface ManagedBlogPost {
  id: string;
  titleEn: string;
  titleFa: string;
  excerptEn: string;
  excerptFa: string;
  contentEn: string;
  contentFa: string;
  categoryEn: string;
  categoryFa: string;
  authorEn: string;
  authorFa: string;
  dateEn: string;
  dateFa: string;
  readTimeEn: string;
  readTimeFa: string;
  image: string;
}

export interface YoutubeItem {
  id: string;
  titleEn: string;
  titleFa: string;
  descriptionEn: string;
  descriptionFa: string;
  url: string;
  coverVideoId?: string;
  videoCount?: string;
  videoCountFa?: string;
}

export interface SiteContent {
  sectionVisibility: Record<SectionId, boolean>;
  blogPosts: ManagedBlogPost[];
  youtubeItems: YoutubeItem[];
  portfolioProjects: PortfolioProject[];
  navigationMenus: NavigationMenu[];
  seoMetadata: SeoMetadata;
}

/** Portfolio project metadata */
export interface PortfolioProject {
  id: string;
  titleEn: string;
  titleFa: string;
  descriptionEn: string;
  descriptionFa: string;
  categoryEn: string;
  categoryFa: string;
  url: string;
  featured: boolean;
  image: string;
  createdAt: number;
}

/** Navigation menu link */
export interface NavigationMenu {
  id: string;
  labelEn: string;
  labelFa: string;
  path: string;
  sortOrder: number;
  visible: boolean;
  createdAt: number;
}

/** SEO metadata for pages */
export interface SeoMetadata {
  id: string;
  titleEn: string;
  titleFa: string;
  descriptionEn: string;
  descriptionFa: string;
  ogImage: string;
  updatedAt: number;
}
