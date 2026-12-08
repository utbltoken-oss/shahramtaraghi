/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, Calendar, ChevronDown, Award, Lightbulb, CheckSquare, Target } from 'lucide-react';
import { Language } from '../types';
import { experienceTranslations } from '../data';

interface ExperienceProps {
  language: Language;
}

export default function Experience({ language }: ExperienceProps) {
  const t = experienceTranslations[language];
  const isRtl = language === 'fa';
  
  // Interactive filters for the timeline
  const [filter, setFilter] = useState<'all' | 'finance' | 'coaching' | 'web3'>('all');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  // Categorized experiences
  // Items matches our translated experiences array
  const experienceCategories = [
    { type: 'finance', icon: <Briefcase className="w-5 h-5 text-[#ffd400]" /> },
    { type: 'finance', icon: <Briefcase className="w-5 h-5 text-[#ffd400]" /> },
    { type: 'coaching', icon: <Briefcase className="w-5 h-5 text-[#ffd400]" /> },
    { type: 'web3', icon: <Briefcase className="w-5 h-5 text-[#ffd400]" /> },
  ];

  // Detailed breakdowns for interactive overlays or expansions
  const detailedRolesInfo = {
    en: [
      {
        keyAchievements: [
          'Managed tax structures and high-trust advisory accounts for 150+ medium enterprises.',
          'Digitized the firm\'s accounting pipelines, improving audit turnaround speeds by 40%.',
          'Recruited and mentored a highly capable division of 12 senior accountants.'
        ]
      },
      {
        keyAchievements: [
          'Designed complete HR playbooks and incentive programs for scale-ups.',
          'Conducted executive development bootcamps for 2,000+ local managers.',
          'Reduced organizational churn by 25% through clarity-of-responsibilities frameworks.'
        ]
      },
      {
        keyAchievements: [
          'Delivered keynote speeches on self-belief and high output across major UK cities.',
          'Held intensive coaching cycles for over 50 top-tier tech founders.',
          'Created modular executive workshop templates still widely utilized today.'
        ]
      },
      {
        keyAchievements: [
          'Pioneered on-chain graduation credentialing systems in the UK.',
          'Coached over 1,500 active students on decentralization and trading algorithms.',
          'Forged strategic partnerships with top tier decentralized finance protocols.'
        ]
      }
    ],
    fa: [
      {
        keyAchievements: [
          'مدیریت ساختار مالیاتی و حسابداری معتبر برای بیش از ۱۵۰ شرکت متوسط و بزرگ.',
          'دیجیتالی کردن فرآیندهای مالی شرکت حسابداری مهر و افزایش ۴۰ درصدی سرعت بررسی حسابرسی.',
          'جذب، آموزش و هدایت یک تیم حرفه‌ای متشکل از ۱۲ حسابدار ارشد.'
        ]
      },
      {
        keyAchievements: [
          'طراحی ساختار نوین منابع انسانی و برنامه‌های انگیزشی برای تیم‌های رو به رشد.',
          'برگزاری کارگاه‌های توسعه مدیریت برای بیش از ۲,۰۰۰ مدیر و سرپرست تیم.',
          'کاهش ۲۵ درصدی نرخ ریزش نیروها با استقرار مدل‌های نقش‌آفرینی شفاف.'
        ]
      },
      {
        keyAchievements: [
          'برگزاری سمینارهای تخصصی تحول فردی در شهرهای اصلی بریتانیا و اروپا.',
          'هدایت و مربی‌گری اختصاصی بیش از ۵۰ بنیان‌گذار ارشد استارتاپ‌ها.',
          'طراحی متدولوژی کارگاه فشرده مدیریت اجرایی که هم‌اکنون به طور گسترده استفاده می‌شود.'
        ]
      },
      {
        keyAchievements: [
          'پیشگامی در صدور مدارک آموزشی معتبر ثبت شده روی شبکه بلاکچین در بریتانیا.',
          'آموزش تخصصی به بیش از ۱,۵۰۰ دانشجوی فعال در حوزه‌های رمزنگاری و دیفای.',
          'ایجاد همکاری‌های استراتژیک با پروتکل‌های برتر غیرمتمرکز مالی در سراسر دنیا.'
        ]
      }
    ]
  };

  const handleToggle = (idx: number) => {
    setExpandedId(expandedId === idx ? null : idx);
  };

  const filters = [
    { id: 'all', label: isRtl ? 'همه سوابق' : 'All Roles' },
    { id: 'finance', label: isRtl ? 'امور مالی و حسابداری' : 'Accounting & Finance' },
    { id: 'coaching', label: isRtl ? 'مشاوره و مربی‌گری' : 'Consulting & Coaching' },
    { id: 'web3', label: isRtl ? 'وب۳ و آکادمی' : 'Web3 & Academy' },
  ];

  return (
    <section id="experience" className="py-24 bg-[#111727]/30 border-y border-[#222a3f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className={`text-center space-y-4 mb-16 ${isRtl ? 'text-right md:text-center' : 'text-left md:text-center'}`}>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#111727] border border-[#222a3f] rounded-full text-xs font-semibold text-[#ffd400]">
            {t.subtitle}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#ffd400]">
            {t.title}
          </h2>
        </div>

        {/* Timeline Filters */}
        <div className={`flex flex-wrap gap-2.5 mb-12 justify-center ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => {
                setFilter(f.id as any);
                setExpandedId(null);
              }}
              className={`px-4 py-2 text-sm font-medium rounded-xl transition-all border ${
                filter === f.id
                  ? 'bg-[#ffd400] text-[#0b1020] border-[#ffd400] font-bold shadow-lg shadow-[#ffd400]/10'
                  : 'bg-[#111727] text-[#9fb3da] border-[#222a3f] hover:text-white hover:border-slate-500'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Vertical Timeline Card Grid */}
        <div className="space-y-6 max-w-4xl mx-auto">
          {t.items.map((item, idx) => {
            const cat = experienceCategories[idx].type;
            // Filter logic
            if (filter !== 'all' && cat !== filter) return null;

            const isExpanded = expandedId === idx;
            const extra = detailedRolesInfo[language][idx];

            return (
              <motion.div
                key={idx}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-6 rounded-[24px] border transition-all ${
                  isExpanded 
                    ? 'bg-[#111727] border-[#ffd400]/40 shadow-xl shadow-[#ffd400]/2' 
                    : 'bg-[#111727]/60 border-[#222a3f] hover:border-slate-700 hover:bg-[#111727]/80'
                }`}
              >
                <div 
                  className={`flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between cursor-pointer ${
                    isRtl ? 'sm:flex-row-reverse text-right' : 'text-left'
                  }`}
                  onClick={() => handleToggle(idx)}
                >
                  <div className={`flex gap-4 items-center ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className="p-3 rounded-2xl bg-[#0b1020] border border-[#222a3f] flex-shrink-0 text-[#ffd400]">
                      {experienceCategories[idx].icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Calendar className="w-3.5 h-3.5 text-[#9fb3da]" />
                        <span className="text-xs tracking-wider text-[#9fb3da] font-mono">{item.date}</span>
                      </div>
                      <h3 className="text-lg font-extrabold text-white group-hover:text-[#ffd400] transition-colors">{item.title}</h3>
                    </div>
                  </div>
                  
                  <div className={`flex items-center gap-2 self-end sm:self-auto text-sm ${isExpanded ? 'text-[#ffd400]' : 'text-[#9fb3da]'}`}>
                    <span className="text-xs font-medium">{isRtl ? 'جزئیات عملکرد' : 'Key Milestones'}</span>
                    <ChevronDown className={`w-4 h-4 transform transition-transform duration-300 ${isExpanded ? 'rotate-180 text-[#ffd400]' : ''}`} />
                  </div>
                </div>

                <p className={`mt-3 text-sm text-white ${isRtl ? 'text-right' : 'text-left'}`}>
                  {item.desc}
                </p>

                {/* Expanded Section */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden mt-6 pt-6 border-t border-[#222a3f]/70"
                    >
                      <h4 className={`text-xs uppercase font-bold tracking-wider text-[#ffd400] mb-3 ${isRtl ? 'text-right' : 'text-left'}`}>
                        {isRtl ? 'اقدامات و دستاوردهای کلیدی' : 'Key Accomplishments & Initiatives'}
                      </h4>
                      <ul className="space-y-3">
                        {extra.keyAchievements.map((ach, aIdx) => (
                          <li 
                            key={aIdx} 
                            className={`flex gap-3 text-sm text-slate-100 leading-relaxed ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}
                          >
                            <span className="w-5 h-5 rounded-full bg-[#0b1020] border border-[#222a3f] flex items-center justify-center text-xs font-semibold text-[#ffd400] flex-shrink-0 mt-0.5">
                              ✓
                            </span>
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            );
          })}
        </div>

        {/* Strategic Pillars Spotlights */}
        <div className="mt-20 border-t border-[#222a3f] pt-16">
          <h3 className={`text-xl font-bold text-center text-[#ffd400] mb-8 ${isRtl ? 'text-right md:text-center' : 'text-left md:text-center'}`}>
            {t.spotlightTitle}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className={`p-6 rounded-3xl bg-[#111727] border border-[#222a3f] flex gap-5 items-start hover:border-[#ffd400]/20 transition-all ${
              isRtl ? 'flex-row-reverse text-right' : 'text-left'
            }`}>
              <div className="p-3.5 rounded-2xl bg-[#0b1020] border border-[#222a3f] text-[#ffd400] flex-shrink-0">
                <CheckSquare className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h4 className="font-extrabold text-[#ffd400] text-lg">{t.spotlight1Title}</h4>
                <p className="text-sm text-white leading-relaxed">{t.spotlight1Desc}</p>
              </div>
            </div>

            <div className={`p-6 rounded-3xl bg-[#111727] border border-[#222a3f] flex gap-5 items-start hover:border-[#ffd400]/20 transition-all ${
              isRtl ? 'flex-row-reverse text-right' : 'text-left'
            }`}>
              <div className="p-3.5 rounded-2xl bg-[#0b1020] border border-[#222a3f] text-[#ffd400] flex-shrink-0">
                <Target className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h4 className="font-extrabold text-[#ffd400] text-lg">{t.spotlight2Title}</h4>
                <p className="text-sm text-white leading-relaxed">{t.spotlight2Desc}</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
