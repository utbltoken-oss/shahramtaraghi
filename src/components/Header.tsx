/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, Globe, User, Briefcase, GraduationCap, BookOpen, HelpCircle, Youtube, FileText } from 'lucide-react';
import { Language, SectionId } from '../types';
import { navigationTranslations } from '../data';

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  activeSection: string;
  sectionVisibility: Record<SectionId, boolean>;
  setActiveSection: (sec: string) => void;
  onSectionNavigate?: (sec: string) => void;
}

export default function Header({
  language,
  setLanguage,
  activeSection,
  sectionVisibility,
  setActiveSection,
  onSectionNavigate,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const t = navigationTranslations[language];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'about', label: language === 'en' ? 'About' : 'درباره من', icon: <User className="w-5 h-5" /> },
    { id: 'experience', label: t.experience, icon: <Briefcase className="w-5 h-5" /> },
    { id: 'academy', label: 'UTBL', icon: <GraduationCap className="w-5 h-5" /> },
    { id: 'store', label: t.store, icon: <BookOpen className="w-5 h-5" /> },
    { id: 'blog', label: language === 'en' ? 'Blog' : 'وبلاگ', icon: <FileText className="w-5 h-5" /> },
    { id: 'mbt', label: 'MBT', icon: <Briefcase className="w-5 h-5" /> },
    { id: 'youtube-playlists', label: language === 'en' ? 'Videos' : 'ویدیوها', icon: <Youtube className="w-5 h-5" /> },
  ].filter((item) => sectionVisibility[item.id as SectionId]);

  const handleNavClick = (id: string) => {
    if (onSectionNavigate) {
      onSectionNavigate(id);
      return;
    }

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
      // If element is not in DOM yet (e.g. we were on standalone Blog page), wait for App to mount it
      setTimeout(scrollToElement, 100);
    }
  };

  const isRtl = language === 'fa';

  return (
    <>
      {/* Top Main Navigation Bar for Desktop & Mobile Header */}
      <header
        id="dtr-main-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0b1020]/95 backdrop-blur-md border-b border-[#222a3f]/80 py-3.5 shadow-xl shadow-black/10'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex items-center justify-between ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
            {/* Logo Brand Brand Name */}
            <div className="flex items-center">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="font-black text-sm sm:text-base tracking-wide text-white hover:text-[#ffd400] transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#ffd400] animate-pulse"></span>
                <span>SHAHRAM TARAGHI</span>
              </a>
            </div>

            {/* Desktop Navigation Links */}
            <nav className={`hidden md:flex items-center gap-1.5 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3.5 py-2 text-sm font-semibold rounded-xl transition-all duration-200 relative group ${
                    activeSection === item.id
                      ? 'text-[#ffd400] bg-[#111727]/90 border border-[#222a3f]'
                      : 'text-[#eaf1ff] hover:text-[#ffd400] hover:bg-slate-800/30'
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {activeSection === item.id && (
                    <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#ffd400] shadow-[0_0_8px_#ffd400]" />
                  )}
                </button>
              ))}
            </nav>

            {/* Header Actions for Desktop (Language + YouTube + Booking) */}
            <div className={`flex items-center gap-3.5 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
              {/* YouTube Channel Join */}
              <a
                href="https://www.youtube.com/@UniTbl/playlists"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#222a3f] text-[#eaf1ff] hover:text-[#ff0000] hover:border-[#ff0000]/40 bg-[#111727]/50 hover:bg-[#111727]/80 transition-all text-xs font-bold shadow-sm shadow-[#ff0000]/5 hover:shadow-[#ff0000]/15"
              >
                <Youtube className="w-4 h-4 text-[#ff0000]" />
                <span>{language === 'fa' ? 'یوتیوب' : 'YouTube'}</span>
              </a>

              {/* Language Switcher */}
              <button
                onClick={() => setLanguage(language === 'en' ? 'fa' : 'en')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#222a3f] text-[#eaf1ff] hover:text-[#ffd400] hover:border-[#ffd400]/40 bg-[#111727]/50 hover:bg-[#111727]/80 transition-all text-xs font-bold"
              >
                <Globe className="w-4 h-4 text-[#ffd400]" />
                <span>{t.langToggle}</span>
              </button>

            </div>
          </div>
        </div>
      </header>

      {/* App-like Responsive Bottom Navigation Deck for Smartphone Screens */}
      <div className="md:hidden fixed bottom-6 left-4 right-4 z-40 bg-[#0d1527]/95 backdrop-blur-lg border border-[#222a3f] shadow-[0_12px_40px_rgba(0,0,0,0.6)] rounded-2xl px-2 py-1.5 flex justify-around items-center">
        {navItems.filter((item) => ['about', 'academy', 'store', 'blog'].includes(item.id)).map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="flex flex-col items-center justify-center py-1 px-1.5 rounded-xl transition-all duration-300 relative"
              style={{ minWidth: '55px' }}
            >
              {/* Animated active backdrop highlight */}
              {isActive && (
                <span className="absolute inset-0 bg-[#ffd400]/5 border border-[#ffd400]/10 rounded-xl -z-10 animate-fade-in" />
              )}
              
              <div className={`transition-transform duration-300 ${isActive ? 'text-[#ffd400] scale-110' : 'text-[#9fb3da]'}`}>
                {item.icon}
              </div>
              
              <span className={`text-[9px] mt-1 font-bold transition-colors duration-300 ${isActive ? 'text-white' : 'text-[#9fb3da]/80'}`}>
                {item.id === 'about' ? (language === 'en' ? 'About' : 'بیو') : item.label.split(' ')[0]}
              </span>

              {/* Glowing active indicator dot */}
              {isActive && (
                <span className="absolute -top-1 w-1 h-1 rounded-full bg-[#ffd400] shadow-[0_0_6px_#ffd400]" />
              )}
            </button>
          );
        })}
      </div>
    </>
  );
}
