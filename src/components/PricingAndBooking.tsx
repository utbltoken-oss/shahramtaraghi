/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, X, Calendar, Clock, User, Mail, FileText, CheckCircle2, Download, CalendarPlus } from 'lucide-react';
import { Language, ConsultationPlan, BookingSession } from '../types';
import { pricingAndBookingTranslations, consultationPlansList, consultationPlansListFa } from '../data';
import { createBooking, fetchBookedSlots } from '../adminApi';

interface PricingAndBookingProps {
  language: Language;
}

export default function PricingAndBooking({ language }: PricingAndBookingProps) {
  const t = pricingAndBookingTranslations[language];
  const isRtl = language === 'fa';

  const plans = isRtl ? consultationPlansListFa : consultationPlansList;

  // Selected Booking states
  const [selectedPlanId, setSelectedPlanId] = useState<string>('plan_standard');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  
  // Client details
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [notes, setNotes] = useState('');

  // Booking result
  const [activeBooking, setActiveBooking] = useState<BookingSession | null>(null);
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [availabilityError, setAvailabilityError] = useState('');
  const [bookingError, setBookingError] = useState('');
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Available dates (next 10 business days starting today)
  const [datesList, setDatesList] = useState<string[]>([]);
  const timeSlots = ['09:00', '11:00', '14:00', '16:00', '19:00'];

  useEffect(() => {
    const list: string[] = [];
    const today = new Date();
    let count = 0;
    
    while (count < 10) {
      today.setDate(today.getDate() + 1);
      // Skip weekends (0 is Sunday, 6 is Saturday)
      if (today.getDay() !== 0 && today.getDay() !== 6) {
        list.push(today.toISOString().split('T')[0]);
        count++;
      }
    }
    setDatesList(list);
    // Auto-select first date
    setSelectedDate(list[0]);
  }, []);

  useEffect(() => {
    if (!selectedDate) return;
    let active = true;
    setAvailabilityLoading(true);
    setAvailabilityError('');
    fetchBookedSlots(selectedDate)
      .then(({ bookedSlots: slots }) => {
        if (active) setBookedSlots(slots);
      })
      .catch((cause: unknown) => {
        if (active) {
          setBookedSlots([]);
          setAvailabilityError(cause instanceof Error ? cause.message : 'دریافت زمان‌های آزاد ناموفق بود.');
        }
      })
      .finally(() => {
        if (active) setAvailabilityLoading(false);
      });
    return () => {
      active = false;
    };
  }, [selectedDate]);

  const handlePlanSelect = (id: string) => {
    setSelectedPlanId(id);
    const element = document.getElementById('scheduler-anchor');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activePlan = plans.find(p => p.id === selectedPlanId) || plans[1];

  const handleBookSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTimeSlot || !clientName.trim() || !clientEmail.trim()) return;

    setSubmitting(true);
    setBookingError('');
    try {
      const newBooking = await createBooking({
        planId: selectedPlanId,
        planName: activePlan.name,
        date: selectedDate,
        timeSlot: selectedTimeSlot,
        clientName: clientName.trim(),
        clientEmail: clientEmail.trim(),
        notes: notes.trim(),
        language,
      });
      setActiveBooking(newBooking);
      setClientName('');
      setClientEmail('');
      setNotes('');
      setSelectedTimeSlot('');
    } catch (cause) {
      setBookingError(cause instanceof Error ? cause.message : 'ثبت رزرو انجام نشد.');
      if (selectedDate) {
        fetchBookedSlots(selectedDate)
          .then(({ bookedSlots: slots }) => setBookedSlots(slots))
          .catch(() => setAvailabilityError('به‌روزرسانی زمان‌های آزاد انجام نشد.'));
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleNewBooking = () => {
    setActiveBooking(null);
  };

  // Helper to generate and download real .ics calendar invite
  const generateICS = () => {
    if (!activeBooking) return;
    
    // Create UTC date times
    const [year, month, day] = activeBooking.date.split('-').map(Number);
    const [hour, minute] = activeBooking.timeSlot.split(':').map(Number);
    
    const startDate = new Date(Date.UTC(year, month - 1, day, hour, minute));
    const endDate = new Date(startDate.getTime() + 60 * 60 * 1000); // 1 hour duration

    const formatDateICS = (d: Date) => {
      return d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Shahram Taraghi//Executive Coaching Portal//EN',
      'BEGIN:VEVENT',
      `UID:uid-${activeBooking.id}@shahramtaraghi.com`,
      `DTSTAMP:${formatDateICS(new Date())}`,
      `DTSTART:${formatDateICS(startDate)}`,
      `DTEND:${formatDateICS(endDate)}`,
      `SUMMARY:1:1 Executive Consultation - Shahram Taraghi (${activeBooking.planName})`,
      `DESCRIPTION:Private 1:1 Coaching session with Shahram Taraghi.\\nPlan: ${activeBooking.planName}\\nClient: ${activeBooking.clientName}\\nNotes: ${activeBooking.notes || 'None'}\\n\\nJoin meeting link: https://zoom.us/j/shahram-coaching-portal`,
      'LOCATION:Zoom Video Conference',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `Consultation_Shahram_Taraghi_${activeBooking.date}.ics`;
    link.click();
  };

  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-[#111727]/30 border-y border-[#222a3f]">
      <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-[#ffd400]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className={`text-center space-y-4 mb-16 ${isRtl ? 'text-right md:text-center' : 'text-left md:text-center'}`}>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#111727] border border-[#222a3f] rounded-full text-xs font-semibold text-[#ffd400]">
            {t.subtitle}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#ffd400]">
            {t.title}
          </h2>
          <p className="text-white max-w-3xl mx-auto text-base">
            {t.description}
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan) => {
            const isStandard = plan.id === 'plan_standard';
            const isPremium = plan.id === 'plan_premium';

            return (
              <div
                key={plan.id}
                className={`p-8 rounded-[32px] border transition-all flex flex-col justify-between h-full relative group ${
                  plan.id === selectedPlanId
                    ? 'bg-[#111727] border-[#ffd400] shadow-xl shadow-[#ffd400]/5'
                    : 'bg-[#111727]/40 border-[#222a3f]/80 hover:border-slate-700 hover:bg-[#111727]/80'
                } ${isRtl ? 'text-right' : 'text-left'}`}
              >
                {/* Popular Badge */}
                {isStandard && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-[#ffd400] text-[#0b1020] shadow-md shadow-[#ffd400]/20">
                    {isRtl ? 'پیشنهاد ویژه' : 'Highly Recommended'}
                  </span>
                )}

                <div className="space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-xl font-black text-[#ffd400]">{plan.name}</h3>
                    <p className="text-xs text-white leading-relaxed min-h-[36px]">{plan.tag}</p>
                  </div>

                  <div className={`flex items-baseline ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                    <span className="text-4xl font-black text-[#ffd400]">{plan.price}</span>
                    <span className="text-xs text-white mx-1">/ {plan.period === 'session' ? (isRtl ? 'جلسه' : 'session') : (isRtl ? 'ماهانه' : 'month')}</span>
                  </div>

                  <p className="text-sm text-white border-t border-[#222a3f]/60 pt-4 leading-relaxed">
                    {plan.lead}
                  </p>

                  <ul className="space-y-3 pt-2">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className={`flex gap-3 text-xs text-white items-start ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
                        <Check className="w-4 h-4 text-[#ffd400] flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8 mt-auto">
                  <button
                    onClick={() => handlePlanSelect(plan.id)}
                    className={`w-full py-3.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all border ${
                      plan.id === selectedPlanId
                        ? 'bg-[#ffd400] text-[#0b1020] border-[#ffd400] shadow-md shadow-[#ffd400]/10'
                        : isStandard || isPremium
                        ? 'bg-transparent border-[#ffd400]/40 text-[#ffd400] hover:bg-[#ffd400] hover:text-[#0b1020]'
                        : 'bg-transparent border-[#222a3f] text-[#dfe4ff] hover:border-slate-600'
                    }`}
                  >
                    {plan.id === 'plan_premium' ? t.upgradeBtn : plan.id === 'plan_standard' ? t.startBtn : t.bookBtn}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Scheduler Anchor */}
        <div id="scheduler-anchor" />

        {/* Dynamic 1:1 Calendar Booking Widget */}
        <div className="max-w-4xl mx-auto p-8 rounded-[32px] border border-[#222a3f] bg-[#111727] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#ffd400]/5 rounded-full blur-2xl" />
          
          <AnimatePresence mode="wait">
            {!activeBooking ? (
              // Booking input state
              <motion.div
                key="booking-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                <div className={`space-y-2 ${isRtl ? 'text-right' : 'text-left'}`}>
                  <span className="text-xs font-bold text-[#ffd400] uppercase tracking-wider">
                    📆 {t.bookingHeader}
                  </span>
                  <p className="text-xs text-white leading-relaxed">
                    {t.bookingIntro}
                  </p>
                </div>

                <form onSubmit={handleBookSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Calendar Grid Selection (7 cols) */}
                  <div className="lg:col-span-7 space-y-6">
                    {/* Date picker */}
                    <div className="space-y-3">
                      <h4 className={`text-xs uppercase tracking-wider text-[#ffd400] font-bold ${isRtl ? 'text-right' : 'text-left'}`}>
                        {t.selectDate}
                      </h4>
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                        {datesList.map((dStr) => {
                          const dateObj = new Date(dStr);
                          const dayNum = dateObj.getDate();
                          const weekday = dateObj.toLocaleDateString(language === 'en' ? 'en-US' : 'fa-IR', { weekday: 'short' });
                          const isSelected = selectedDate === dStr;

                          return (
                            <button
                              type="button"
                              key={dStr}
                              onClick={() => setSelectedDate(dStr)}
                              className={`p-3 rounded-xl border flex flex-col items-center justify-center transition-all ${
                                isSelected
                                  ? 'bg-[#ffd400]/15 border-[#ffd400] text-[#ffd400]'
                                  : 'bg-[#0b1020]/50 border-[#222a3f] text-[#dfe4ff] hover:bg-[#0b1020]'
                              }`}
                            >
                              <span className="text-xs font-bold uppercase tracking-wide opacity-80">{weekday}</span>
                              <span className="text-lg font-black mt-1">{dayNum}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Time slots */}
                    <div className="space-y-3">
                      <h4 className={`text-xs uppercase tracking-wider text-[#ffd400] font-bold ${isRtl ? 'text-right' : 'text-left'}`}>
                        {t.selectTime}
                      </h4>
                      <div className="flex flex-wrap gap-2.5">
                        {timeSlots.map((slot) => {
                          const isSelected = selectedTimeSlot === slot;
                          const isBooked = bookedSlots.includes(slot);
                          return (
                            <button
                              type="button"
                              key={slot}
                              onClick={() => setSelectedTimeSlot(slot)}
                              disabled={isBooked || availabilityLoading}
                              className={`px-5 py-2.5 rounded-xl border transition-all text-xs font-bold disabled:cursor-not-allowed disabled:opacity-40 ${
                                isSelected
                                  ? 'bg-[#ffd400] border-[#ffd400] text-[#0b1020] font-black'
                                  : isBooked
                                  ? 'bg-red-950/30 border-red-900/40 text-red-300 line-through'
                                  : 'bg-[#0b1020]/50 border-[#222a3f] text-[#dfe4ff] hover:border-[#ffd400]/30'
                              }`}
                            >
                              {slot}{isBooked && (isRtl ? ' · رزرو' : ' · Booked')}
                            </button>
                          );
                        })}
                      </div>
                      {availabilityLoading && <p className="text-xs text-[#9fb3da]">{isRtl ? 'در حال بررسی زمان‌های آزاد…' : 'Checking available times…'}</p>}
                      {(availabilityError || bookingError) && (
                        <p role="alert" className="text-xs text-red-300">{bookingError || availabilityError}</p>
                      )}
                    </div>
                  </div>

                  {/* Right Personal Details form (5 cols) */}
                  <div className="lg:col-span-5 p-5 rounded-2xl bg-[#0b1020]/50 border border-[#222a3f]/80 space-y-4">
                    <h4 className={`text-xs uppercase tracking-wider text-[#ffd400] font-bold ${isRtl ? 'text-right' : 'text-left'}`}>
                      {t.enterDetails}
                    </h4>

                    {/* Plan indicator */}
                    <div className={`p-3 rounded-xl bg-[#0b1020] border border-[#222a3f] flex items-center justify-between text-xs ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                      <span className="text-white">{t.selectPlan}:</span>
                      <span className="font-extrabold text-[#ffd400]">{activePlan.name}</span>
                    </div>

                    <div className="space-y-3">
                      <div className="relative">
                        <User className={`absolute top-1/2 -translate-y-1/2 text-[#222a3f] w-4 h-4 ${isRtl ? 'right-3' : 'left-3'}`} />
                        <input
                          type="text"
                          placeholder={t.fullName}
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          required
                          className={`w-full bg-[#0b1020] border border-[#222a3f] rounded-xl py-2.5 text-xs text-white focus:outline-none focus:border-[#ffd400] ${
                            isRtl ? 'pr-9 pl-4 text-right' : 'pl-9 pr-4 text-left'
                          }`}
                        />
                      </div>

                      <div className="relative">
                        <Mail className={`absolute top-1/2 -translate-y-1/2 text-[#222a3f] w-4 h-4 ${isRtl ? 'right-3' : 'left-3'}`} />
                        <input
                          type="email"
                          placeholder={t.emailAddress}
                          value={clientEmail}
                          onChange={(e) => setClientEmail(e.target.value)}
                          required
                          className={`w-full bg-[#0b1020] border border-[#222a3f] rounded-xl py-2.5 text-xs text-white focus:outline-none focus:border-[#ffd400] ${
                            isRtl ? 'pr-9 pl-4 text-right' : 'pl-9 pr-4 text-left'
                          }`}
                        />
                      </div>

                      <div className="relative">
                        <FileText className={`absolute top-3 text-[#222a3f] w-4 h-4 ${isRtl ? 'right-3' : 'left-3'}`} />
                        <textarea
                          placeholder={t.sessionNotes}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          rows={3}
                          className={`w-full bg-[#0b1020] border border-[#222a3f] rounded-xl py-2.5 text-xs text-white focus:outline-none focus:border-[#ffd400] resize-none ${
                            isRtl ? 'pr-9 pl-4 text-right' : 'pl-9 pr-4 text-left'
                          }`}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting || availabilityLoading || !selectedDate || !selectedTimeSlot || !clientName || !clientEmail}
                      className="w-full py-3 bg-[#ffd400] disabled:opacity-40 text-[#0b1020] font-black rounded-xl text-xs transition-opacity hover:bg-[#ffd400]/95 flex items-center justify-center gap-2"
                    >
                      <CalendarPlus className="w-4 h-4" />
                      <span>{submitting ? (isRtl ? 'در حال ثبت…' : 'Submitting…') : t.submitBooking}</span>
                    </button>
                  </div>

                </form>
              </motion.div>
            ) : (
              // Booking Confirmed state
              <motion.div
                key="booking-success"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center space-y-6 max-w-xl mx-auto py-8"
              >
                <div className="w-16 h-16 rounded-3xl bg-emerald-500/15 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-[#ffd400]">{t.bookingSuccess}</h3>
                  <p className="text-sm text-white leading-relaxed">
                    {t.bookingSuccessDesc}
                  </p>
                </div>

                {/* Booking Receipt card */}
                <div className={`p-6 rounded-2xl bg-[#0b1020]/70 border border-[#222a3f] text-left space-y-3 ${isRtl ? 'text-right' : 'text-left'}`}>
                  <div className={`flex justify-between border-b border-[#222a3f] pb-3 text-xs ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                    <span className="text-white">{isRtl ? 'طرح مشاوره:' : 'Consulting Plan:'}</span>
                    <span className="font-extrabold text-[#ffd400]">{activeBooking.planName}</span>
                  </div>
                  <div className={`flex justify-between border-b border-[#222a3f] pb-3 text-xs ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                    <span className="text-white">{isRtl ? 'مخاطب:' : 'Client Name:'}</span>
                    <span className="font-bold text-white">{activeBooking.clientName}</span>
                  </div>
                  <div className={`flex justify-between border-b border-[#222a3f] pb-3 text-xs ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                    <span className="text-white">{isRtl ? 'آدرس ایمیل:' : 'Email Address:'}</span>
                    <span className="font-mono text-white">{activeBooking.clientEmail}</span>
                  </div>
                  <div className={`flex justify-between border-b border-[#222a3f] pb-3 text-xs ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                    <span className="text-white">{isRtl ? 'تاریخ جلسه:' : 'Appointment Date:'}</span>
                    <span className="font-mono font-bold text-white">{activeBooking.date}</span>
                  </div>
                  <div className={`flex justify-between text-xs ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                    <span className="text-white">{isRtl ? 'ساعت جلسه (UTC):' : 'Appointment Time (UTC):'}</span>
                    <span className="font-mono font-bold text-[#ffd400]">{activeBooking.timeSlot}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 justify-center pt-4">
                  <button
                    onClick={generateICS}
                    className="px-6 py-3 bg-[#ffd400]/10 border border-[#ffd400]/25 text-[#ffd400] hover:bg-[#ffd400] hover:text-[#0b1020] font-bold rounded-xl text-xs flex items-center gap-2 transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>{t.calendarEvent}</span>
                  </button>
                  <button
                    onClick={handleNewBooking}
                    className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl text-xs border border-[#222a3f] transition-all"
                  >
                    {t.newBooking}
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
