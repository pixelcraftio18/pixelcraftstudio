import React, { useState, useEffect } from 'react';
import { MessageSquare, Phone, ArrowUp, X } from 'lucide-react';
import { AGENCY_INFO } from '../data/agencyData';

export const FloatingActions: React.FC = () => {
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showChatBubble, setShowChatBubble] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${(totalScroll / windowHeight) * 100}`;
      setScrollProgress(Number(scroll));
      setShowTopBtn(window.scrollY > 350);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Scroll Progress Line */}
      <div className="fixed top-0 left-0 w-full h-[3px] z-50 bg-white/5 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Floating Action Cluster on Bottom Right */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
        
        {/* Interactive Chat Popup Bubble */}
        {showChatBubble && (
          <div className="relative bg-[#090d22]/95 border border-indigo-500/40 backdrop-blur-xl p-3.5 rounded-2xl shadow-2xl max-w-xs animate-float">
            <button
              onClick={() => setShowChatBubble(false)}
              className="absolute -top-2 -right-2 p-1 rounded-full bg-slate-800 text-slate-400 hover:text-white border border-white/10"
              aria-label="Close Chat"
            >
              <X className="w-3 h-3" />
            </button>
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <img
                  src={AGENCY_INFO.projectManager.image}
                  alt="Neha"
                  className="w-9 h-9 rounded-full object-cover border border-indigo-400"
                />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 border border-black absolute bottom-0 right-0" />
              </div>
              <div className="text-[11px]">
                <p className="font-bold text-white leading-tight">Neha (Project Lead)</p>
                <p className="text-slate-300 mt-0.5">Need a website quote in under 10 mins?</p>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center gap-2.5">
          {/* Floating Call Button */}
          <a
            href={`tel:${AGENCY_INFO.contact.phone}`}
            className="w-12 h-12 rounded-full bg-slate-900/90 hover:bg-slate-800 text-indigo-300 border border-white/20 shadow-xl flex items-center justify-center transition-all hover:scale-110"
            title="Call PixelCraft Studio"
          >
            <Phone className="w-5 h-5" />
          </a>

          {/* Floating WhatsApp Button */}
          <a
            href={`https://wa.me/${AGENCY_INFO.contact.whatsapp}?text=Hi%20PixelCraft%20Studio,%20I'd%20like%20to%20get%20a%20website%20consultation.`}
            target="_blank"
            rel="noreferrer"
            className="w-13 h-13 rounded-full bg-gradient-to-tr from-emerald-600 to-green-500 hover:from-emerald-500 hover:to-green-400 text-white shadow-xl shadow-emerald-600/40 flex items-center justify-center transition-all hover:scale-110 group"
            title="Chat on WhatsApp"
          >
            <MessageSquare className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </a>

          {/* Back to top Button */}
          {showTopBtn && (
            <button
              onClick={scrollToTop}
              className="w-11 h-11 rounded-full bg-[#090d24]/90 hover:bg-indigo-600 text-white border border-indigo-500/40 shadow-xl flex items-center justify-center transition-all cursor-pointer"
              title="Back to Top"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          )}
        </div>

      </div>
    </>
  );
};
