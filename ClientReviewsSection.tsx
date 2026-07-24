import React from 'react';
import { Sparkles, MapPin, Award, HeartHandshake, CheckCircle2, Mail, Phone, ArrowRight } from 'lucide-react';
import { AGENCY_INFO } from '../data/agencyData';

interface AboutSectionProps {
  onOpenConsultation: (prefillPlan?: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenConsultation }) => {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#070913]/90 border-t border-white/5">
      
      {/* Subtle background glow */}
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-indigo-600/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Craft & The People</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            The Story Behind PixelCraft Studio
          </h2>
          <p className="mt-4 text-slate-300 text-base leading-relaxed">
            {AGENCY_INFO.tagline}
          </p>
        </div>

        {/* Narrative & Lucknow Roots Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-16 items-center">
          
          {/* Story Text Box */}
          <div className="lg:col-span-7 space-y-5">
            <h3 className="text-2xl font-bold text-white font-heading">
              Rooted in Lucknow, Building for the Global Standard.
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Founded on <strong>Airforce Road in Bakshi Ka Talab, Lucknow (Near Genius Library)</strong>, PixelCraft Studio was born out of a relentless frustration with generic, sluggish templates that fail to convert customers.
            </p>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              We recognized that local businesses — whether fine dining restaurants in Hazratganj, luxury resorts in Avadh, aesthetic salons, or student hubs like Genius Library — deserve the exact same visual quality, speed, and conversion engineering as Silicon Valley startups.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 flex items-start gap-3">
                <Award className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white">Apple-Grade Standards</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Pixel perfection, smooth motion, and zero layout shift.</p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 flex items-start gap-3">
                <HeartHandshake className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white">Local Dedication</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Direct phone & WhatsApp access to Raja & Neha.</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onOpenConsultation('Meet Raja & Neha')}
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 inline-flex items-center gap-2 transition-all cursor-pointer"
              >
                <span>Schedule Discussion With Raja & Neha</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Location & Trust Badge Box */}
          <div className="lg:col-span-5 rounded-3xl p-6 sm:p-8 glass-panel border border-indigo-500/30 bg-gradient-to-br from-indigo-950/40 via-[#070913] to-purple-950/20">
            <div className="flex items-center gap-3 pb-4 border-b border-white/10">
              <div className="p-3 rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/30">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-400">Headquarters</span>
                <h4 className="text-lg font-bold text-white">Lucknow Creative Studio</h4>
              </div>
            </div>

            <div className="space-y-3 mt-5 text-xs text-slate-300">
              <div className="flex items-start gap-2">
                <span className="text-indigo-400 font-bold">📍 Address:</span>
                <span>Airforce Road, Bakshi Ka Talab, Lucknow, Uttar Pradesh</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-amber-400 font-bold">🏛️ Landmark:</span>
                <span>Near Genius Library (BKT Lucknow)</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">⚡ Guarantee:</span>
                <span>Sub-second page speeds, Google #1 Local SEO focus</span>
              </div>
            </div>

            <div className="mt-6 p-4 rounded-2xl bg-indigo-950/60 border border-indigo-500/20 text-center">
              <span className="text-[11px] text-indigo-200 block font-medium">
                Want to meet in person or via video call in Lucknow?
              </span>
              <a
                href={`https://wa.me/${AGENCY_INFO.contact.whatsapp}?text=Hi%20Raja%20and%20Neha,%20I'd%20like%20to%20meet%20regarding%20a%20website%20project!`}
                target="_blank"
                rel="noreferrer"
                className="mt-2.5 inline-flex items-center justify-center gap-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 px-4 py-2 rounded-xl transition-all shadow-md"
              >
                <span>WhatsApp Direct: {AGENCY_INFO.contact.phone}</span>
              </a>
            </div>
          </div>

        </div>

        {/* Leadership Team Spotlight: Raja Singh Chauhan & Neha */}
        <div className="mt-20">
          <div className="text-center mb-10">
            <span className="text-xs text-indigo-400 font-semibold uppercase tracking-wider">
              Executive Leadership
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white font-heading mt-1">
              Meet The Minds Crafting Your Digital Dominance
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            {/* 1. Raja Singh Chauhan */}
            <div className="group rounded-3xl overflow-hidden glass-panel border border-white/10 hover:border-indigo-500/50 transition-all p-6 bg-gradient-to-b from-white/[0.02] to-indigo-950/20">
              <div className="flex flex-col sm:flex-row items-center gap-5">
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shrink-0 border-2 border-indigo-500/40 shadow-xl shadow-indigo-950/80">
                  <img
                    src={AGENCY_INFO.founder.image}
                    alt={AGENCY_INFO.founder.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-indigo-600 text-[9px] font-bold text-white">
                    Founder
                  </div>
                </div>

                <div className="text-center sm:text-left">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                    Creative Technologist & Strategist
                  </span>
                  <h4 className="text-xl font-bold text-white font-heading mt-0.5">
                    {AGENCY_INFO.founder.name}
                  </h4>
                  <p className="text-xs font-medium text-slate-400 mt-0.5">
                    {AGENCY_INFO.founder.role}
                  </p>
                  <p className="text-[11px] text-slate-300 mt-2 line-clamp-3 leading-relaxed">
                    {AGENCY_INFO.founder.bio}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-[11px] text-slate-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  {AGENCY_INFO.founder.experience}
                </span>
                <a
                  href={`mailto:${AGENCY_INFO.founder.email}`}
                  className="text-indigo-300 hover:text-white flex items-center gap-1 font-semibold"
                >
                  <Mail className="w-3.5 h-3.5" /> Email Raja
                </a>
              </div>
            </div>

            {/* 2. Neha */}
            <div className="group rounded-3xl overflow-hidden glass-panel border border-white/10 hover:border-indigo-500/50 transition-all p-6 bg-gradient-to-b from-white/[0.02] to-purple-950/20">
              <div className="flex flex-col sm:flex-row items-center gap-5">
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shrink-0 border-2 border-purple-500/40 shadow-xl shadow-purple-950/80">
                  <img
                    src={AGENCY_INFO.projectManager.image}
                    alt={AGENCY_INFO.projectManager.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-purple-600 text-[9px] font-bold text-white">
                    PM Lead
                  </div>
                </div>

                <div className="text-center sm:text-left">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400">
                    Agile Execution & Client Success
                  </span>
                  <h4 className="text-xl font-bold text-white font-heading mt-0.5">
                    {AGENCY_INFO.projectManager.name}
                  </h4>
                  <p className="text-xs font-medium text-slate-400 mt-0.5">
                    {AGENCY_INFO.projectManager.role}
                  </p>
                  <p className="text-[11px] text-slate-300 mt-2 line-clamp-3 leading-relaxed">
                    {AGENCY_INFO.projectManager.bio}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-[11px] text-slate-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  {AGENCY_INFO.projectManager.experience}
                </span>
                <a
                  href={`tel:${AGENCY_INFO.projectManager.phone}`}
                  className="text-purple-300 hover:text-white flex items-center gap-1 font-semibold"
                >
                  <Phone className="w-3.5 h-3.5" /> Call Neha
                </a>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
