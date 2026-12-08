/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Filter,
  HelpCircle,
  MessageCircle,
  Send,
  Sparkles,
} from 'lucide-react';
import { Language } from '../types';
import mbtLogo from '../../assets/LOGO MBT PNG.png';

interface MBTPageProps {
  language: Language;
  onBackHome: () => void;
}

const phone = '989391179390';

const copy = {
  en: {
    back: 'Back to home',
    eyebrow: 'Modiran Bartar Technology',
    title: 'Website, mobile app, and custom software development for business growth',
    intro:
      'MBT builds scalable digital products for companies, stores, startups, and organizations: from corporate websites and online stores to CRM, management dashboards, internal automation, and mobile applications.',
    portfolioLabel: 'Portfolio filter',
    portfolioTitle: 'Project samples',
    portfolioFeedLabel: 'Live portfolio feed',
    visitProject: 'Visit website',
    orderTitle: 'Dedicated project order chat',
    companyLabel: 'Organization type',
    serviceLabel: 'Required service',
    timelineLabel: 'Preferred timeline',
    detailsLabel: 'Project details',
    detailsPlaceholder: 'Write a few lines about features, audience, budget, or similar examples...',
    send: 'Send request on WhatsApp',
    faqTitle: 'Quick FAQ',
    faqPrefix: 'Hello,',
    faqSuffix: 'Please guide me.',
    messageGreeting: 'Hello, I would like a consultation for MBT services.',
    messageCompany: 'Organization type',
    messageService: 'Required service',
    messageTimeline: 'Preferred timeline',
    messageDetails: 'Details',
    services: [
      'Corporate website design',
      'Online store',
      'Mobile application',
      'Management CRM',
      'Organizational automation',
      'SEO and content production',
      'Custom support and development',
      'Reporting dashboard',
    ],
    companyTypes: ['Private company', 'Store', 'Startup', 'Organization / office', 'Personal / individual brand'],
    timelines: ['Urgent', 'Less than one month', 'One to three months', 'Research stage'],
    categories: [
      { id: 'all', label: 'All' },
      { id: 'exchange', label: 'Exchange' },
      { id: 'real-estate', label: 'Real estate' },
      { id: 'commerce', label: 'Store' },
      { id: 'corporate', label: 'Corporate' },
      { id: 'accounting', label: 'Accounting' },
      { id: 'personal', label: 'Personal' },
      { id: 'tourism', label: 'Tourism' },
      { id: 'beauty', label: 'Beauty' },
    ],
    portfolioItems: [
      { title: 'Sattar Travel', category: 'exchange', status: 'Exchange and currency services', url: 'https://sattartravel.com' },
      { title: 'Nimani', category: 'real-estate', status: 'Real estate platform', url: 'https://nimani.co' },
      { title: 'Chamcoo', category: 'corporate', status: 'Corporate and industrial services', url: 'https://chamcoo.com' },
      { title: 'Melal Home', category: 'real-estate', status: 'Real estate services', url: 'https://melalhome.com' },
      { title: 'Mehr Bastan', category: 'accounting', status: 'Accounting and software company', url: 'http://mehrbastan.net' },
      { title: 'Bahar BHB', category: 'personal', status: 'Personal website and resume', url: 'https://baharbhb.online' },
      { title: 'Booking Asia Travel', category: 'tourism', status: 'Tourism and hotel booking website', url: 'https://bookingasiatravel.com' },
      { title: 'MS Traveling', category: 'tourism', status: 'Travel and tourism website', url: 'https://mstraveling.com' },
      { title: 'Sangab', category: 'corporate', status: 'Corporate and industrial services', url: 'https://sangab.co' },
      { title: 'Zen Iran', category: 'beauty', status: 'Beauty and cosmetics services', url: 'https://zenairan.com' },
      { title: 'Import Company', category: 'corporate', status: 'Corporate and industrial services', url: 'https://importcompany.org' },
      { title: 'Loopra Store', category: 'commerce', status: 'Online store website', url: 'https://store.loopra.org' },
    ],
    faqs: [
      'I need consultation for a corporate website',
      'I need pricing and timeline for a mobile app',
      'I need a discovery session for enterprise CRM',
      'I need guidance for an online store and payment integration',
    ],
  },
  fa: {
    back: 'بازگشت به صفحه اصلی',
    eyebrow: 'مدیران برتر تکنولوژی',
    title: 'طراحی وب سایت، اپلیکیشن و نرم افزار اختصاصی برای رشد کسب وکار',
    intro:
      'MBT برای شرکت ها، فروشگاه ها، استارتاپ ها و سازمان ها محصول دیجیتال قابل توسعه می سازد: از سایت معرفی و فروشگاه اینترنتی تا CRM، داشبورد مدیریتی، اتوماسیون داخلی و اپلیکیشن موبایل.',
    portfolioLabel: 'فیلتر پرتفولیو',
    portfolioTitle: 'نمونه پروژه ها',
    portfolioFeedLabel: 'فید زنده پرتفولیو',
    visitProject: 'مشاهده سایت',
    orderTitle: 'چت اختصاصی سفارش پروژه',
    companyLabel: 'نوع مجموعه',
    serviceLabel: 'خدمت مورد نیاز',
    timelineLabel: 'زمان مدنظر',
    detailsLabel: 'توضیحات پروژه',
    detailsPlaceholder: 'چند خط درباره امکانات، مخاطبان، بودجه یا نمونه های مشابه بنویسید...',
    send: 'ارسال درخواست در واتساپ',
    faqTitle: 'سوالات متداول سریع',
    faqPrefix: 'سلام،',
    faqSuffix: 'لطفا راهنمایی بفرمایید.',
    messageGreeting: 'سلام، برای سفارش خدمات MBT درخواست مشاوره دارم.',
    messageCompany: 'نوع مجموعه',
    messageService: 'خدمت مورد نیاز',
    messageTimeline: 'زمان مدنظر',
    messageDetails: 'توضیحات',
    services: [
      'طراحی سایت شرکتی',
      'فروشگاه اینترنتی',
      'اپلیکیشن موبایل',
      'CRM مدیریتی',
      'اتوماسیون سازمانی',
      'سئو و تولید محتوا',
      'پشتیبانی و توسعه اختصاصی',
      'داشبورد گزارش گیری',
    ],
    companyTypes: ['شرکت خصوصی', 'فروشگاه', 'استارتاپ', 'سازمان / اداره', 'شخصی / برند فردی'],
    timelines: ['فوری', 'کمتر از یک ماه', 'یک تا سه ماه', 'در مرحله بررسی'],
    categories: [
      { id: 'all', label: 'همه' },
      { id: 'exchange', label: 'صرافی' },
      { id: 'real-estate', label: 'املاک' },
      { id: 'commerce', label: 'فروشگاهی' },
      { id: 'corporate', label: 'شرکتی' },
      { id: 'accounting', label: 'حسابداری' },
      { id: 'personal', label: 'شخصی' },
      { id: 'tourism', label: 'گردشگری' },
      { id: 'beauty', label: 'زیبایی' },
    ],
    portfolioItems: [
      { title: 'Sattar Travel', category: 'exchange', status: 'خدمات صرافی و ایکسچنج', url: 'https://sattartravel.com' },
      { title: 'Nimani', category: 'real-estate', status: 'املاک و مستغلات', url: 'https://nimani.co' },
      { title: 'Chamcoo', category: 'corporate', status: 'شرکتی و خدمات صنعتی', url: 'https://chamcoo.com' },
      { title: 'Melal Home', category: 'real-estate', status: 'املاک و مستغلات', url: 'https://melalhome.com' },
      { title: 'Mehr Bastan', category: 'accounting', status: 'شرکت حسابداری و نرم افزار', url: 'http://mehrbastan.net' },
      { title: 'Bahar BHB', category: 'personal', status: 'سایت شخصی و رزومه', url: 'https://baharbhb.online' },
      { title: 'Booking Asia Travel', category: 'tourism', status: 'سایت توریستی و رزرو هتل', url: 'https://bookingasiatravel.com' },
      { title: 'MS Traveling', category: 'tourism', status: 'سایت گردشگری و توریستی', url: 'https://mstraveling.com' },
      { title: 'Sangab', category: 'corporate', status: 'شرکتی و خدمات صنعتی', url: 'https://sangab.co' },
      { title: 'Zen Iran', category: 'beauty', status: 'خدمات زیبایی و آرایشی', url: 'https://zenairan.com' },
      { title: 'Import Company', category: 'corporate', status: 'شرکتی و خدمات صنعتی', url: 'https://importcompany.org' },
      { title: 'Loopra Store', category: 'commerce', status: 'سایت فروشگاهی', url: 'https://store.loopra.org' },
    ],
    faqs: [
      'برای طراحی سایت شرکتی مشاوره می خواهم',
      'برای ساخت اپلیکیشن موبایل قیمت و زمان می خواهم',
      'برای CRM مدیریتی سازمانی جلسه بررسی نیاز دارم',
      'برای فروشگاه اینترنتی و اتصال پرداخت راهنمایی می خواهم',
    ],
  },
};

function whatsappUrl(message: string) {
  return `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(message)}`;
}

export default function MBTPage({ language, onBackHome }: MBTPageProps) {
  const isRtl = language === 'fa';
  const t = copy[language];
  const [category, setCategory] = useState('all');
  const [companyType, setCompanyType] = useState(t.companyTypes[0]);
  const [serviceType, setServiceType] = useState(t.services[0]);
  const [timeline, setTimeline] = useState(t.timelines[0]);
  const [details, setDetails] = useState('');
  const [hoveredPortfolioTitle, setHoveredPortfolioTitle] = useState<string | null>(null);

  useEffect(() => {
    setCompanyType(copy[language].companyTypes[0]);
    setServiceType(copy[language].services[0]);
    setTimeline(copy[language].timelines[0]);
  }, [language]);

  const filteredPortfolio = useMemo(
    () => t.portfolioItems.filter((item) => category === 'all' || item.category === category),
    [category, t.portfolioItems],
  );

  const hoveredPortfolioItem = useMemo(
    () => t.portfolioItems.find((item) => item.title === hoveredPortfolioTitle),
    [hoveredPortfolioTitle, t.portfolioItems],
  );

  const orderMessage = [
    t.messageGreeting,
    `${t.messageCompany}: ${companyType}`,
    `${t.messageService}: ${serviceType}`,
    `${t.messageTimeline}: ${timeline}`,
    details.trim() ? `${t.messageDetails}: ${details.trim()}` : '',
  ].filter(Boolean).join('\n');

  return (
    <div className={`pt-28 pb-24 min-h-screen bg-[#0b1020] ${isRtl ? 'direction-rtl text-right' : 'direction-ltr text-left'}`}>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-[#9fb3da] hover:text-[#ffd400] transition"
        >
          <ArrowLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
          {t.back}
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#ffd400]/25 bg-[#ffd400]/10 px-3 py-1.5 text-xs font-black text-[#ffd400]">
              <Sparkles className="w-4 h-4" />
              {t.eyebrow}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-white">
              {t.title}
            </h1>
            <p className="max-w-3xl text-lg leading-9 text-[#dfe4ff]">
              {t.intro}
            </p>
          </div>

          <div className="lg:col-span-5">
            <img
              src={mbtLogo}
              alt={t.eyebrow}
              className="w-full object-contain"
            />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-7">
          <div>
            <div className="flex items-center gap-2 text-[#ffd400] text-sm font-black mb-2">
              <Filter className="w-4 h-4" />
              {t.portfolioLabel}
            </div>
            <h2 className="text-3xl font-black text-white">{t.portfolioTitle}</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {t.categories.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCategory(item.id)}
                className={`rounded-xl border px-4 py-2 text-sm font-bold transition ${
                  category === item.id
                    ? 'border-[#ffd400] bg-[#ffd400] text-[#0b1020]'
                    : 'border-[#222a3f] bg-[#111727] text-[#dfe4ff] hover:border-[#ffd400]/50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#222a3f] bg-[#111727] px-3 py-1.5 text-xs font-black text-[#9fb3da]">
          <span className="h-2 w-2 rounded-full bg-[#25d366]" />
          {t.portfolioFeedLabel}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          {filteredPortfolio.map((item) => (
            <article
              key={item.title}
              onMouseEnter={() => setHoveredPortfolioTitle(item.title)}
              onMouseLeave={() => setHoveredPortfolioTitle(null)}
              className="group rounded-2xl border border-[#222a3f] bg-[#111727]/70 p-5 transition hover:-translate-y-1 hover:border-[#ffd400]/60 hover:bg-[#151d33]"
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#ffd400]/20 bg-[#ffd400]/10 text-[#ffd400]">
                  <ExternalLink className="w-5 h-5" />
                </div>
                <span className="rounded-full border border-[#222a3f] px-3 py-1 text-xs font-bold text-[#9fb3da]">
                  {t.categories.find((portfolioCategory) => portfolioCategory.id === item.category)?.label}
                </span>
              </div>
              <h3 className="text-lg font-black text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-[#9fb3da]">{item.status}</p>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#ffd400] transition hover:text-white"
              >
                {t.visitProject}
                <ExternalLink className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>

        {hoveredPortfolioItem && (
          <div className="pointer-events-none fixed inset-0 z-50 hidden items-center justify-center bg-[#020617]/55 px-8 backdrop-blur-sm lg:flex">
            <div className="w-full max-w-6xl overflow-hidden rounded-2xl border border-[#ffd400]/35 bg-[#0b1020] shadow-2xl shadow-black/60">
              <div className="flex items-center justify-between gap-4 border-b border-[#222a3f] bg-[#111727] px-5 py-3">
                <div>
                  <h3 className="text-base font-black text-white">{hoveredPortfolioItem.title}</h3>
                  <p className="text-xs font-bold text-[#9fb3da]">{hoveredPortfolioItem.url}</p>
                </div>
                <span className="rounded-full border border-[#ffd400]/25 bg-[#ffd400]/10 px-3 py-1 text-xs font-black text-[#ffd400]">
                  Desktop preview
                </span>
              </div>
              <div className="relative h-[585px] overflow-hidden bg-white xl:h-[738px]">
                <iframe
                  src={hoveredPortfolioItem.url}
                  title={`${hoveredPortfolioItem.title} desktop homepage preview`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  sandbox="allow-forms allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
                  className="absolute left-1/2 top-0 h-[900px] w-[1440px] -translate-x-1/2 origin-top scale-[0.65] bg-white xl:scale-[0.82]"
                />
              </div>
            </div>
          </div>
        )}
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 rounded-[28px] border border-[#222a3f] bg-[#111727]/70 p-5 sm:p-7">
            <div className="flex items-center gap-2 text-[#ffd400] text-sm font-black mb-4">
              <MessageCircle className="w-4 h-4" />
              {t.orderTitle}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="space-y-2">
                <span className="text-sm font-bold text-[#dfe4ff]">{t.companyLabel}</span>
                <select value={companyType} onChange={(e) => setCompanyType(e.target.value)} className="w-full rounded-xl border border-[#222a3f] bg-[#0b1020] px-4 py-3 text-white outline-none focus:border-[#ffd400]">
                  {t.companyTypes.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className="space-y-2">
                <span className="text-sm font-bold text-[#dfe4ff]">{t.serviceLabel}</span>
                <select value={serviceType} onChange={(e) => setServiceType(e.target.value)} className="w-full rounded-xl border border-[#222a3f] bg-[#0b1020] px-4 py-3 text-white outline-none focus:border-[#ffd400]">
                  {t.services.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className="space-y-2 sm:col-span-2">
                <span className="text-sm font-bold text-[#dfe4ff]">{t.timelineLabel}</span>
                <select value={timeline} onChange={(e) => setTimeline(e.target.value)} className="w-full rounded-xl border border-[#222a3f] bg-[#0b1020] px-4 py-3 text-white outline-none focus:border-[#ffd400]">
                  {t.timelines.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className="space-y-2 sm:col-span-2">
                <span className="text-sm font-bold text-[#dfe4ff]">{t.detailsLabel}</span>
                <textarea
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  rows={5}
                  placeholder={t.detailsPlaceholder}
                  className="w-full resize-none rounded-xl border border-[#222a3f] bg-[#0b1020] px-4 py-3 text-white outline-none focus:border-[#ffd400]"
                />
              </label>
            </div>
            <a
              href={whatsappUrl(orderMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-[#25d366] px-6 py-3.5 text-sm font-black text-[#06140a] transition hover:bg-white"
            >
              <Send className="w-5 h-5" />
              {t.send}
            </a>
          </div>

          <div className="lg:col-span-5 rounded-[28px] border border-[#222a3f] bg-[#111727]/70 p-5 sm:p-7">
            <div className="flex items-center gap-2 text-[#ffd400] text-sm font-black mb-4">
              <HelpCircle className="w-4 h-4" />
              {t.faqTitle}
            </div>
            <div className="space-y-3">
              {t.faqs.map((faq) => (
                <a
                  key={faq}
                  href={whatsappUrl(`${t.faqPrefix} ${faq}. ${t.faqSuffix}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[#222a3f] bg-[#0b1020]/75 p-4 text-sm font-bold text-[#eaf1ff] transition hover:border-[#25d366]/60 hover:text-white"
                >
                  <span>{faq}</span>
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-[#25d366]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
