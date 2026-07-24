import React, { useState } from 'react';
import { ChevronDown, MessageCircleQuestion, Search, ArrowRight } from 'lucide-react';
import { FAQS_DATA, AGENCY_INFO } from '../data/agencyData';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [faqSearch, setFaqSearch] = useState<string>('');

  const filteredFaqs = FAQS_DATA.filter(
    (faq) =>
      faq.q.toLowerCase().includes(faqSearch.toLowerCase()) ||
      faq.a.toLowerCase().includes(faqSearch.toLowerCase())
  );

  return (
    <section id="faq" className="py-24 relative overflow-hidden bg-[#070913]/80 border-t border-white/5">
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <MessageCircleQuestion className="w-3.5 h-3.5" />
            <span>Frequently Answered Inquiries</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            Got Questions? We Have Answers.
          </h2>
          <p className="mt-3 text-slate-400 text-base">
            Everything you need to know about working with Raja Singh Chauhan and Neha at PixelCraft Studio.
          </p>

          {/* Quick FAQ Search Bar */}
          <div className="relative max-w-md mx-auto mt-8">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={faqSearch}
              onChange={(e) => setFaqSearch(e.target.value)}
              placeholder="Search questions (e.g. turnaround, Lucknow, maintenance)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Animated Accordion List */}
        <div className="space-y-4 mt-12">
          {filteredFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`rounded-2xl transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'glass-panel border-2 border-indigo-500/50 shadow-xl'
                    : 'glass-panel border border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-white font-heading">
                    {faq.q}
                  </span>
                  <div
                    className={`p-1.5 rounded-full bg-white/5 text-indigo-400 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-indigo-600 text-white' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-0 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/5 animate-fadeIn">
                    <p className="mt-3">{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions prompt */}
        <div className="mt-12 text-center p-6 rounded-2xl bg-indigo-950/40 border border-indigo-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="text-sm font-bold text-white">Have a unique question not listed here?</h4>
            <p className="text-xs text-slate-300 mt-0.5">Chat directly with Neha or Raja on WhatsApp.</p>
          </div>

          <a
            href={`https://wa.me/${AGENCY_INFO.contact.whatsapp}?text=Hi%20PixelCraft%20Studio,%20I%20have%20a%20question%20about%20my%20website.`}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md inline-flex items-center gap-1.5 transition-all"
          >
            <span>Ask On WhatsApp</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
};
