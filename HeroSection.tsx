import React, { useState } from 'react';
import { Sparkles, ArrowRight, Heart, CheckCircle2 } from 'lucide-react';
import { AGENCY_INFO } from '../data/agencyData';
import confetti from 'canvas-confetti';

interface FooterProps {
  onOpenConsultation: (prefillPlan?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenConsultation }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubscribed(true);
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 }
      });
    }
  };

  return (
    <footer className="relative bg-[#03050c] border-t border-white/10 pt-20 pb-12 overflow-hidden text-slate-400">
      
      {/* Top Banner CTA inside Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-r from-indigo-950 via-[#0a0d24] to-purple-950 border border-indigo-500/40 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
              Ready For A Breakthrough Website?
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white font-heading">
              Let&apos;s Build Something World-Class Together.
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Contact Raja Singh Chauhan &amp; Neha today for your free strategy blueprint.
            </p>
          </div>

          <button
            onClick={() => onOpenConsultation()}
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/40 hover:scale-105 transition-all flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Claim Free Scope &amp; Mockup</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        
        {/* Col 1: Brand & Bio */}
        <div className="lg:col-span-2 space-y-4">
          <a href="#" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 p-[1.5px]">
              <div className="w-full h-full bg-[#070913] rounded-[10px] flex items-center justify-center font-extrabold text-indigo-400 font-mono">
                PC
              </div>
            </div>
            <span className="text-xl font-extrabold text-white font-heading">
              PixelCraft<span className="text-indigo-400 font-normal">.Studio</span>
            </span>
          </a>

          <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
            {AGENCY_INFO.tagline} Rooted in Airforce Road, Bakshi Ka Talab, Lucknow (Near Genius Library). Serving forward-thinking brands worldwide.
          </p>

          <div className="text-xs text-slate-400 space-y-1 pt-1">
            <p><strong>Founder:</strong> Raja Singh Chauhan</p>
            <p><strong>Project Manager:</strong> Neha</p>
            <p><strong>Email:</strong> {AGENCY_INFO.contact.email}</p>
          </div>
        </div>

        {/* Col 2: Services Links */}
        <div className="space-y-3 text-xs">
          <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
            Key Services
          </h4>
          <ul className="space-y-2">
            <li><a href="#services" className="hover:text-indigo-400 transition-colors">Website Development</a></li>
            <li><a href="#services" className="hover:text-indigo-400 transition-colors">Restaurant &amp; Resort Sites</a></li>
            <li><a href="#services" className="hover:text-indigo-400 transition-colors">Salon &amp; Clinic Portals</a></li>
            <li><a href="#services" className="hover:text-indigo-400 transition-colors">Library Management UI</a></li>
            <li><a href="#services" className="hover:text-indigo-400 transition-colors">3D Product &amp; Architecture</a></li>
            <li><a href="#services" className="hover:text-indigo-400 transition-colors">Logo &amp; Brand Identity</a></li>
          </ul>
        </div>

        {/* Col 3: Navigation */}
        <div className="space-y-3 text-xs">
          <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
            Quick Links
          </h4>
          <ul className="space-y-2">
            <li><a href="#portfolio" className="hover:text-indigo-400 transition-colors">Client Showcase</a></li>
            <li><a href="#gallery" className="hover:text-indigo-400 transition-colors">Masonry Archive</a></li>
            <li><a href="#about" className="hover:text-indigo-400 transition-colors">About Raja &amp; Neha</a></li>
            <li><a href="#why-us" className="hover:text-indigo-400 transition-colors">Why Choose Us</a></li>
            <li><a href="#pricing" className="hover:text-indigo-400 transition-colors">Pricing Packages</a></li>
            <li><a href="#contact" className="hover:text-indigo-400 transition-colors">Lucknow Location</a></li>
          </ul>
        </div>

        {/* Col 4: Newsletter */}
        <div className="space-y-3 text-xs">
          <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
            Design &amp; Growth Insights
          </h4>
          <p className="text-[11px] text-slate-400">
            Subscribe for free weekly design breakdowns, conversion hacks, and Web3/AI updates.
          </p>

          {newsletterSubscribed ? (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[11px] flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Subscribed successfully!</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                required
                placeholder="Enter your email..."
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1 cursor-pointer"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </form>
          )}
        </div>

      </div>

      {/* Bottom Copyright & Credit Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 mt-12 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 gap-4">
        <div>
          © {new Date().getFullYear()} <strong>PixelCraft Studio</strong>. All rights reserved. Founded by Raja Singh Chauhan.
        </div>
        <div className="flex items-center gap-1">
          <span>Crafted with</span>
          <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
          <span>in Lucknow, India for global excellence.</span>
        </div>
      </div>

    </footer>
  );
};
