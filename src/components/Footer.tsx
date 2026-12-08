/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Youtube, 
  Send, 
  Instagram, 
  Linkedin, 
  Mail, 
  Phone,
  ArrowUp, 
  GraduationCap, 
  BookOpen, 
  Calendar, 
  ChevronRight, 
  ChevronLeft 
} from 'lucide-react';
import { Language, SectionId } from '../types';

interface FooterProps {
  language: Language;
  sectionVisibility: Record<SectionId, boolean>;
  setActiveSection: (sec: string) => void;
  onBookClick: () => void;
}

export default function Footer({ language, sectionVisibility, setActiveSection, onBookClick }: FooterProps) {
  const isRtl = language === 'fa';

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    if (id === 'blog' || id === 'academy') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
      return;
    }

    const scrollToElement = () => {
      const element = document.getElementById(id);
      if (element) {
        const offset = 90;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    };

    const element = document.getElementById(id);
    if (element) {
      scrollToElement();
    } else {
      setTimeout(scrollToElement, 100);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // Content translations
  const content = {
    en: {
      aboutText: 'Speaker, Executive Coach & Founder of Web3-based educational solutions and systems. Empowering entrepreneurs to transition from speculation to sustainable business models.',
      ctaTitle: 'Ready to Scale Your Venture?',
      ctaDesc: 'Schedule a private diagnostic and strategy consultation session directly with Shahram Taraghi.',
      ctaBtn: 'Book Private Consultation',
      linksTitle: 'Navigation',
      academyTitle: 'Academy Portals',
      booksTitle: 'Key Publications',
      copyright: 'All rights reserved.',
      backToTop: 'Back to Top',
      momentum: 'Designed for Business Momentum',
      about: 'About Me',
      experience: 'Professional Path',
      academy: 'UTBL Academy',
      store: 'Bookstore',
      blog: 'Insights Blog',
      videos: 'Videos & Playlists',
      pricing: 'Booking & Rates',
      academy1: 'Web3 & Blockchain Fundamentals',
      academy2: 'Decentralized Finance (DeFi) Systems',
      academy3: 'Algorithmic Trading Models',
      academy4: 'On-Chain Verified Certification',
      book1: 'Commercial Encounters',
      book2: 'How a Real Business Begins',
      book3: 'Techniques of Salesmanship',
    },
    fa: {
      aboutText: 'سخنران، مربی ارشد کسب‌وکار و بنیان‌گذار سیستم‌ها و برنامه‌های آموزشی مبتنی بر وب۳ در انگلستان. توانمندسازی کارآفرینان برای گذار از بازارهای نوسانی به مدل‌های تجاری پایدار.',
      ctaTitle: 'برای شتاب‌دهی به کسب‌وکار خود آماده‌اید؟',
      ctaDesc: 'یک جلسه مشاوره عارضه‌یابی و استراتژی اختصاصی را به‌صورت مستقیم با شهرام ترقی تنظیم کنید.',
      ctaBtn: 'رزرو جلسه مشاوره اختصاصی',
      linksTitle: 'بخش‌های سایت',
      academyTitle: 'پورتال‌های آکادمی',
      booksTitle: 'آثار و انتشارات کلیدی',
      copyright: 'تمامی حقوق محفوظ است.',
      backToTop: 'بازگشت به بالا',
      momentum: 'طراحی شده برای شتاب و پویایی کسب‌وکار',
      about: 'درباره من',
      experience: 'مسیر حرفه‌ای',
      academy: 'آکادمی UTBL',
      store: 'فروشگاه کتاب',
      blog: 'وبلاگ تخصصی',
      videos: 'ویدیوها و لیست‌های پخش',
      pricing: 'رزرو وقت و تعرفه‌ها',
      academy1: 'مبانی وب۳ و فناوری بلاکچین',
      academy2: 'سیستم‌های مالی غیرمتمرکز (DeFi)',
      academy3: 'مدل‌های تریدینگ الگوریتمی',
      academy4: 'مدارک تایید شده روی شبکه (On-Chain)',
      book1: 'برخوردهای تجاری: مذاکرات استراتژیک',
      book2: 'یک کسب‌وکار واقعی چگونه شروع می‌شود',
      book3: 'تکنیک‌های علمی فروشندگی',
    }
  };

  const t = content[language];

  return (
    <footer className="relative bg-[#070b19] border-t border-[#1e293b] text-slate-300 pt-20 pb-12 overflow-hidden z-20">
      {/* Absolute Decorative Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#ffd400]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#3b82f6]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Section: CTA Card */}
        <div className="mb-16">
          <div className={`relative p-8 md:p-10 rounded-3xl bg-gradient-to-r from-[#11192e] to-[#0d1425] border border-[#222a3f] overflow-hidden shadow-2xl ${
            isRtl ? 'text-right' : 'text-left'
          }`}>
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#ffd400]/10 to-transparent rounded-full blur-3xl pointer-events-none" />
            
            <div className={`flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative z-10 ${
              isRtl ? 'lg:flex-row-reverse' : 'lg:flex-row'
            }`}>
              <div className="max-w-2xl space-y-3">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wider text-[#ffd400] bg-[#ffd400]/10 ${
                  isRtl ? 'flex-row-reverse' : 'flex-row'
                }`}>
                  <Calendar className="w-3.5 h-3.5" />
                  {isRtl ? 'جلسات عارضه‌یابی اختصاصی' : 'EXCLUSIVE DIAGNOSTIC SESSIONS'}
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white leading-tight">
                  {t.ctaTitle}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {t.ctaDesc}
                </p>
              </div>
              <div className="flex-shrink-0">
                <button
                  onClick={onBookClick}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#ffd400] to-[#f5c400] text-[#070b19] font-black text-sm tracking-wide shadow-lg shadow-[#ffd400]/10 hover:shadow-[#ffd400]/25 hover:from-white hover:to-white hover:text-[#070b19] active:scale-98 transition-all duration-300"
                >
                  <span>{t.ctaBtn}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Section: Main Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-[#1e293b]/60 ${
          isRtl ? 'text-right' : 'text-left'
        }`}>
          
          {/* Column 1: Brand details & Socials */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h4 className="text-base font-black text-white tracking-wider font-sans uppercase">
                {isRtl ? 'شهرام ترقی' : 'SHAHRAM TARAGHI'}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                {t.aboutText}
              </p>
            </div>

            {/* Direct Contact Info */}
            <div className="space-y-2.5 pt-3 border-t border-[#222a3f]/60">
              <div className={`flex items-center gap-2.5 text-xs text-slate-300 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                <Mail className="w-4 h-4 text-[#ffd400] flex-shrink-0" />
                <a href="mailto:info@shahramtaraghi.com" className="hover:text-[#ffd400] transition-colors">
                  info@shahramtaraghi.com
                </a>
              </div>
              <div className={`flex items-center gap-2.5 text-xs text-slate-300 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                <Phone className="w-4 h-4 text-[#ffd400] flex-shrink-0" />
                <a href="tel:+989391179390" className="hover:text-[#ffd400] transition-colors dir-ltr font-mono">
                  +98 939 117 9390
                </a>
              </div>
            </div>
            
            {/* Highly Polished Social Icons */}
            <div className={`flex flex-wrap gap-3 ${isRtl ? 'justify-start' : 'justify-start'}`}>
              <a 
                href="https://www.youtube.com/@UniTbl/playlists" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-[#11192e] border border-[#222a3f] flex items-center justify-center text-slate-400 hover:text-[#ff0000] hover:border-[#ff0000]/40 hover:bg-[#ff0000]/5 hover:shadow-[0_0_15px_rgba(255,0,0,0.1)] transition-all duration-300"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a 
                href="https://t.me/UniTbl" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-[#11192e] border border-[#222a3f] flex items-center justify-center text-slate-400 hover:text-[#0088cc] hover:border-[#0088cc]/40 hover:bg-[#0088cc]/5 hover:shadow-[0_0_15px_rgba(0,136,204,0.1)] transition-all duration-300"
                aria-label="Telegram"
              >
                <Send className="w-4 h-4 translate-x-[-1px] translate-y-[0px] rotate-[-25deg]" />
              </a>
              <a 
                href="https://instagram.com/UniTbl" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-[#11192e] border border-[#222a3f] flex items-center justify-center text-slate-400 hover:text-[#e1306c] hover:border-[#e1306c]/40 hover:bg-[#e1306c]/5 hover:shadow-[0_0_15px_rgba(225,48,108,0.1)] transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-xl bg-[#11192e] border border-[#222a3f] flex items-center justify-center text-slate-400 hover:text-[#0a66c2] hover:border-[#0a66c2]/40 hover:bg-[#0a66c2]/5 hover:shadow-[0_0_15px_rgba(10,102,194,0.1)] transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="mailto:info@shahramtaraghi.com" 
                className="w-10 h-10 rounded-xl bg-[#11192e] border border-[#222a3f] flex items-center justify-center text-slate-400 hover:text-[#ffd400] hover:border-[#ffd400]/40 hover:bg-[#ffd400]/5 hover:shadow-[0_0_15px_rgba(255,212,0,0.1)] transition-all duration-300"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-6">
            <h4 className="text-sm font-black text-white tracking-widest uppercase pb-1 border-b border-[#222a3f]/60 inline-block">
              {t.linksTitle}
            </h4>
            <ul className="space-y-3.5">
              {[
                { id: 'about', label: t.about },
                { id: 'experience', label: t.experience },
                { id: 'academy', label: t.academy },
                { id: 'store', label: t.store },
                { id: 'blog', label: t.blog },
                { id: 'youtube-playlists', label: t.videos },
                { id: 'pricing', label: t.pricing },
              ].filter((item) => sectionVisibility[item.id as SectionId]).map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`group inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-[#ffd400] transition-colors ${
                      isRtl ? 'flex-row-reverse' : 'flex-row'
                    }`}
                  >
                    {isRtl ? (
                      <ChevronLeft className="w-3.5 h-3.5 text-[#222a3f] group-hover:text-[#ffd400] transition-colors" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5 text-[#222a3f] group-hover:text-[#ffd400] transition-colors" />
                    )}
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Academy Highlights */}
          <div className="space-y-6">
            <h4 className="text-sm font-black text-white tracking-widest uppercase pb-1 border-b border-[#222a3f]/60 inline-block">
              {t.academyTitle}
            </h4>
            <ul className="space-y-4">
              {[t.academy1, t.academy2, t.academy3, t.academy4].map((item, index) => (
                <li key={index} className="flex gap-2.5 items-start">
                  <GraduationCap className="w-4 h-4 text-[#ffd400] flex-shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-400 leading-normal">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Key Publications */}
          <div className="space-y-6">
            <h4 className="text-sm font-black text-white tracking-widest uppercase pb-1 border-b border-[#222a3f]/60 inline-block">
              {t.booksTitle}
            </h4>
            <ul className="space-y-4">
              {[t.book1, t.book2, t.book3].map((item, index) => (
                <li key={index} className="flex gap-2.5 items-start">
                  <BookOpen className="w-4 h-4 text-[#ffd400] flex-shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-400 leading-normal">{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Section: Copyright & Back to Top */}
        <div className={`pt-8 mt-4 flex flex-col md:flex-row items-center justify-between gap-6 text-[11px] font-mono text-slate-500 relative z-10 ${
          isRtl ? 'md:flex-row-reverse' : 'md:flex-row'
        }`}>
          <div className={`flex flex-wrap items-center gap-3 md:gap-4 ${isRtl ? 'flex-row-reverse text-right' : 'flex-row text-left'}`}>
            <span>© {new Date().getFullYear()} SHAHRAM TARAGHI. {t.copyright}</span>
            <span className="hidden sm:inline text-slate-700">•</span>
            <span className="text-[#ffd400]/60">{t.momentum}</span>
          </div>

          <button
            onClick={scrollToTop}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#11192e] border border-[#222a3f] text-slate-400 hover:text-[#ffd400] hover:border-[#ffd400]/40 transition-all duration-300 shadow-md ${
              isRtl ? 'flex-row-reverse' : 'flex-row'
            }`}
          >
            <span>{t.backToTop}</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
