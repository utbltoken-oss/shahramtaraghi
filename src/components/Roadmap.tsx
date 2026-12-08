/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Landmark, Compass, Target, HelpCircle, CheckCircle2, Circle } from 'lucide-react';
import { Language } from '../types';
import { roadmapTranslations, roadmapStepsList, roadmapStepsListFa } from '../data';

interface RoadmapProps {
  language: Language;
}

export default function Roadmap({ language }: RoadmapProps) {
  const t = roadmapTranslations[language];
  const isRtl = language === 'fa';
  
  const steps = isRtl ? roadmapStepsListFa : roadmapStepsList;
  const [activeStepIdx, setActiveStepIdx] = useState<number | null>(null);

  // Sub-items for interactive checklists
  const roadmapChecklists = {
    en: [
      ['Refactor master slide deck and workbook visuals', 'Add 8 downloadable PDF case studies in accounting and leadership', 'Develop rapid diagnostic workbook for SME executives'],
      ['Script and record 15 educational YouTube Shorts', 'Formulate custom script models for algorithmic Web3 trading', 'Conduct live Q&A sessions on Shahram Taraghi Web3 learning paths'],
      ['Establish selective recruitment protocols', 'Build live team alignment sandbox exercises', 'Launch 8-week intensive peer coaching board'],
      ['Compile and publish comprehensive organizational diagnostic models', 'Release KPI dashboard spreadsheets', 'Publish printable executive feedback canvas models']
    ],
    fa: [
      ['ویرایش فایل‌های تدریس اصلی و کتابچه کارگاهی کارآموزان', 'افزودن ۸ مورد پژوهشی (Case Study) واقعی حسابداری و رهبری', 'طراحی جزوات تشخیص سریع عارضه سازمانی مخصوص مدیران ارشد'],
      ['سناریونویسی و ضبط ۱۵ ویدیوی کوتاه آموزشی برای یوتیوب', 'تدوین مدل‌های استراتژیک برای ترید الگوریتمی در وب۳', 'برگزاری جلسات زنده پرسش و پاسخ پیرامون آکادمی شهرام ترقی'],
      ['پیاده‌سازی پروتکل‌های انتخابی ورود اعضا به دوره رهبران', 'طراحی بازی‌های شبیه‌ساز هم‌راستایی تیمی در فضای کسب‌وکار', 'راه‌اندازی بورد کوچینگ همتایان ۸ هفته‌ای'],
      ['جمع‌آوری و انتشار مدل‌های جامع ارزیابی چالش سازمانی', 'عرضه فایل‌های اکسل آماده ردیابی شاخص‌های کلیدی عملکرد (KPI)', 'انتشار مدل‌های بوم چاپی بازخورد تیمی مراجعین']
    ]
  };

  const currentChecklists = roadmapChecklists[language];

  return (
    <section id="roadmap" className="py-24 relative overflow-hidden bg-[#111727]/10">
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-[#ffd400]/5 rounded-full blur-3xl pointer-events-none" />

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

        {/* Roadmap Grid with Interactive Quarters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const isActive = activeStepIdx === idx;
            const progress = step.progress;

            return (
              <motion.div
                key={idx}
                layout
                onClick={() => setActiveStepIdx(isActive ? null : idx)}
                className={`p-6 rounded-[28px] border transition-all cursor-pointer relative group flex flex-col justify-between min-h-[280px] ${
                  isActive
                    ? 'bg-[#111727] border-[#ffd400] shadow-xl shadow-[#ffd400]/2'
                    : 'bg-[#111727]/60 border-[#222a3f] hover:border-slate-700 hover:bg-[#111727]/80'
                } ${isRtl ? 'text-right' : 'text-left'}`}
              >
                <div>
                  <div className={`flex items-center justify-between mb-4 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#ffd400]/10 border border-[#ffd400]/20 text-[#ffd400] font-mono">
                      {step.quarter}
                    </span>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-[#9fb3da]">
                      {progress === 100 ? (isRtl ? 'کامل شده' : 'Done') : (isRtl ? 'در حال انجام' : 'Active')}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-[#ffd400] mb-2 transition-colors">
                    {step.title}
                  </h3>
                  
                  <p className="text-xs text-white leading-relaxed mb-6">
                    {step.desc}
                  </p>
                </div>

                {/* Progress bar visual */}
                <div className="space-y-1.5 mt-auto">
                  <div className={`flex justify-between text-[10px] text-[#9fb3da] font-mono ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                    <span>{t.progressLabel}</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#0b1020] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#ffd400] transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Detail Overlay / Explanatory list */}
        <AnimatePresence>
          {activeStepIdx !== null && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              className="mt-8 max-w-2xl mx-auto p-6 rounded-[32px] border border-[#222a3f] bg-[#111727] relative"
            >
              <button
                onClick={() => setActiveStepIdx(null)}
                className="absolute top-4 right-4 text-[10px] font-mono text-[#9fb3da] hover:text-white px-2.5 py-1 bg-[#0b1020] rounded-lg border border-[#222a3f]"
              >
                {isRtl ? 'بستن' : 'Close'}
              </button>

              <div className={`space-y-4 ${isRtl ? 'text-right' : 'text-left'}`}>
                <span className="text-xs font-bold text-[#ffd400] uppercase font-mono">
                  {steps[activeStepIdx].quarter} — {isRtl ? 'لیست اهداف فرعی' : 'Sub-Milestones Checklist'}
                </span>
                <h4 className="text-lg font-extrabold text-[#ffd400]">{steps[activeStepIdx].title}</h4>
                
                <div className="space-y-3 pt-2">
                  {currentChecklists[activeStepIdx].map((item, index) => (
                    <div
                      key={index}
                      className={`flex gap-3 text-sm text-white leading-relaxed items-start ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}
                    >
                      {activeStepIdx === 0 && index === 0 ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                      ) : (
                        <Circle className="w-5 h-5 text-[#222a3f] mt-0.5 flex-shrink-0" />
                      )}
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
