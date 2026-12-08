/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUpRight, BriefcaseBusiness } from 'lucide-react';
import { Language } from '../types';
import mbtLogo from '../../assets/LOGO MBT PNG.png';

interface MBTSectionProps {
  language: Language;
  onOpenMbt: () => void;
}

const copy = {
  en: {
    eyebrow: 'MBT Digital Studio',
    title: 'Modiran Bartar software and website development group',
    description:
      '15 years of experience in website design, mobile apps, custom software, and organizational management systems for businesses that need a serious digital product.',
    cta: 'Click to view projects',
    alt: 'MBT software and website design group',
  },
  fa: {
    eyebrow: 'استودیو دیجیتال MBT',
    title: 'گروه نرم افزاری و وب سایت نویسی مدیران برتر',
    description:
      '15 سال سابقه در طراحی وب سایت، اپلیکیشن، نرم افزار و سیستم های مدیریتی سازمانی برای کسب وکارهایی که محصول دیجیتال جدی می خواهند.',
    cta: 'برای دیدن پروژه ها کلیک کنید',
    alt: 'گروه نرم افزاری و وب سایت نویسی مدیران برتر',
  },
};

export default function MBTSection({ language, onOpenMbt }: MBTSectionProps) {
  const isRtl = language === 'fa';
  const t = copy[language];
  return (
    <section id="mbt" className="relative py-24 border-b border-[#1b233a] bg-[#0b1020] overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ffd400]/40 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center ${isRtl ? 'direction-rtl' : ''}`}>
          <div className="lg:col-span-5">
            <div className="relative max-w-[460px] mx-auto">
              <img
                src={mbtLogo}
                alt={t.alt}
                className="relative w-full aspect-[4/3] object-contain"
              />
            </div>
          </div>

          <div className={`lg:col-span-7 space-y-7 ${isRtl ? 'text-right' : 'text-left'}`}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#222a3f] bg-[#111727]/80 text-xs font-bold text-[#ffd400]">
              <BriefcaseBusiness className="w-4 h-4" />
              {t.eyebrow}
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white leading-tight">
                {t.title}
              </h2>
              <p className="text-lg sm:text-xl text-[#dfe4ff] leading-9 max-w-3xl">
                {t.description}
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenMbt}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#ffd400] px-6 py-3.5 text-sm font-black text-[#0b1020] transition hover:bg-white hover:-translate-y-0.5 shadow-lg shadow-[#ffd400]/10"
            >
              <span>{t.cta}</span>
              <ArrowUpRight className={`w-5 h-5 ${isRtl ? '-rotate-90' : ''}`} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
