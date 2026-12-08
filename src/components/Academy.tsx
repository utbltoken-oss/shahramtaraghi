/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Clock, Award, ShieldCheck, ChevronRight, RefreshCw, Trophy, Download } from 'lucide-react';
import { Language, Course } from '../types';
import { academyTranslations, coursesList, coursesListFa } from '../data';

interface AcademyProps {
  language: Language;
}

export default function Academy({ language }: AcademyProps) {
  const t = academyTranslations[language];
  const isRtl = language === 'fa';
  
  const courses = isRtl ? coursesListFa : coursesList;

  // Real-time Countdown Timer (30 days)
  const [timeLeft, setTimeLeft] = useState({
    days: 29,
    hours: 23,
    minutes: 59,
    seconds: 40,
  });

  useEffect(() => {
    // Standard target of 30 days from mount, or stored in session
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 30);

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate.getTime() - now;

      if (difference <= 0) {
        clearInterval(interval);
      } else {
        const d = Math.floor(difference / (1000 * 60 * 60 * 24));
        const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days: d, hours: h, minutes: m, seconds: s });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Course syllabus browser
  const [selectedCourseId, setSelectedCourseId] = useState<string>('c1');
  const activeCourse = courses.find(c => c.id === selectedCourseId) || courses[0];

  // Quiz State
  const [quizActive, setQuizActive] = useState(false);
  const [quizQuestionIdx, setQuizQuestionIdx] = useState(0);
  const [selectedAnswerIdx, setSelectedAnswerIdx] = useState<number | null>(null);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizPassed, setQuizPassed] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [certGenerated, setCertGenerated] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const quizQuestions = {
    en: [
      {
        question: 'Which technology is designed to resolve Ethereum scaling bottlenecks without compromising decentralized security?',
        options: ['Layer-2 Rollups (Arbitrum, Optimism)', 'Centralized SQL databases', 'Layer-3 private application databases', 'Standard Web2 payment rails'],
        answerIdx: 0,
      },
      {
        question: 'What is the primary formula that governs Constant Product Automated Market Makers (such as Uniswap v2)?',
        options: ['x * y = k (Token liquidity product)', 'x + y = k (Stablecoin constant sum)', 'x^y = k (Variable index curve)', 'y = mx + b (Linear exchange rates)'],
        answerIdx: 0,
      },
      {
        question: 'What mechanism do overcollateralized lending protocols use to mitigate credit defaults programmaticly?',
        options: ['Decentralized Liquidation Pools & Bots', 'Traditional identity credit scores', 'Sovereign financial bailouts', 'Manual bank account overdraft fees'],
        answerIdx: 0,
      }
    ],
    fa: [
      {
        question: 'کدام فناوری با هدف برطرف کردن گلوگاه‌های مقیاس‌پذیری اتریوم، بدون به خطر انداختن امنیت غیرمتمرکز، طراحی شده است؟',
        options: ['لایه‌های دو با روش‌های رول‌آپ (Arbitrum, Optimism)', 'پایگاه‌های داده متمرکز SQL', 'لایه‌های سه مخصوص اپلیکیشن‌های خصوصی', 'سیستم‌های تسویه حساب سنتی وب۲'],
        answerIdx: 0,
      },
      {
        question: 'فرمول اصلی حاکم بر بازارسازهای خودکار با فرمول ضرب ثابت (مانند Uniswap v2) کدام است؟',
        options: ['x * y = k (حاصل‌ضرب نقدینگی استخر)', 'x + y = k (مجموع ثابت برای استیبل‌کوین‌ها)', 'x^y = k (منحنی شاخص متغیر)', 'y = mx + b (نرخ‌های مبادله خطی)'],
        answerIdx: 0,
      },
      {
        question: 'پروتکل‌های وام‌دهی با وثیقه مضاعف، از چه مکانیزمی برای مدیریت برنامه‌ریزی‌شده عدم تسویه وام‌ها استفاده می‌کنند؟',
        options: ['استخرهای تصفیه خودکار و ربات‌های انحلال نقدینگی', 'سیستم‌های سنجش اعتبار سنتی مبتنی بر هویت', 'طرح‌های نجات مالی متمرکز دولتی', 'جریمه‌های مالی دستی حساب‌های بانکی سنتی'],
        answerIdx: 0,
      }
    ]
  };

  const currentQuestions = quizQuestions[language];

  const startQuiz = () => {
    setQuizActive(true);
    setQuizQuestionIdx(0);
    setSelectedAnswerIdx(null);
    setUserAnswers([]);
    setQuizFinished(false);
    setQuizPassed(false);
    setCertGenerated(false);
  };

  const handleAnswerSelect = (idx: number) => {
    setSelectedAnswerIdx(idx);
  };

  const nextQuestion = () => {
    if (selectedAnswerIdx === null) return;
    const newAnswers = [...userAnswers, selectedAnswerIdx];
    setUserAnswers(newAnswers);
    setSelectedAnswerIdx(null);

    if (quizQuestionIdx < currentQuestions.length - 1) {
      setQuizQuestionIdx(quizQuestionIdx + 1);
    } else {
      // Calculate results
      const score = newAnswers.reduce((acc, ans, index) => {
        return ans === currentQuestions[index].answerIdx ? acc + 1 : acc;
      }, 0);
      
      const passed = score === currentQuestions.length;
      setQuizPassed(passed);
      setQuizFinished(true);
    }
  };

  const generateCertificate = () => {
    if (!studentName.trim()) return;
    setCertGenerated(true);

    // Wait for state rendering, then draw on canvas
    setTimeout(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Setup high resolution sizing
      canvas.width = 1200;
      canvas.height = 800;

      // Draw background
      ctx.fillStyle = '#111727';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Gold border
      ctx.strokeStyle = '#ffd400';
      ctx.lineWidth = 14;
      ctx.strokeRect(30, 30, canvas.width - 60, canvas.height - 60);

      // Inner thin border
      ctx.strokeStyle = '#222a3f';
      ctx.lineWidth = 2;
      ctx.strokeRect(45, 45, canvas.width - 90, canvas.height - 90);

      // Decorative corner squares
      ctx.fillStyle = '#ffd400';
      ctx.fillRect(25, 25, 24, 24);
      ctx.fillRect(canvas.width - 49, 25, 24, 24);
      ctx.fillRect(25, canvas.height - 49, 24, 24);
      ctx.fillRect(canvas.width - 49, canvas.height - 49, 24, 24);

      // Certificate header text
      ctx.fillStyle = '#ffd400';
      ctx.font = 'bold 36px "Vazirmatn", "Inter", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(isRtl ? 'آکادمی بین‌المللی شاهرام ترقی' : 'Shahram Taraghi Academy International', canvas.width / 2, 140);

      ctx.fillStyle = '#9fb3da';
      ctx.font = '22px "Vazirmatn", "Inter", sans-serif';
      ctx.fillText(isRtl ? 'گواهینامه رسمی فارغ‌التحصیلی' : 'CERTIFICATE OF COMPLETION', canvas.width / 2, 200);

      // Award text
      ctx.fillStyle = '#eaf1ff';
      ctx.font = '30px "Vazirmatn", "Inter", sans-serif';
      ctx.fillText(isRtl ? 'این گواهی با افتخار اعطا می‌گردد به:' : 'This is proudly presented to:', canvas.width / 2, 290);

      // Student Name
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 54px "Vazirmatn", "Inter", sans-serif';
      ctx.fillText(studentName, canvas.width / 2, 380);

      // Description
      ctx.fillStyle = '#dfe4ff';
      ctx.font = '20px "Vazirmatn", "Inter", sans-serif';
      const descLine1 = isRtl 
        ? 'به پاس تلاش و موفقیت در گذراندن آزمون ارزیابی تخصصی مبانی بلاکچین، قراردادهای هوشمند'
        : 'For successfully demonstrating deep conceptual knowledge of Layer-2 Rollups, AMMs,';
      const descLine2 = isRtl
        ? 'امور مالی غیرمتمرکز (DeFi) و مفاهیم نوین تکنولوژی‌های غیرمتمرکز وب۳.'
        : 'programmatic decentralized liquidity, and distributed Web3 systems.';
      ctx.fillText(descLine1, canvas.width / 2, 460);
      ctx.fillText(descLine2, canvas.width / 2, 500);

      // Signature & Stamp Placeholder
      ctx.fillStyle = '#9fb3da';
      ctx.font = '16px "Vazirmatn", "Inter", sans-serif';
      ctx.fillText(isRtl ? 'مدرس آکادمی: شهرام ترقی' : 'Academy Instructor: Shahram Taraghi', canvas.width / 4 + 80, 640);
      
      // Draw simulated stamp/badge on the right side
      ctx.beginPath();
      ctx.arc(canvas.width * 0.75 - 80, 620, 50, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffd400';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = '#ffd400';
      ctx.font = 'bold 14px "Vazirmatn", "Inter", sans-serif';
      ctx.fillText('VERIFIED', canvas.width * 0.75 - 80, 615);
      ctx.fillText('ON-CHAIN', canvas.width * 0.75 - 80, 635);

      // Serial ID
      ctx.fillStyle = '#55658a';
      ctx.font = '14px "Fira Code", monospace';
      ctx.fillText(`ID: UA-WEB3-${Math.floor(100000 + Math.random() * 900000)}`, canvas.width / 2, 730);

    }, 200);
  };

  const downloadCert = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `SHAHRA_M_Academy_Certificate_${studentName.replace(/\s+/g, '_')}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section id="academy" className="py-24 relative overflow-hidden">
      {/* Decorative Blur BG */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <div className={`text-center space-y-4 mb-16 ${isRtl ? 'text-right md:text-center' : 'text-left md:text-center'}`}>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#111727] border border-[#222a3f] rounded-full text-xs font-semibold text-[#ffd400]">
            {t.subtitle}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#ffd400]">
            {t.title}
          </h2>
          <p className="text-white max-w-2xl mx-auto text-base">
            {t.description}
          </p>
        </div>

        {/* Live Timer Countdown Frame */}
        <div className="max-w-3xl mx-auto p-6 rounded-3xl border border-[#222a3f] bg-[#111727]/40 backdrop-blur-md text-center mb-16 shadow-xl relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-2 h-full bg-[#ffd400]" />
          <h4 className="text-xs uppercase tracking-widest text-[#ffd400] font-bold mb-4">
            ⏰ {t.offerEnds}
          </h4>
          
          <div className={`flex items-center justify-center gap-3 md:gap-6 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
            <div className="min-w-[70px] md:min-w-[80px] p-4 rounded-2xl bg-[#0b1020] border border-[#222a3f] shadow-inner">
              <span className="block text-2xl md:text-4xl font-black text-[#ffd400]">{timeLeft.days}</span>
              <span className="text-[10px] md:text-xs text-[#9fb3da] uppercase tracking-wider font-semibold">{t.days}</span>
            </div>
            <div className="text-xl md:text-2xl font-bold text-[#222a3f]">:</div>
            <div className="min-w-[70px] md:min-w-[80px] p-4 rounded-2xl bg-[#0b1020] border border-[#222a3f] shadow-inner">
              <span className="block text-2xl md:text-4xl font-black text-[#ffd400]">{pad(timeLeft.hours)}</span>
              <span className="text-[10px] md:text-xs text-[#9fb3da] uppercase tracking-wider font-semibold">{t.hours}</span>
            </div>
            <div className="text-xl md:text-2xl font-bold text-[#222a3f]">:</div>
            <div className="min-w-[70px] md:min-w-[80px] p-4 rounded-2xl bg-[#0b1020] border border-[#222a3f] shadow-inner">
              <span className="block text-2xl md:text-4xl font-black text-[#ffd400]">{pad(timeLeft.minutes)}</span>
              <span className="text-[10px] md:text-xs text-[#9fb3da] uppercase tracking-wider font-semibold">{t.minutes}</span>
            </div>
            <div className="text-xl md:text-2xl font-bold text-[#222a3f]">:</div>
            <div className="min-w-[70px] md:min-w-[80px] p-4 rounded-2xl bg-[#0b1020] border border-[#222a3f] shadow-inner">
              <span className="block text-2xl md:text-4xl font-black text-[#ffd400]">{pad(timeLeft.seconds)}</span>
              <span className="text-[10px] md:text-xs text-[#9fb3da] uppercase tracking-wider font-semibold">{t.seconds}</span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-4 justify-center">
            <a
              href="https://shahramtaraghi.com"
              target="_blank"
              rel="noopener"
              className="px-6 py-2.5 bg-[#ffd400] hover:bg-[#ffd400]/90 text-[#0b1020] font-bold rounded-xl text-sm transition-all transform hover:-translate-y-0.5"
            >
              {t.visitBtn}
            </a>
            <a
              href="https://shahramtaraghi.com"
              target="_blank"
              rel="noopener"
              className="px-6 py-2.5 bg-transparent hover:bg-slate-800 border border-[#222a3f] text-[#eaf1ff] font-bold rounded-xl text-sm transition-all"
            >
              {t.browseBtn}
            </a>
          </div>
        </div>

        {/* Detailed Course & Syllabus Interactive Hub */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-20">
          
          {/* Left Course Selection Panel (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className={`text-lg font-bold text-[#ffd400] mb-4 ${isRtl ? 'text-right' : 'text-left'}`}>
              {isRtl ? 'برنامه‌های آموزشی آکادمی' : 'Academy Curriculum Paths'}
            </h3>
            
            <div className="space-y-3">
              {courses.map((course) => (
                <button
                  key={course.id}
                  onClick={() => setSelectedCourseId(course.id)}
                  className={`w-full p-4 rounded-2xl border transition-all text-left flex items-start gap-4 ${
                    isRtl ? 'flex-row-reverse text-right' : 'flex-row text-left'
                  } ${
                    selectedCourseId === course.id
                      ? 'bg-[#111727] border-[#ffd400] shadow-md shadow-[#ffd400]/2'
                      : 'bg-[#111727]/40 border-[#222a3f] hover:bg-[#111727]/80 hover:border-slate-700'
                  }`}
                >
                  <div className="p-2.5 rounded-xl bg-[#0b1020] border border-[#222a3f] text-[#ffd400] flex-shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-white mb-1 group-hover:text-[#ffd400] transition-colors">{course.title}</h4>
                    <div className={`flex gap-3 text-xs text-[#9fb3da] items-center ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {course.duration}
                      </span>
                      <span>•</span>
                      <span className="font-medium text-[#ffd400]">{course.level}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Syllabus Detail Panel (7 cols) */}
          <div className="lg:col-span-7 p-6 rounded-3xl border border-[#222a3f] bg-[#111727] relative min-h-[400px] flex flex-col justify-between">
            <div className="space-y-6">
              <div className={`flex items-center justify-between border-b border-[#222a3f]/80 pb-4 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`flex items-center gap-2 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                  <span className="px-3 py-1 bg-[#ffd400]/10 border border-[#ffd400]/30 rounded-xl text-xs font-bold text-[#ffd400]">
                    {activeCourse.category}
                  </span>
                  <span className="text-xs text-[#9fb3da]">{activeCourse.duration}</span>
                </div>
                <span className="text-xs text-[#9fb3da] uppercase font-mono tracking-wider bg-[#0b1020] border border-[#222a3f] px-2.5 py-1 rounded-lg">
                  {activeCourse.level}
                </span>
              </div>

              <div className={`space-y-3 ${isRtl ? 'text-right' : 'text-left'}`}>
                <h3 className="text-xl font-bold text-[#ffd400]">{activeCourse.title}</h3>
                <p className="text-sm text-white leading-relaxed">{activeCourse.description}</p>
              </div>

              {/* Syllabus Lessons Accordion/List */}
              <div className="space-y-2.5">
                <h4 className={`text-xs uppercase tracking-wider text-[#ffd400] font-bold mb-3 ${isRtl ? 'text-right' : 'text-left'}`}>
                  {isRtl ? 'سرفصل‌ها و مباحث دوره' : 'Course Modules & Syllabus'}
                </h4>
                
                {activeCourse.lessons.map((lesson, idx) => (
                  <div
                    key={lesson.id}
                    className={`p-3.5 rounded-xl bg-[#0b1020]/70 border border-[#222a3f] flex items-center justify-between text-sm hover:border-[#ffd400]/30 transition-all ${
                      isRtl ? 'flex-row-reverse' : 'flex-row'
                    }`}
                  >
                    <div className={`flex items-center gap-3 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                      <span className="font-mono text-xs font-bold text-[#9fb3da]">0{idx + 1}</span>
                      <span className="font-semibold text-white">{lesson.title}</span>
                    </div>
                    <span className="text-xs font-mono text-[#9fb3da]">{lesson.duration}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={`mt-8 pt-6 border-t border-[#222a3f]/70 flex justify-end ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
              <a
                href="https://shahramtaraghi.com"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 text-sm text-[#ffd400] font-bold hover:text-white transition-colors"
              >
                <span>{isRtl ? 'دریافت سرفصل کامل دوره' : 'Request Full Syllabus PDF'}</span>
                <ChevronRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
              </a>
            </div>
          </div>

        </div>

        {/* Dynamic Interactive Quiz Module */}
        <div id="quiz-block" className="max-w-3xl mx-auto p-8 rounded-3xl border border-[#222a3f] bg-[#111727] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#ffd400]/5 rounded-full blur-2xl" />
          
          <AnimatePresence mode="wait">
            {!quizActive ? (
              // Start Quiz State
              <motion.div
                key="start"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={`text-center space-y-6 ${isRtl ? 'text-right md:text-center' : 'text-left md:text-center'}`}
              >
                <div className="w-16 h-16 rounded-3xl bg-[#ffd400]/10 border border-[#ffd400]/25 flex items-center justify-center text-[#ffd400] mx-auto">
                  <Trophy className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-[#ffd400]">{t.quizTitle}</h3>
                  <p className="text-sm text-white max-w-xl mx-auto leading-relaxed">{t.quizDesc}</p>
                </div>
                <button
                  onClick={startQuiz}
                  className="px-8 py-3 bg-[#ffd400] hover:bg-[#ffd400]/95 text-[#0b1020] font-black rounded-xl text-base transition-all shadow-lg shadow-[#ffd400]/5"
                >
                  {t.quizStart}
                </button>
              </motion.div>
            ) : quizFinished ? (
              // Quiz Finished & Results State
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                {quizPassed ? (
                  <div className={`space-y-6 ${isRtl ? 'text-right' : 'text-left'}`}>
                    <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-2 max-w-xl mx-auto">
                      <ShieldCheck className="w-10 h-10 text-emerald-400 mx-auto" />
                      <h4 className="font-extrabold text-white text-lg">{isRtl ? 'آزمون با موفقیت گذرانده شد!' : 'Assesment Passed successfully!'}</h4>
                      <p className="text-sm text-emerald-200">{t.quizSuccess}</p>
                      <div className="bg-[#0b1020] border border-[#222a3f] p-3 rounded-xl font-mono text-base font-bold text-[#ffd400] tracking-widest uppercase inline-block mt-2">
                        SHAHRAM-COACH-15
                      </div>
                    </div>

                    {!certGenerated ? (
                      <div className="space-y-4 max-w-md mx-auto">
                        <h4 className="font-bold text-white text-sm">{t.certPreviewTitle}</h4>
                        <div className="space-y-3">
                          <input
                            type="text"
                            placeholder={t.certInputPlaceholder}
                            value={studentName}
                            onChange={(e) => setStudentName(e.target.value)}
                            className="w-full bg-[#0b1020] border border-[#222a3f] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#ffd400]"
                          />
                          <button
                            onClick={generateCertificate}
                            disabled={!studentName.trim()}
                            className="w-full py-3 bg-[#ffd400] hover:bg-[#ffd400]/90 disabled:opacity-40 text-[#0b1020] font-bold rounded-xl text-sm transition-colors"
                          >
                            {isRtl ? 'صدور گواهینامه معتبر' : 'Issue Official Certificate'}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4 flex flex-col items-center"
                      >
                        {/* Dynamic HTML Canvas */}
                        <div className="w-full border border-[#222a3f] rounded-2xl overflow-hidden shadow-2xl relative">
                          <canvas 
                            ref={canvasRef} 
                            className="w-full h-auto aspect-[3/2] block bg-[#111727]"
                          />
                        </div>
                        
                        <button
                          onClick={downloadCert}
                          className="px-6 py-3 bg-slate-800 hover:bg-slate-700 border border-[#222a3f] text-white font-bold rounded-xl text-sm transition-all flex items-center gap-2"
                        >
                          <Download className="w-4 h-4" />
                          <span>{t.certDownload}</span>
                        </button>
                      </motion.div>
                    )}

                    <div className="text-center pt-4">
                      <button
                        onClick={() => setQuizActive(false)}
                        className="text-xs text-[#9fb3da] hover:text-white"
                      >
                        {isRtl ? 'شروع مجدد آزمون' : 'Take Quiz Again'}
                      </button>
                    </div>

                  </div>
                ) : (
                  <div className={`text-center space-y-6 max-w-md mx-auto`}>
                    <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/25 flex items-center justify-center text-red-400 mx-auto">
                      <RefreshCw className="w-6 h-6" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-extrabold text-white text-lg">{isRtl ? 'پاسخ‌های شما بررسی شد' : 'Evaluation Incomplete'}</h4>
                      <p className="text-sm text-[#9fb3da] leading-relaxed">{t.quizFail}</p>
                    </div>
                    <button
                      onClick={startQuiz}
                      className="px-6 py-2.5 bg-[#ffd400] text-[#0b1020] font-bold rounded-xl text-sm hover:bg-[#ffd400]/95"
                    >
                      {t.quizRetry}
                    </button>
                  </div>
                )}
              </motion.div>
            ) : (
              // Active Quiz Question State
              <motion.div
                key={quizQuestionIdx}
                initial={{ opacity: 0, x: isRtl ? -10 : 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: isRtl ? 10 : -10 }}
                className={`space-y-6 ${isRtl ? 'text-right' : 'text-left'}`}
              >
                {/* Progress bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-[#9fb3da] font-mono">
                    <span>{t.quizQuestion} {quizQuestionIdx + 1} of {currentQuestions.length}</span>
                    <span>{Math.round(((quizQuestionIdx + 1) / currentQuestions.length) * 100)}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#0b1020] overflow-hidden">
                    <div 
                      className="h-full bg-[#ffd400] transition-all duration-300"
                      style={{ width: `${((quizQuestionIdx + 1) / currentQuestions.length) * 100}%` }}
                    />
                  </div>
                </div>

                <h3 className="text-lg font-bold text-white leading-relaxed">
                  {currentQuestions[quizQuestionIdx].question}
                </h3>

                <div className="space-y-3 pt-2">
                  {currentQuestions[quizQuestionIdx].options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleAnswerSelect(idx)}
                      className={`w-full p-4 rounded-xl border text-left transition-all ${
                        isRtl ? 'text-right' : 'text-left'
                      } ${
                        selectedAnswerIdx === idx
                          ? 'bg-[#ffd400]/10 border-[#ffd400] text-white'
                          : 'bg-[#0b1020]/50 border-[#222a3f] text-[#dfe4ff] hover:bg-[#0b1020]/80'
                      }`}
                    >
                      <div className={`flex gap-3 items-center ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                        <span className={`w-5 h-5 rounded-full border flex items-center justify-center text-[10px] font-bold flex-shrink-0 ${
                          selectedAnswerIdx === idx ? 'border-[#ffd400] text-[#ffd400]' : 'border-[#222a3f] text-[#9fb3da]'
                        }`}>
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{option}</span>
                      </div>
                    </button>
                  ))}
                </div>

                <div className={`flex justify-end pt-4 border-t border-[#222a3f]/60`}>
                  <button
                    onClick={nextQuestion}
                    disabled={selectedAnswerIdx === null}
                    className="px-6 py-2.5 bg-[#ffd400] disabled:opacity-40 text-[#0b1020] font-bold rounded-xl text-sm hover:bg-[#ffd400]/90 transition-opacity"
                  >
                    {quizQuestionIdx === currentQuestions.length - 1 ? t.quizSubmit : t.quizNext}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
