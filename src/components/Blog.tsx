/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Calendar, User, Clock, ArrowLeft, ArrowRight, Tag, BookOpen, ChevronRight } from 'lucide-react';
import { Language, BlogPost, ManagedBlogPost } from '../types';

interface BlogProps {
  language: Language;
  posts: ManagedBlogPost[];
}

export default function Blog({ language, posts: managedPosts }: BlogProps) {
  const isRtl = language === 'fa';
  const posts: BlogPost[] = managedPosts.map((post) => ({
    id: post.id,
    title: isRtl ? post.titleFa : post.titleEn,
    excerpt: isRtl ? post.excerptFa : post.excerptEn,
    content: isRtl ? post.contentFa : post.contentEn,
    category: isRtl ? post.categoryFa : post.categoryEn,
    author: isRtl ? post.authorFa : post.authorEn,
    date: isRtl ? post.dateFa : post.dateEn,
    readTime: isRtl ? post.readTimeFa : post.readTimeEn,
    image: post.image,
  }));

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  // Get unique categories
  const categories = ['all', ...Array.from(new Set(posts.map((p) => p.category)))];

  // Filter and search logic
  const filteredPosts = posts.filter((post) => {
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handlePostClick = (post: BlogPost) => {
    setSelectedPost(post);
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const getPostImage = (post: BlogPost) => post.image;

  return (
    <section id="blog" className="py-24 border-b border-[#1b233a] bg-[#0c1225] relative">
      {/* Visual background atmospheric elements */}
      <div className="absolute top-1/3 left-10 w-72 h-72 bg-[#ffd400]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimatePresence mode="wait">
          {!selectedPost ? (
            <motion.div
              key="list-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-12"
            >
              {/* Section Header */}
              <div className="text-center max-w-3xl mx-auto space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#ffd400]/10 border border-[#ffd400]/20 text-[#ffd400] text-xs font-bold uppercase tracking-wider">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{isRtl ? 'وبلاگ تخصصی و مقالات علمی' : 'Insights & Executive Blog'}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                  {isRtl ? 'آموزش‌های کاربردی و یادداشت‌های استراتژیک' : 'Strategic Business & Leadership Insights'}
                </h2>
                <p className="text-[#9fb3da] text-sm sm:text-base leading-relaxed">
                  {isRtl
                    ? 'بیش از ۲۰ مقاله تحلیلی به قلم شهرام ترقی درباره رهبری تراز اول، زنجیره تامین، اصول مذاکرات کلان و استانداردهای توسعه شعب فرانچایز.'
                    : 'Over 20 comprehensive essays authored by Shahram Taraghi focusing on high-ticket negotiations, supply chain design, emotional intelligence, and franchising models.'}
                </p>
              </div>

              {/* Filtering Controls */}
              <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-[#11192e]/60 p-4 rounded-2xl border border-[#222a3f]/60 backdrop-blur-sm">
                {/* Search Bar */}
                <div className="relative w-full md:max-w-md">
                  <Search className={`absolute top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#9fb3da]/60 ${isRtl ? 'right-4' : 'left-4'}`} />
                  <input
                    type="text"
                    placeholder={isRtl ? 'جستجو در مقالات...' : 'Search articles...'}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={`w-full py-2.5 bg-[#0b1020]/90 border border-[#222a3f] rounded-xl text-sm text-[#eaf1ff] placeholder-[#9fb3da]/40 focus:outline-none focus:border-[#ffd400]/50 focus:ring-1 focus:ring-[#ffd400]/20 transition-all ${
                      isRtl ? 'pr-11 pl-4 text-right' : 'pl-11 pr-4 text-left'
                    }`}
                  />
                </div>

                {/* Categories */}
                <div className="flex flex-wrap gap-2 w-full md:w-auto justify-start md:justify-end overflow-x-auto max-w-full pb-1 md:pb-0 scrollbar-none">
                  {categories.map((cat) => {
                    const isSelected = selectedCategory === cat;
                    let displayLabel = cat;
                    if (cat === 'all') {
                      displayLabel = isRtl ? 'همه موضوعات' : 'All Topics';
                    }
                    return (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${
                          isSelected
                            ? 'bg-[#ffd400] border-[#ffd400] text-[#0b1020] shadow-md shadow-[#ffd400]/10'
                            : 'bg-[#0b1020]/50 border-[#222a3f] text-[#9fb3da] hover:text-[#ffd400] hover:border-[#ffd400]/30'
                        }`}
                      >
                        {displayLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic Posts Grid */}
              {filteredPosts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredPosts.map((post, idx) => (
                    <motion.article
                      key={post.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: Math.min(idx * 0.05, 0.4) }}
                      onClick={() => handlePostClick(post)}
                      className="group flex flex-col h-full bg-[#11192e]/40 rounded-2xl border border-[#222a3f]/40 hover:border-[#ffd400]/20 hover:bg-[#11192e]/70 transition-all cursor-pointer overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-black/20 transform hover:-translate-y-1"
                    >
                      {/* Post Thumbnail Image */}
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#0b1020]">
                        <img
                          src={getPostImage(post)}
                          alt={post.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90 group-hover:brightness-100"
                        />
                        <span className={`absolute top-3 py-1 px-3 rounded-lg text-[10px] font-extrabold uppercase tracking-wider backdrop-blur-md bg-black/60 border border-white/10 text-[#ffd400] ${
                          isRtl ? 'right-3' : 'left-3'
                        }`}>
                          {post.category}
                        </span>
                      </div>

                      {/* Post Info Box */}
                      <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                        <div className="space-y-2">
                          {/* Metadata row */}
                          <div className={`flex items-center gap-3 text-[11px] text-[#9fb3da]/60 font-mono ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-[#ffd400]/70" />
                              <span>{post.date}</span>
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-blue-400" />
                              <span>{post.readTime}</span>
                            </span>
                          </div>

                          {/* Post Title */}
                          <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#ffd400] transition-colors leading-snug">
                            {post.title}
                          </h3>

                          {/* Post Excerpt */}
                          <p className="text-xs sm:text-sm text-[#9fb3da] leading-relaxed line-clamp-3">
                            {post.excerpt}
                          </p>
                        </div>

                        {/* Card CTA Link */}
                        <div className={`pt-4 border-t border-[#222a3f]/30 flex items-center text-xs font-bold text-[#ffd400] group-hover:text-white transition-colors gap-1.5 ${
                          isRtl ? 'justify-start flex-row-reverse' : 'justify-start flex-row'
                        }`}>
                          <span>{isRtl ? 'مطالعه کامل مقاله' : 'Read Full Article'}</span>
                          {isRtl ? (
                            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1.5 transition-transform" />
                          ) : (
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                          )}
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              ) : (
                /* Empty state */
                <div className="text-center py-16 bg-[#11192e]/20 rounded-2xl border border-[#222a3f]/20">
                  <p className="text-[#9fb3da]/70 text-sm">
                    {isRtl ? 'هیچ مقاله‌ای مطابق جستجوی شما یافت نشد.' : 'No articles match your criteria.'}
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}
                    className="mt-4 px-4 py-2 rounded-xl bg-[#222a3f]/50 hover:bg-[#222a3f] text-[#ffd400] text-xs font-bold transition-all"
                  >
                    {isRtl ? 'پاک کردن فیلترها' : 'Reset Filters'}
                  </button>
                </div>
              )}
            </motion.div>
          ) : (
            /* Single Article View Mode */
            <motion.article
              key="reader-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              {/* Back Button */}
              <button
                onClick={() => {
                  setSelectedPost(null);
                  window.scrollTo({
                    top: 0,
                    behavior: 'smooth',
                  });
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#11192e]/60 border border-[#222a3f] text-[#ffd400] hover:text-white hover:bg-[#11192e] text-xs font-extrabold transition-all ${
                  isRtl ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                <span>{isRtl ? 'بازگشت به مقالات وبلاگ' : 'Back to Blog Articles'}</span>
              </button>

              {/* Editorial Heading Panel */}
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider bg-blue-500/10 border border-blue-500/20 text-blue-300">
                  <Tag className="w-3.5 h-3.5" />
                  <span>{selectedPost.category}</span>
                </span>

                <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight">
                  {selectedPost.title}
                </h1>

                {/* Meta Credits */}
                <div className={`flex flex-wrap gap-x-6 gap-y-2 pt-2 pb-4 border-b border-[#222a3f]/40 text-xs text-[#9fb3da] font-mono ${
                  isRtl ? 'flex-row-reverse' : 'flex-row'
                }`}>
                  <span className="flex items-center gap-1.5">
                    <User className="w-4 h-4 text-[#ffd400]" />
                    <span>{isRtl ? `نویسنده: ${selectedPost.author}` : `Authored by: ${selectedPost.author}`}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-slate-500" />
                    <span>{selectedPost.date}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-slate-500" />
                    <span>{selectedPost.readTime}</span>
                  </span>
                </div>
              </div>

              {/* Large Image Showcase */}
              <div className="rounded-3xl overflow-hidden aspect-[21/9] w-full bg-[#0b1020] border border-[#222a3f]/40">
                <img
                  src={getPostImage(selectedPost)}
                  alt={selectedPost.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Article Content Area */}
              <div className={`text-base sm:text-lg text-[#eaf1ff]/90 leading-relaxed font-sans prose prose-invert max-w-none space-y-6 ${
                isRtl ? 'text-right' : 'text-left'
              }`}>
                {selectedPost.content.split('\n\n').map((paragraph, i) => {
                  // Style markdown bold sections beautifully
                  if (paragraph.startsWith('1.') || paragraph.startsWith('۲.') || paragraph.startsWith('-') || paragraph.startsWith('۱.')) {
                    return (
                      <ul key={i} className="space-y-2 pl-4 sm:pl-6 list-none my-4">
                        {paragraph.split('\n').map((item, j) => {
                          const cleanItem = item.replace(/^(\d+\.|\*|-|۱\.|۲\.|۳\.)\s*\*\*(.*?)\*\*(.*)/g, '$2: $3');
                          const isBoldSection = item.includes('**');
                          if (isBoldSection) {
                            const match = item.match(/^(\d+\.|\*|-|۱\.|۲\.|۳\.)\s*\*\*(.*?)\*\*(.*)/);
                            if (match) {
                              return (
                                <li key={j} className="flex items-start gap-2.5 text-sm sm:text-base text-[#eaf1ff]">
                                  <span className="text-[#ffd400] font-black">{match[1]}</span>
                                  <span>
                                    <strong className="text-white font-extrabold">{match[2]}</strong>
                                    {match[3]}
                                  </span>
                                </li>
                              );
                            }
                          }
                          return (
                            <li key={j} className="flex items-start gap-2.5 text-sm sm:text-base text-[#eaf1ff]">
                              <span className="text-blue-400 font-bold">•</span>
                              <span>{item.replace(/^(\d+\.|\*|-)\s*/, '')}</span>
                            </li>
                          );
                        })}
                      </ul>
                    );
                  }

                  // Handle Shahram's Takeaway signature
                  if (paragraph.startsWith('*Shahram') || paragraph.startsWith('*پیشنهاد')) {
                    const cleanTakeaway = paragraph.replace(/\*/g, '');
                    return (
                      <div key={i} className="p-6 rounded-2xl bg-[#ffd400]/5 border-l-4 border-[#ffd400] text-[#ffd400] italic my-8 text-sm sm:text-base leading-relaxed">
                        {cleanTakeaway}
                      </div>
                    );
                  }

                  return (
                    <p key={i} className="text-sm sm:text-base text-[#9fb3da] leading-relaxed">
                      {paragraph}
                    </p>
                  );
                })}
              </div>

              {/* Footnote call to action */}
              <div className="p-8 rounded-3xl bg-[#11192e]/40 border border-[#222a3f]/60 flex flex-col sm:flex-row items-center justify-between gap-6 pt-10 mt-12">
                <div className="space-y-2 text-center sm:text-left">
                  <h4 className="text-base font-bold text-white">
                    {isRtl ? 'نیاز به راهنمایی شخصی‌سازی شده دارید؟' : 'Need Tailored Guidance for Your Business?'}
                  </h4>
                  <p className="text-xs text-[#9fb3da]">
                    {isRtl
                      ? 'همین امروز جلسه‌ ارزیابی اولیه و تحلیل چالش‌های تجاری خود را با شهرام ترقی رزرو کنید.'
                      : 'Schedule a discovery session to align your execution blueprints and leadership roadmap.'}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSelectedPost(null);
                    const element = document.getElementById('pricing');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="px-6 py-3 bg-[#ffd400] hover:bg-[#ffd400]/90 text-[#0b1020] font-black rounded-xl text-xs sm:text-sm transition-all shadow-md shadow-[#ffd400]/10 shrink-0"
                >
                  {isRtl ? 'رزرو وقت مشاوره' : 'Book Consultation'}
                </button>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
