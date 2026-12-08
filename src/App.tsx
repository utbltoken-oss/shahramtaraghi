/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Language, SectionId } from './types';
import Header from './components/Header';
import About from './components/About';
import Experience from './components/Experience';
import Academy from './components/Academy';
import Bookstore from './components/Bookstore';
import Blog from './components/Blog';
import MBTSection from './components/MBTSection';
import MBTPage from './components/MBTPage';
import YoutubePlaylists from './components/YoutubePlaylists';
import Roadmap from './components/Roadmap';
import PricingAndBooking from './components/PricingAndBooking';
import ChatyCoach from './components/ChatyCoach';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import { fetchPublicContent } from './adminApi';
import { defaultSiteContent } from './siteContent';

export default function App() {
  const [language, setLanguage] = useState<Language>('en'); // Set English as default
  const [activeSection, setActiveSection] = useState('about');
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [siteContent, setSiteContent] = useState(defaultSiteContent);
  const [contentError, setContentError] = useState('');
  const isMbtPage = currentPath === '/mbt';
  const isAdminPage = currentPath.startsWith('/admin')
    || window.location.hostname.toLowerCase().startsWith('sh.');
  const isSectionVisible = (id: string) => siteContent.sectionVisibility[id as SectionId] === true;

  useEffect(() => {
    fetchPublicContent()
      .then((content) => {
        setSiteContent(content);
        setContentError('');
      })
      .catch((cause: unknown) => {
        setContentError(cause instanceof Error ? cause.message : 'اتصال به سامانه مدیریت محتوا برقرار نشد.');
      });
  }, []);

  useEffect(() => {
    const handlePopState = () => setCurrentPath(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (isAdminPage || isMbtPage || activeSection === 'blog' || activeSection === 'academy') return;

      const sections = ['about', 'experience', 'store', 'mbt', 'youtube-playlists', 'roadmap', 'pricing'].filter(isSectionVisible);
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeSection, isAdminPage, isMbtPage, siteContent.sectionVisibility]);

  useEffect(() => {
    if (!isSectionVisible(activeSection)) setActiveSection('about');
  }, [activeSection, siteContent.sectionVisibility]);

  const goHome = () => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
      setCurrentPath('/');
    }
  };

  const openMbtPage = () => {
    window.history.pushState({}, '', '/mbt');
    setCurrentPath('/mbt');
    setActiveSection('mbt');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const scroll = () => {
      const element = document.getElementById(id);
      if (!element) return;
      const offset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    };

    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
      setCurrentPath('/');
      setTimeout(scroll, 100);
    } else {
      scroll();
    }
  };

  const handleSectionNavigate = (id: string) => {
    setActiveSection(id);
    if (id === 'blog' || id === 'academy') {
      goHome();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    scrollToSection(id);
  };

  const handleBookClick = () => {
    setActiveSection('pricing');
    goHome();
    const scrollToPricing = () => {
      const element = document.getElementById('pricing');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    };

    const element = document.getElementById('pricing');
    if (element) {
      scrollToPricing();
    } else {
      setTimeout(scrollToPricing, 100);
    }
  };

  const isRtl = language === 'fa';

  if (isAdminPage) return <AdminPanel />;

  return (
    <div className={`min-h-screen bg-[#0b1020] text-[#eaf1ff] font-sans overflow-x-hidden antialiased ${
      isRtl ? 'direction-rtl text-right' : 'direction-ltr text-left'
    }`}>
      {/* Header Navigation */}
      <Header
        language={language}
        setLanguage={setLanguage}
        activeSection={activeSection}
        sectionVisibility={siteContent.sectionVisibility}
        setActiveSection={setActiveSection}
        onSectionNavigate={handleSectionNavigate}
      />

      {/* Main Core View Modules */}
      <main className="relative">
        {isMbtPage && isSectionVisible('mbt') ? (
          <MBTPage language={language} onBackHome={() => handleSectionNavigate('mbt')} />
        ) : activeSection === 'blog' && isSectionVisible('blog') ? (
          <div className="pt-20 min-h-[calc(100vh-120px)]">
            <Blog language={language} posts={siteContent.blogPosts} />
          </div>
        ) : activeSection === 'academy' && isSectionVisible('academy') ? (
          <div className="pt-20 min-h-[calc(100vh-120px)]">
            <Academy language={language} />
          </div>
        ) : (
          <>
            {isSectionVisible('about') && <About language={language} />}
            {isSectionVisible('experience') && <Experience language={language} />}
            {isSectionVisible('store') && <Bookstore language={language} />}
            {isSectionVisible('mbt') && <MBTSection language={language} onOpenMbt={openMbtPage} />}
            {isSectionVisible('youtube-playlists') && <YoutubePlaylists language={language} items={siteContent.youtubeItems} />}
            {isSectionVisible('roadmap') && <Roadmap language={language} />}
            {isSectionVisible('pricing') && <PricingAndBooking language={language} />}
          </>
        )}
      </main>

      {contentError && (
        <div role="status" className="fixed bottom-4 left-4 z-[60] max-w-sm rounded-xl border border-amber-400/30 bg-[#11192e] p-3 text-xs text-amber-100 shadow-xl">
          محتوای ذخیره‌شده بارگذاری نشد؛ نمایش نسخه پیش‌فرض ادامه دارد. {contentError}
        </div>
      )}

      {/* Persistent Bilingual AI Coaching Chaty Widget */}
      <ChatyCoach language={language} />

      {/* Beautiful Crafted Footer */}
      <Footer 
        language={language} 
        sectionVisibility={siteContent.sectionVisibility}
        setActiveSection={setActiveSection} 
        onBookClick={handleBookClick} 
      />
    </div>
  );
}
