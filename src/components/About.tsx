/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Award, TrendingUp, Presentation } from 'lucide-react';
import { Language } from '../types';
import { aboutTranslations } from '../data';

interface AboutProps {
  language: Language;
}

export default function About({ language }: AboutProps) {
  const t = aboutTranslations[language];
  const isRtl = language === 'fa';

  const stats = [
    {
      id: 'stat1',
      icon: <Award className="w-5 h-5 text-[#ffd400]" />,
      text: t.statsSessions,
    },
    {
      id: 'stat2',
      icon: <TrendingUp className="w-5 h-5 text-[#ffd400]" />,
      text: t.statsSMEs,
    },
    {
      id: 'stat3',
      icon: <Presentation className="w-5 h-5 text-[#ffd400]" />,
      text: t.statsEvents,
    },
  ];

  return (
    <section id="about" className="relative pt-32 pb-24 overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-[#ffd400]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${isRtl ? 'direction-rtl' : ''}`}>
          
          {/* Photo Frame (5 cols) - First in DOM to be on left on desktop and first/top on mobile */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-[400px] aspect-[4/5] rounded-[32px] overflow-hidden border border-[#222a3f] bg-[#111727] p-3 shadow-2xl group"
            >
              {/* Photo placeholder or loaded image */}
              <img
                src="https://www.shahramtaraghi.com/wp-content/uploads/2025/12/photo_2025-12-01_11-12-23.jpg"
                alt="Shahram Taraghi speaking on stage"
                className="w-full h-full object-cover rounded-[24px] grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-102"
              />
            </motion.div>
          </div>

          {/* Main textual column (7 cols on large screens) */}
          <div className={`lg:col-span-7 space-y-8 ${isRtl ? 'text-right' : 'text-left'}`}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#222a3f] bg-[#111727]/80 text-xs font-semibold tracking-wide text-[#ffd400]">
                <span className="flex h-2 w-2 rounded-full bg-[#ffd400] animate-pulse" />
                {t.subtitle}
              </div>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {isRtl ? (
                  <>
                    <span className="text-white">{t.name}</span> <br className="hidden sm:inline" />
                    <span className="text-[#ffd400]">{t.title}</span>
                  </>
                ) : (
                  <>
                    <span className="text-white">{t.name}</span> <br className="hidden sm:inline" />
                    <span className="text-[#ffd400]">{t.title}</span>
                  </>
                )}
              </h1>

              <p className="text-white text-base sm:text-lg leading-relaxed max-w-2xl font-light">
                {t.description}
              </p>
            </motion.div>

            {/* Strategic Highlights Stats */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#222a3f]"
            >
              {stats.map((stat) => (
                <div
                  key={stat.id}
                  className={`flex items-center gap-3 p-4 rounded-2xl bg-[#111727]/40 border border-[#222a3f]/50 hover:bg-[#111727]/80 transition-all ${
                    isRtl ? 'flex-row-reverse' : 'flex-row'
                  }`}
                >
                  <div className="p-2.5 rounded-xl bg-[#0b1020] border border-[#222a3f] flex-shrink-0">
                    {stat.icon}
                  </div>
                  <span className="text-sm font-medium text-[#dfe4ff]">{stat.text}</span>
                </div>
              ))}
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
