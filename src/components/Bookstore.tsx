/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Book as BookIcon, Search, Star, MessageSquare, Send, CheckCircle, ArrowRight, Compass } from 'lucide-react';
import { Language, Book, Review } from '../types';
import { bookstoreTranslations, booksList, booksListFa } from '../data';

interface BookstoreProps {
  language: Language;
}

export default function Bookstore({ language }: BookstoreProps) {
  const t = bookstoreTranslations[language];
  const isRtl = language === 'fa';

  // Load books with reviews from localStorage or fallback
  const [books, setBooks] = useState<Book[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);

  // Review Form States
  const [reviewerName, setReviewerName] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  // Book Matcher State
  const [matcherActive, setMatcherActive] = useState(false);
  const [matcherStep, setMatcherStep] = useState(0);
  const [matcherAnswers, setMatcherAnswers] = useState<string[]>([]);
  const [matcherResult, setMatcherResult] = useState<Book | null>(null);

  useEffect(() => {
    const key = `books_reviews_${language}`;
    const stored = localStorage.getItem(key);
    if (stored) {
      setBooks(JSON.parse(stored));
    } else {
      const defaultList = isRtl ? booksListFa : booksList;
      setBooks(defaultList);
    }
  }, [language]);

  const saveBooks = (updatedBooks: Book[]) => {
    setBooks(updatedBooks);
    const key = `books_reviews_${language}`;
    localStorage.setItem(key, JSON.stringify(updatedBooks));
  };

  const activeBook = books.find(b => b.id === selectedBookId);

  // Handle Review Submission
  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewText.trim() || !selectedBookId) return;

    const newReview: Review = {
      id: `r_${Date.now()}`,
      name: reviewerName,
      text: reviewText,
      rating: reviewRating,
      date: new Date().toISOString().split('T')[0]
    };

    const updated = books.map(b => {
      if (b.id === selectedBookId) {
        return {
          ...b,
          reviews: [newReview, ...b.reviews]
        };
      }
      return b;
    });

    saveBooks(updated);
    setReviewerName('');
    setReviewText('');
    setReviewRating(5);
  };

  // Matcher Questions and Logic
  const matcherQuestions = {
    en: [
      {
        question: 'What is your primary focus right now?',
        options: [
          { text: 'Mastering tactical negotiations and boardroom dynamics', val: 'b1' },
          { text: 'Starting a sustainable business without relying on luck', val: 'b2' },
          { text: 'Refining professional salesmanship & buyer psychology', val: 'b3' },
          { text: 'Securing high-ticket commercial partnerships', val: 'b1' }
        ]
      },
      {
        question: 'What is your biggest operational bottleneck?',
        options: [
          { text: 'Losing control of critical deals and negotiations', val: 'b1' },
          { text: 'Lack of systematic structure for scaling my venture', val: 'b2' },
          { text: 'Inability to handle client objections and close deals', val: 'b3' },
          { text: 'Dealing with aggressive or dominant business partners', val: 'b1' }
        ]
      },
      {
        question: 'Which book writing style do you prefer?',
        options: [
          { text: 'Tactical, high-stakes negotiation blueprints', val: 'b1' },
          { text: 'Empirical business structuring & operating systems', val: 'b2' },
          { text: 'Scientific salesmanship & cognitive buyer psychology', val: 'b3' },
          { text: 'Executive closing techniques & boardroom playbooks', val: 'b1' }
        ]
      }
    ],
    fa: [
      {
        question: 'تمرکز اصلی شما در حال حاضر روی چیست؟',
        options: [
          { text: 'تسلط بر مذاکرات تاکتیکی و پویایی قدرت در جلسات', val: 'b1' },
          { text: 'راه‌اندازی و ساختاردهی اصولی یک کسب‌وکار بدون اتکا به شانس', val: 'b2' },
          { text: 'ارتقای مهارت‌های علمی فروشندگی و درک روان‌شناسی خریدار', val: 'b3' },
          { text: 'بستن شراکت‌ها و توافق‌نامه‌های تجاری کلان', val: 'b1' }
        ]
      },
      {
        question: 'بزرگترین گلوگاه فعلی شما چیست؟',
        options: [
          { text: 'از دست دادن کنترل مذاکرات و معاملات کلیدی و بزرگ', val: 'b1' },
          { text: 'نداشتن ساختار و سیستم نظام‌مند برای رشد کسب‌وکار', val: 'b2' },
          { text: 'ناتوانی در رد اعتراضات مشتری و نهایی‌سازی فروش', val: 'b3' },
          { text: 'مواجهه با رفتارهای تهاجمی یا سلطه‌جویانه شرکای تجاری', val: 'b1' }
        ]
      },
      {
        question: 'کدام سبک نگارش کتاب را بیشتر ترجیح می‌دهید؟',
        options: [
          { text: 'راهنماهای مذاکره تاکتیکی و مدیریت بحران در جلسات', val: 'b1' },
          { text: 'مدل‌های تجربی ساختاردهی و سیستم‌های عملیاتی شرکت‌ها', val: 'b2' },
          { text: 'رویکردهای علمی فروشندگی و مهندسی ذهن مخاطب', val: 'b3' },
          { text: 'تکنیک‌های نهایی‌سازی قراردادها و کتابچه‌های مدیران ارشد', val: 'b1' }
        ]
      }
    ]
  };

  const currentQuestions = matcherQuestions[language];

  const handleMatcherAnswer = (val: string) => {
    const newAnswers = [...matcherAnswers, val];
    setMatcherAnswers(newAnswers);

    if (matcherStep < currentQuestions.length - 1) {
      setMatcherStep(matcherStep + 1);
    } else {
      // Find mode of selected book IDs (majority vote)
      const counts: Record<string, number> = {};
      let maxId = val;
      let maxCount = 0;

      newAnswers.forEach(id => {
        counts[id] = (counts[id] || 0) + 1;
        if (counts[id] > maxCount) {
          maxCount = counts[id];
          maxId = id;
        }
      });

      const matchedBook = books.find(b => b.id === maxId) || books[0];
      setMatcherResult(matchedBook);
    }
  };

  const startMatcher = () => {
    setMatcherActive(true);
    setMatcherStep(0);
    setMatcherAnswers([]);
    setMatcherResult(null);
  };

  // Search filter
  const filteredBooks = books.filter(b => 
    b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="store" className="py-24 bg-[#111727]/10 border-b border-[#222a3f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16 ${isRtl ? 'direction-rtl text-right' : 'text-left'}`}>
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#111727] border border-[#222a3f] rounded-full text-xs font-semibold text-[#ffd400]">
              {t.subtitle}
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#ffd400]">
              {t.title}
            </h2>
            <p className="text-white text-base leading-relaxed">
              {t.description}
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href="https://www.amazon.com"
                target="_blank"
                rel="noopener"
                className="px-6 py-2.5 bg-[#ffd400] text-[#0b1020] font-bold rounded-xl text-sm hover:bg-[#ffd400]/90 transition-transform"
              >
                {t.visitBtn}
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 p-6 rounded-3xl border border-[#222a3f] bg-[#111727] space-y-3">
            <h4 className="font-extrabold text-[#ffd400] text-sm uppercase tracking-wider">{isRtl ? 'حوزه‌های معرفی کتاب' : 'Key Categories Hand-Picked'}</h4>
            <ul className="space-y-2.5">
              {t.bullets.map((bullet, idx) => (
                <li key={idx} className={`flex gap-3 text-sm text-white ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
                  <span className="text-[#ffd400] font-bold">•</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Dynamic Book Finder Widget */}
        <div className="mb-16 p-8 rounded-[32px] border border-[#ffd400]/20 bg-[#111727]/80 backdrop-blur-md relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-0 w-32 h-32 bg-[#ffd400]/5 rounded-full blur-2xl" />
          
          <AnimatePresence mode="wait">
            {!matcherActive ? (
              <motion.div
                key="welcome"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={`flex flex-col md:flex-row items-center gap-6 justify-between ${isRtl ? 'md:flex-row-reverse text-right' : 'text-left'}`}
              >
                <div className={`flex gap-4 items-center ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className="p-4 rounded-2xl bg-[#ffd400]/10 border border-[#ffd400]/30 text-[#ffd400] flex-shrink-0">
                    <Compass className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#ffd400]">{t.bookMatcherTitle}</h3>
                    <p className="text-sm text-white max-w-lg mt-1">{t.bookMatcherDesc}</p>
                  </div>
                </div>
                <button
                  onClick={startMatcher}
                  className="px-6 py-3 bg-[#ffd400] text-[#0b1020] font-bold rounded-xl text-sm hover:bg-[#ffd400]/90 transition-transform flex items-center gap-2 whitespace-nowrap"
                >
                  <span>{t.startMatcher}</span>
                  <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                </button>
              </motion.div>
            ) : matcherResult ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className={`grid grid-cols-1 md:grid-cols-12 gap-6 items-center ${isRtl ? 'direction-rtl text-right' : 'text-left'}`}
              >
                <div className="md:col-span-3 flex justify-center">
                  <div className="w-36 aspect-[2/3] rounded-xl border border-[#222a3f] overflow-hidden shadow-lg shadow-[#0b1020]">
                    <img src={matcherResult.coverImage} alt={matcherResult.title} className="w-full h-full object-cover" />
                  </div>
                </div>
                
                <div className="md:col-span-9 space-y-4">
                  <div className="space-y-1">
                    <span className="text-xs font-mono text-[#ffd400] uppercase tracking-wider">{t.matcherResultTitle}</span>
                    <h3 className="text-2xl font-black text-[#ffd400]">{matcherResult.title}</h3>
                    <p className="text-xs text-white">{isRtl ? 'نویسنده:' : 'Author:'} {matcherResult.author}</p>
                  </div>
                  
                  <p className="text-sm text-white leading-relaxed">{matcherResult.description}</p>
                  
                  <div className="p-4 rounded-2xl bg-[#0b1020]/80 border border-[#222a3f] space-y-1">
                    <h5 className="text-xs font-bold text-[#ffd400] uppercase tracking-wider">{t.personalTakeawayLabel}</h5>
                    <p className="text-xs text-white italic">"{matcherResult.personalTakeaway}"</p>
                  </div>

                  <div className={`flex flex-wrap gap-4 pt-2 ${isRtl ? 'justify-start' : 'justify-start'}`}>
                    <a
                      href={matcherResult.amazonLink}
                      target="_blank"
                      rel="noopener"
                      className="px-6 py-2.5 bg-[#ffd400] text-[#0b1020] font-bold rounded-xl text-xs hover:bg-[#ffd400]/95"
                    >
                      {t.visitBtn}
                    </a>
                    <button
                      onClick={() => setSelectedBookId(matcherResult.id)}
                      className="px-6 py-2.5 bg-slate-800 text-white font-bold rounded-xl text-xs hover:bg-slate-700 border border-[#222a3f]"
                    >
                      {isRtl ? 'مشاهده نظرات کاربران' : 'Read Member Reviews'}
                    </button>
                    <button
                      onClick={startMatcher}
                      className="px-4 py-2 text-xs text-[#9fb3da] hover:text-white"
                    >
                      {t.restartMatcher}
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={matcherStep}
                initial={{ opacity: 0, x: isRtl ? -10 : 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: isRtl ? 10 : -10 }}
                className={`space-y-4 ${isRtl ? 'text-right' : 'text-left'}`}
              >
                <div className="flex justify-between text-xs text-[#9fb3da] font-mono">
                  <span>{isRtl ? 'گام سنجش' : 'Step'} {matcherStep + 1} of {currentQuestions.length}</span>
                </div>
                
                <h4 className="text-lg font-bold text-[#ffd400]">{currentQuestions[matcherStep].question}</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {currentQuestions[matcherStep].options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleMatcherAnswer(opt.val)}
                      className={`p-4 rounded-xl border text-left transition-all bg-[#0b1020]/50 border-[#222a3f] text-sm text-[#dfe4ff] hover:border-[#ffd400]/40 hover:bg-[#0b1020] ${
                        isRtl ? 'text-right' : 'text-left'
                      }`}
                    >
                      {opt.text}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Interactive Search & Bookstore Catalog List */}
        <div className="space-y-6">
          <div className={`flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between ${isRtl ? 'md:flex-row-reverse' : ''}`}>
            <h3 className={`text-xl font-bold text-[#ffd400] ${isRtl ? 'text-right' : 'text-left'}`}>
              {isRtl ? 'کتاب‌های دست‌چین شده شهرام ترقی' : 'Shahram\'s Hand-Picked Catalog'}
            </h3>
            
            {/* Search Bar */}
            <div className="relative max-w-sm w-full">
              <span className={`absolute top-1/2 -translate-y-1/2 text-[#9fb3da] ${isRtl ? 'left-4' : 'left-4'}`}>
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder={t.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full bg-[#111727] border border-[#222a3f] rounded-xl py-2.5 text-sm text-white focus:outline-none focus:border-[#ffd400]/50 ${
                  isRtl ? 'pr-11 pl-4 text-right' : 'pl-11 pr-4 text-left'
                }`}
              />
            </div>
          </div>

          {/* Catalog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredBooks.map((book) => (
              <div
                key={book.id}
                className={`p-6 rounded-[24px] border border-[#222a3f] bg-[#111727]/50 hover:border-slate-700 transition-all flex flex-col md:flex-row gap-6 relative group ${
                  isRtl ? 'md:flex-row-reverse text-right' : 'text-left'
                }`}
              >
                {/* Cover Frame */}
                <div className="w-28 aspect-[2/3] rounded-xl border border-[#222a3f]/70 overflow-hidden bg-[#0b1020] flex-shrink-0 self-center md:self-start">
                  <img src={book.coverImage} alt={book.title} className="w-full h-full object-cover" />
                </div>

                {/* Info */}
                <div className="flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className={`flex items-center gap-1.5 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                      <Star className="w-4 h-4 fill-[#ffd400] stroke-[#ffd400]" />
                      <span className="text-xs font-extrabold text-[#ffd400]">{book.stars} / 5</span>
                    </div>
                    <h4 className="text-lg font-black text-white group-hover:text-[#ffd400] transition-colors">{book.title}</h4>
                    <p className="text-xs text-[#9fb3da]">{isRtl ? 'نویسنده:' : 'Author:'} {book.author}</p>
                    <p className="text-xs text-[#9fb3da]/90 leading-relaxed line-clamp-2">{book.description}</p>
                  </div>

                  <div className={`flex flex-wrap gap-3 ${isRtl ? 'justify-start' : 'justify-start'}`}>
                    <a
                      href={book.amazonLink}
                      target="_blank"
                      rel="noopener"
                      className="px-4 py-2 bg-[#ffd400]/10 border border-[#ffd400]/20 hover:bg-[#ffd400] text-[#ffd400] hover:text-[#0b1020] font-bold rounded-lg text-xs transition-colors"
                    >
                      {t.visitBtn}
                    </a>
                    <button
                      onClick={() => setSelectedBookId(selectedBookId === book.id ? null : book.id)}
                      className="px-4 py-2 bg-[#0b1020] text-[#9fb3da] border border-[#222a3f] hover:text-white hover:border-slate-600 font-bold rounded-lg text-xs transition-colors flex items-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>{book.reviews.length} {isRtl ? 'دیدگاه' : 'Reviews'}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Review Overlay / Drawer Section */}
        <AnimatePresence>
          {selectedBookId && activeBook && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              className="mt-8 p-6 rounded-[32px] border border-[#222a3f] bg-[#111727] shadow-xl relative"
            >
              <button
                onClick={() => setSelectedBookId(null)}
                className="absolute top-4 right-4 text-xs font-mono text-[#9fb3da] hover:text-white px-3 py-1 bg-[#0b1020] rounded-xl border border-[#222a3f]"
              >
                {isRtl ? 'بستن' : 'Close'}
              </button>

              <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 ${isRtl ? 'direction-rtl text-right' : 'text-left'}`}>
                
                {/* Left Form (5 cols) */}
                <div className="lg:col-span-5 space-y-4">
                  <h4 className="text-base font-bold text-white mb-2">{isRtl ? 'ثبت دیدگاه جدید' : 'Share Your Review'}</h4>
                  <form onSubmit={handleReviewSubmit} className="space-y-3">
                    <input
                      type="text"
                      placeholder={t.reviewerNamePlaceholder}
                      value={reviewerName}
                      onChange={(e) => setReviewerName(e.target.value)}
                      required
                      className="w-full bg-[#0b1020] border border-[#222a3f] rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#ffd400]"
                    />
                    
                    {/* Rating selector */}
                    <div className={`flex items-center gap-2 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                      <span className="text-xs text-[#9fb3da]">{isRtl ? 'امتیازدهی:' : 'Rating:'}</span>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            type="button"
                            key={star}
                            onClick={() => setReviewRating(star)}
                            className="p-1"
                          >
                            <Star className={`w-4 h-4 ${star <= reviewRating ? 'fill-[#ffd400] text-[#ffd400]' : 'text-slate-600'}`} />
                          </button>
                        ))}
                      </div>
                    </div>

                    <textarea
                      placeholder={t.reviewTextPlaceholder}
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      required
                      rows={3}
                      className="w-full bg-[#0b1020] border border-[#222a3f] rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#ffd400] resize-none"
                    />

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-[#ffd400] text-[#0b1020] font-bold rounded-xl text-xs hover:bg-[#ffd400]/95 flex items-center justify-center gap-2"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{t.submitReviewBtn}</span>
                    </button>
                  </form>
                </div>

                {/* Right Reviews List (7 cols) */}
                <div className="lg:col-span-7 space-y-4">
                  <h4 className="text-base font-bold text-white mb-2">{t.reviewsHeader} ({activeBook.title})</h4>
                  <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                    {activeBook.reviews.length === 0 ? (
                      <p className="text-xs text-[#9fb3da] italic">{t.noReviewsYet}</p>
                    ) : (
                      activeBook.reviews.map((rev) => (
                        <div key={rev.id} className="p-4 rounded-xl bg-[#0b1020]/60 border border-[#222a3f]/70 space-y-2">
                          <div className={`flex items-center justify-between text-xs ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                            <span className="font-bold text-white">{rev.name}</span>
                            <span className="text-slate-500 font-mono">{rev.date}</span>
                          </div>
                          
                          {/* Rating Stars */}
                          <div className={`flex gap-0.5 ${isRtl ? 'justify-end' : 'justify-start'}`}>
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star key={i} className={`w-3 h-3 ${i < rev.rating ? 'fill-[#ffd400] text-[#ffd400]' : 'text-slate-700'}`} />
                            ))}
                          </div>

                          <p className="text-xs text-[#9fb3da] leading-relaxed">{rev.text}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
