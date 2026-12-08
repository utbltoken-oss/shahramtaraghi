/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, User, Bot, HelpCircle } from 'lucide-react';
import { Language, Message } from '../types';
import { chatbotTranslations, coachBotDatabase } from '../data';

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.498 1.452 5.418 1.453 5.389 0 9.773-4.382 9.776-9.77 0-2.61-1.016-5.063-2.858-6.908C17.14 2.08 14.69 1.066 12.01 1.066 6.623 1.066 2.24 5.45 2.238 10.84c0 1.943.506 3.84 1.467 5.474l-.993 3.633 3.714-.974c-.03.015-.03.015 0 0zM17.487 14.4c-.3-.15-1.774-.875-2.049-.976-.275-.1-.475-.15-.675.15-.2.3-.775.976-.95 1.176-.175.2-.35.225-.65.075-.3-.15-1.267-.467-2.413-1.49-1-.892-1.674-1.994-1.874-2.344-.2-.35-.021-.54.129-.689.135-.135.3-.35.45-.525.15-.175.2-.3.3-.5s.05-.375-.025-.525C9.44 8.7 8.81 7.15 8.549 6.52c-.255-.615-.514-.532-.675-.54-.15-.008-.325-.01-.5-.01-.175 0-.46.066-.7.325-.24.26-.915.894-.915 2.18s.935 2.52 1.06 2.68c.125.16 1.84 2.812 4.458 3.94 2.617 1.127 2.617.75 3.092.707.475-.043 1.774-.725 2.024-1.425.25-.7.25-1.3 1.175-1.45-.075.15-.3.15-.3.15z" />
  </svg>
);

interface ChatyCoachProps {
  language: Language;
}

export default function ChatyCoach({ language }: ChatyCoachProps) {
  const t = chatbotTranslations[language];
  const isRtl = language === 'fa';

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Suggested quick prompts
  const suggestions = [
    { text: t.suggested1, tag: 'leadership' },
    { text: t.suggested2, tag: 'academy' },
    { text: t.suggested3, tag: 'mehr' },
    { text: t.suggested4, tag: 'pricing' }
  ];

  // Initialize with welcome message
  useEffect(() => {
    setMessages([
      {
        id: 'welcome_msg',
        sender: 'bot',
        text: t.welcome,
        timestamp: new Date()
      }
    ]);
  }, [language]);

  // Auto scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSendMessage = (textToSend: string, tag?: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: `m_${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate coaching advisor response with smart delays
    setTimeout(() => {
      let botResponse = '';
      const query = textToSend.toLowerCase();

      // Check tag or parse keywords
      if (tag === 'leadership' || query.includes('scale') || query.includes('leadership') || query.includes('team') || query.includes('رهبر') || query.includes('تیم') || query.includes('مدیریت')) {
        botResponse = coachBotDatabase[language].leadership;
      } else if (tag === 'academy' || query.includes('academy') || query.includes('course') || query.includes('blockchain') || query.includes('web3') || query.includes('آکادمی') || query.includes('بلاکچین') || query.includes('دوره')) {
        botResponse = coachBotDatabase[language].academy;
      } else if (tag === 'mehr' || query.includes('accounting') || query.includes('mehr') || query.includes('finance') || query.includes('حسابدار') || query.includes('مهر') || query.includes('مالی')) {
        botResponse = coachBotDatabase[language].mehr;
      } else if (tag === 'pricing' || query.includes('price') || query.includes('plan') || query.includes('cost') || query.includes('book') || query.includes('coaching') || query.includes('قیمت') || query.includes('پلن') || query.includes('هزینه') || query.includes('طرح') || query.includes('رزرو')) {
        botResponse = coachBotDatabase[language].pricing;
      } else {
        botResponse = coachBotDatabase[language].default;
      }

      const botMsg: Message = {
        id: `m_${Date.now() + 1}`,
        sender: 'bot',
        text: botResponse,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1000);
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputText);
  };

  return (
    <>
      {/* Floating Bubble Trigger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-28 md:bottom-6 right-6 z-50 p-4 rounded-full bg-[#ffd400] text-[#0b1020] hover:bg-[#ffd400]/95 shadow-xl shadow-[#ffd400]/20 hover:shadow-[#ffd400]/40 transition-all transform hover:scale-105 flex items-center justify-center"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </button>

      {/* Chat sliding container */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className={`fixed bottom-[168px] md:bottom-24 right-4 left-4 md:right-6 md:left-auto md:max-w-[380px] h-[450px] md:h-[520px] bg-[#111727] border border-[#222a3f] rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden ${
              isRtl ? 'direction-rtl' : ''
            }`}
          >
            {/* Header */}
            <div className="p-4 bg-[#ffd400] text-[#0b1020] flex items-center justify-between">
              <div className={`flex items-center gap-3 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
                <div className="w-9 h-9 rounded-full bg-[#0b1020]/15 border border-[#0b1020]/10 flex items-center justify-center font-black text-xs">
                  ST
                </div>
                <div>
                  <h4 className="font-extrabold text-xs tracking-wide">SHAHRAM AI COACH</h4>
                  <p className="text-[10px] opacity-85 font-semibold">{isRtl ? 'مشاور ارشد کسب‌وکار' : 'Executive AI Advisor'}</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-[#0b1020] opacity-80 hover:opacity-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Messages flow */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#0b1020]/40">
              {messages.map((msg) => {
                const isUser = msg.sender === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2.5 ${isUser ? (isRtl ? 'flex-row' : 'flex-row-reverse') : (isRtl ? 'flex-row-reverse' : 'flex-row')}`}
                  >
                    {/* Icon badge */}
                    <div className={`p-1.5 rounded-lg flex-shrink-0 border ${
                      isUser ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-[#ffd400]/15 border-[#ffd400]/30 text-[#ffd400]'
                    }`}>
                      {isUser ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                    </div>

                    {/* Speech bubble & WhatsApp forward wrapper */}
                    <div className="flex flex-col max-w-[78%]">
                      <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                        isUser
                          ? 'bg-slate-800 text-white rounded-tr-none'
                          : 'bg-[#111727] text-[#dfe4ff] border border-[#222a3f] rounded-tl-none'
                      } ${isRtl ? 'text-right' : 'text-left'}`}>
                        {msg.text}
                      </div>
                      {isUser && (
                        <a
                          href={`https://api.whatsapp.com/send?phone=989391179390&text=${encodeURIComponent(msg.text)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`mt-1 flex items-center gap-1.5 text-[10px] text-green-400 hover:text-green-300 transition-colors ${
                            isRtl ? 'self-start flex-row-reverse' : 'self-end flex-row'
                          }`}
                        >
                          <WhatsAppIcon />
                          <span>{isRtl ? 'ارسال درخواست به واتساپ' : 'Send to WhatsApp'}</span>
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Bot typing simulation */}
              {isTyping && (
                <div className={`flex items-start gap-2.5 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className="p-1.5 rounded-lg border bg-[#ffd400]/15 border-[#ffd400]/30 text-[#ffd400]">
                    <Bot className="w-3.5 h-3.5 animate-bounce" />
                  </div>
                  <div className="bg-[#111727] border border-[#222a3f] p-3 rounded-2xl text-[10px] text-[#9fb3da] flex gap-1 items-center rounded-tl-none">
                    <span className="animate-ping w-1.5 h-1.5 rounded-full bg-[#ffd400]" />
                    <span className="font-semibold">{isRtl ? 'درحال پاسخ‌دهی...' : 'Shahram is typing...'}</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestions Board */}
            <div className="p-3 bg-[#111727] border-t border-[#222a3f] space-y-2">
              <span className={`text-[9px] uppercase font-bold text-slate-500 flex gap-1 items-center ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                <HelpCircle className="w-3 h-3" />
                <span>{isRtl ? 'سوالات متداول مراجعین' : 'Ask Shahram About'}</span>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {suggestions.map((sug, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(sug.text, sug.tag)}
                    className="px-2.5 py-1 text-[10px] font-semibold text-[#9fb3da] hover:text-white bg-[#0b1020]/60 border border-[#222a3f] hover:border-slate-600 rounded-lg transition-all"
                  >
                    {sug.text}
                  </button>
                ))}
              </div>
            </div>

            {/* Form Input Footer */}
            <form onSubmit={handleFormSubmit} className="p-3 bg-[#111727] border-t border-[#222a3f] flex gap-2">
              <input
                type="text"
                placeholder={t.placeholder}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className={`flex-1 bg-[#0b1020] border border-[#222a3f] focus:border-[#ffd400]/50 rounded-xl px-3 py-2 text-xs text-white focus:outline-none ${
                  isRtl ? 'text-right' : 'text-left'
                }`}
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                title={isRtl ? 'ارسال به هوش مصنوعی' : 'Send to AI'}
                className="p-2.5 bg-[#ffd400] hover:bg-[#ffd400]/95 disabled:opacity-45 text-[#0b1020] rounded-xl flex items-center justify-center transition-all active:scale-95"
              >
                <Send className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
              </button>
              <a
                href={inputText.trim() 
                  ? `https://api.whatsapp.com/send?phone=989391179390&text=${encodeURIComponent(inputText)}`
                  : 'https://api.whatsapp.com/send?phone=989391179390'
                }
                target="_blank"
                rel="noopener noreferrer"
                title={isRtl ? 'ارسال به واتساپ' : 'Send to WhatsApp'}
                className="p-2.5 bg-[#25d366] hover:bg-[#20ba5a] text-white rounded-xl flex items-center justify-center transition-all shadow-md shadow-green-600/10 hover:shadow-green-600/35 active:scale-95"
              >
                <WhatsAppIcon />
              </a>
            </form>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
