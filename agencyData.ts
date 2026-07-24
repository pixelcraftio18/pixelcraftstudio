import React, { useState } from 'react';
import { 
  Globe, Sparkles, Box, BarChart3, Presentation, Film, 
  TrendingUp, ShieldCheck, ArrowRight, Check, Calculator
} from 'lucide-react';
import { SERVICES_DATA } from '../data/agencyData';
import { Currency } from '../types';

interface ServicesSectionProps {
  currency: Currency;
  onOpenConsultation: (prefillPlan?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  currency,
  onOpenConsultation
}) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('web-dev');

  // Interactive Scope Calculator State
  const [calcType, setCalcType] = useState<string>('business');
  const [include3D, setInclude3D] = useState<boolean>(false);
  const [includeAI, setIncludeAI] = useState<boolean>(false);
  const [includeSEO, setIncludeSEO] = useState<boolean>(true);

  // Icon mapping
  const getIcon = (name: string) => {
    switch (name) {
      case 'Globe': return Globe;
      case 'Sparkles': return Sparkles;
      case 'Box': return Box;
      case 'BarChart3': return BarChart3;
      case 'Presentation': return Presentation;
      case 'Film': return Film;
      case 'TrendingUp': return TrendingUp;
      case 'ShieldCheck': return ShieldCheck;
      default: return Globe;
    }
  };

  // Calculator price computation
  const basePrices: Record<string, { inr: number; usd: number; title: string }> = {
    landing: { inr: 14999, usd: 299, title: 'High-Converting Landing Page' },
    business: { inr: 29999, usd: 599, title: 'Complete Business Website' },
    resort: { inr: 44999, usd: 899, title: 'Hotel, Resort & Restaurant Platform' },
    library: { inr: 34999, usd: 699, title: 'Library & Student Portal' },
    salon: { inr: 24999, usd: 499, title: 'Aesthetic Salon & Clinic Website' }
  };

  const selectedBase = basePrices[calcType] || basePrices.business;
  let totalINR = selectedBase.inr;
  let totalUSD = selectedBase.usd;

  if (include3D) { totalINR += 15000; totalUSD += 250; }
  if (includeAI) { totalINR += 10000; totalUSD += 180; }
  if (includeSEO) { totalINR += 8000; totalUSD += 150; }

  const formattedPrice = currency === 'INR' 
    ? `₹${totalINR.toLocaleString('en-IN')}` 
    : `$${totalUSD.toLocaleString('en-US')}`;

  const activeService = SERVICES_DATA.find((s) => s.id === selectedServiceId) || SERVICES_DATA[0];
  const ActiveIcon = getIcon(activeService.iconName);

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-indigo-900/10 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Full-Suite Creative & Tech Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            Services Engineered To Outperform Your Competition
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            From Lucknow local leaders to international brands, we craft digital flagships with obsessive attention to UI/UX, speed, and revenue impact.
          </p>
        </div>

        {/* 8 Core Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {SERVICES_DATA.map((srv) => {
            const Icon = getIcon(srv.iconName);
            const isSelected = selectedServiceId === srv.id;

            return (
              <div
                key={srv.id}
                onClick={() => setSelectedServiceId(srv.id)}
                className={`group relative rounded-2xl p-6 transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-gradient-to-b from-indigo-950/80 to-[#0c1024] border-2 border-indigo-500 shadow-2xl shadow-indigo-950/80 -translate-y-1.5'
                    : 'glass-panel hover:border-indigo-500/40 hover:-translate-y-1'
                }`}
              >
                <div>
                  {/* Top Row: Icon + Badge */}
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${srv.gradient} text-white shadow-lg shadow-indigo-500/20`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    {srv.badge && (
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                        {srv.badge}
                      </span>
                    )}
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-lg font-bold text-white mt-5 font-heading group-hover:text-indigo-300 transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                    {srv.description}
                  </p>

                  {/* Sub-services tags preview */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {srv.subServices.slice(0, 3).map((sub, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-white/[0.04] text-slate-300 border border-white/5"
                      >
                        {sub}
                      </span>
                    ))}
                    {srv.subServices.length > 3 && (
                      <span className="text-[10px] text-indigo-400 font-semibold px-1 py-0.5">
                        +{srv.subServices.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom Starting Price & Action */}
                <div className="pt-5 mt-5 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-medium">Starting from</span>
                    <span className="text-sm font-bold text-white font-mono">
                      {currency === 'INR' ? `₹${srv.startingPriceINR.toLocaleString('en-IN')}` : `$${srv.startingPriceUSD}`}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-indigo-400 group-hover:text-white flex items-center gap-1">
                    Details <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Active Service Detailed Spotlight Drawer */}
        <div className="mt-12 rounded-3xl glass-panel border border-indigo-500/30 p-6 sm:p-8 relative overflow-hidden bg-gradient-to-r from-indigo-950/40 via-[#070913] to-purple-950/30">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${activeService.gradient} text-white`}>
                  <ActiveIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-indigo-400 font-semibold uppercase tracking-wider">
                    {activeService.category}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
                    {activeService.title}
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                {activeService.description}
              </p>

              {/* Sub-services breakdown pills */}
              <div className="mt-6">
                <span className="text-xs text-slate-400 uppercase font-semibold block mb-2">
                  Specialized Solutions Included:
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeService.subServices.map((sub, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-200 font-medium flex items-center gap-1.5"
                    >
                      <Check className="w-3 h-3 text-emerald-400" />
                      {sub}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Features checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-6">
                {activeService.features.map((feat, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Action Card on Right */}
            <div className="lg:col-span-5 bg-white/[0.03] border border-white/10 rounded-2xl p-6 text-center lg:text-left">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-xs text-slate-400 font-medium">Estimated Turnaround</span>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  {activeService.turnaroundDays}
                </span>
              </div>

              <div className="my-4">
                <span className="text-xs text-slate-400">Starting Investment</span>
                <div className="text-3xl font-black text-white font-heading mt-1">
                  {currency === 'INR'
                    ? `₹${activeService.startingPriceINR.toLocaleString('en-IN')}`
                    : `$${activeService.startingPriceUSD}`}
                </div>
                <span className="text-[11px] text-slate-400 block mt-1">
                  100% money-back satisfaction guarantee by Raja & Neha
                </span>
              </div>

              <button
                onClick={() => onOpenConsultation(activeService.title)}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Book Scope For {activeService.title}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>

        {/* Interactive Instant Scope & Cost Estimator Calculator */}
        <div className="mt-16 rounded-3xl glass-panel border border-purple-500/30 p-6 sm:p-10 bg-gradient-to-br from-[#0c0f24] via-[#070913] to-[#120e2e]">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-purple-300 uppercase tracking-wider bg-purple-500/10 px-3 py-1 rounded-md mb-2">
                <Calculator className="w-3.5 h-3.5" />
                <span>Interactive Project Cost Estimator</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white font-heading">
                Calculate Your Custom Project Scope in Real Time
              </h3>
            </div>
            <span className="text-xs text-slate-400">
              Instant quote • Zero hidden fees
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8 items-center">
            
            {/* Options selection */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <label className="text-xs text-slate-300 font-semibold block mb-2">
                  1. Select Website / Project Category:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'landing', label: 'Landing Page' },
                    { id: 'business', label: 'Business Website' },
                    { id: 'resort', label: 'Resort / Hotel' },
                    { id: 'library', label: 'Library / Edu Portal' },
                    { id: 'salon', label: 'Salon & Spa Clinic' }
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setCalcType(opt.id)}
                      className={`p-3 rounded-xl text-xs font-semibold text-left transition-all cursor-pointer ${
                        calcType === opt.id
                          ? 'bg-indigo-600 text-white border-2 border-indigo-400 shadow-md'
                          : 'bg-white/[0.04] text-slate-300 border border-white/10 hover:bg-white/[0.08]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add-ons checkboxes */}
              <div>
                <label className="text-xs text-slate-300 font-semibold block mb-2">
                  2. Choose Optional Supercharging Add-ons:
                </label>
                <div className="space-y-2">
                  <label className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.06] cursor-pointer">
                    <span className="text-xs font-medium text-slate-200">
                      3D Interactive WebGL Models / Architectural Renders (+{currency === 'INR' ? '₹15,000' : '$250'})
                    </span>
                    <input
                      type="checkbox"
                      checked={include3D}
                      onChange={(e) => setInclude3D(e.target.checked)}
                      className="w-4 h-4 accent-indigo-600 rounded"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.06] cursor-pointer">
                    <span className="text-xs font-medium text-slate-200">
                      AI Generative Cinematic Promo Video (+{currency === 'INR' ? '₹10,000' : '$180'})
                    </span>
                    <input
                      type="checkbox"
                      checked={includeAI}
                      onChange={(e) => setIncludeAI(e.target.checked)}
                      className="w-4 h-4 accent-indigo-600 rounded"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.06] cursor-pointer">
                    <span className="text-xs font-medium text-slate-200">
                      Lucknow Local Google SEO & 99+ Speed Tuning (+{currency === 'INR' ? '₹8,000' : '$150'})
                    </span>
                    <input
                      type="checkbox"
                      checked={includeSEO}
                      onChange={(e) => setIncludeSEO(e.target.checked)}
                      className="w-4 h-4 accent-indigo-600 rounded"
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Live Real-Time Cost Summary Badge */}
            <div className="lg:col-span-5 rounded-2xl bg-gradient-to-b from-indigo-950 to-[#0a0d20] border-2 border-indigo-500/40 p-6 text-center shadow-2xl">
              <span className="text-xs text-indigo-300 font-semibold uppercase tracking-wider block">
                Estimated Project Total
              </span>
              <div className="text-4xl sm:text-5xl font-black text-white font-heading my-3">
                {formattedPrice}
              </div>
              <p className="text-xs text-slate-300 mb-6">
                Includes responsive coding, free SSL, WhatsApp integration & 30-day care.
              </p>

              <button
                onClick={() => onOpenConsultation(`Custom Scope (${selectedBase.title}) ~ ${formattedPrice}`)}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-600 text-white font-bold text-sm shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Lock In This Custom Estimate</span>
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
