import React, { useState } from 'react';
import { Sparkles, ArrowRight, Play, CheckCircle2, ShieldCheck, Zap, Star } from 'lucide-react';
import { AGENCY_INFO } from '../data/agencyData';

interface HeroSectionProps {
  onOpenConsultation: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenConsultation }) => {
  const [activeTab, setActiveTab] = useState<'restaurant' | 'resort' | 'salon' | 'library'>('resort');

  const previews = {
    resort: {
      title: 'The Royal Avadh Resort & Suites',
      category: 'Luxury Hospitality Web Experience',
      image: 'https://images.pexels.com/photos/8312027/pexels-photo-8312027.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      badge: '310% Booking Lift',
      tag: '5-Star Resort Platform'
    },
    restaurant: {
      title: 'Velvet & Oak Gourmet Lounge',
      category: 'Fine Dining & Cocktail Bar',
      image: 'https://images.pexels.com/photos/5676266/pexels-photo-5676266.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      badge: 'Interactive QR Menu',
      tag: 'Culinary Digital Hub'
    },
    salon: {
      title: 'Aura Luxe Aesthetics & Spa',
      category: 'Medical Aesthetics & Wellness',
      image: 'https://images.pexels.com/photos/6899538/pexels-photo-6899538.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      badge: '24/7 Slot Booking',
      tag: 'Aesthetic Clinic UI'
    },
    library: {
      title: 'Genius Study Hub & Digital Library',
      category: 'Modern Education & Library Space',
      image: 'https://images.pexels.com/photos/35378714/pexels-photo-35378714.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      badge: '1,200+ Live Members',
      tag: 'Seat Allocation App'
    }
  };

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-8 pb-20 overflow-hidden">
      {/* Background Animated Gradients & Glowing Orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] sm:w-[950px] h-[550px] bg-gradient-to-tr from-indigo-600/20 via-purple-600/15 to-pink-500/10 blur-[130px] rounded-full animate-pulse-glow" />
        <div className="absolute top-1/3 -left-40 w-96 h-96 bg-blue-600/15 blur-[120px] rounded-full" />
        <div className="absolute bottom-10 -right-40 w-96 h-96 bg-pink-600/15 blur-[120px] rounded-full" />
        
        {/* Subtle grid mesh */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e1b4b10_1px,transparent_1px),linear-gradient(to_bottom,#1e1b4b10_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        
        {/* Top Floating Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-panel border-indigo-500/30 text-indigo-200 text-xs sm:text-sm font-medium shadow-xl shadow-indigo-950/60 hover:border-indigo-400/60 transition-all">
            <span className="flex items-center gap-1 text-amber-400 font-semibold">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>Award-Winning Agency</span>
            </span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-300">Founded by <strong className="text-white">Raja Singh Chauhan</strong> & <strong className="text-white">Neha</strong></span>
          </div>
        </div>

        {/* Animated Headline */}
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-heading leading-[1.1]">
            We Build Websites That{' '}
            <span className="glow-gradient-text block sm:inline">
              Turn Visitors Into Customers.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-base sm:text-lg lg:text-xl text-slate-300 font-normal leading-relaxed max-w-3xl mx-auto">
            {AGENCY_INFO.heroSubtitle}
          </p>

          {/* Animated CTA Action Row */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5">
            
            {/* CTA 1: Book Free Consultation */}
            <button
              onClick={onOpenConsultation}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-bold text-base shadow-2xl shadow-indigo-600/40 hover:shadow-indigo-500/70 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group cursor-pointer"
            >
              <Sparkles className="w-5 h-5 text-indigo-200 group-hover:rotate-12 transition-transform" />
              <span>Book Free Consultation</span>
              <ArrowRight className="w-4 h-4 text-indigo-200 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* CTA 2: View Our Work */}
            <a
              href="#portfolio"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl glass-panel text-white font-semibold text-base border-white/15 hover:border-indigo-400/50 hover:bg-white/[0.08] transition-all flex items-center justify-center gap-2 group"
            >
              <Play className="w-4 h-4 fill-white text-white group-hover:scale-110 transition-transform" />
              <span>View Our Work</span>
            </a>
          </div>

          {/* Value Micro-Pillars */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Apple-Grade Polish
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" /> 99+ Google PageSpeed
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-indigo-400" /> Lucknow Roots • Global Standards
            </span>
          </div>
        </div>

        {/* Hero Interactive Live Demo Showcase Mockup */}
        <div className="mt-14 max-w-5xl mx-auto">
          <div className="relative rounded-3xl p-1.5 bg-gradient-to-b from-indigo-500/40 via-purple-500/20 to-transparent shadow-2xl shadow-indigo-950/80">
            
            {/* Glass Container */}
            <div className="bg-[#070913]/95 backdrop-blur-2xl rounded-[22px] border border-white/10 p-4 sm:p-6 overflow-hidden">
              
              {/* Window Controls & Sector Switcher Tabs */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="text-xs text-slate-400 ml-2 font-mono hidden sm:inline">
                    pixelcraft.studio/live-preview
                  </span>
                </div>

                {/* Switcher Buttons */}
                <div className="flex items-center gap-1 bg-white/[0.05] p-1 rounded-xl border border-white/10 overflow-x-auto max-w-full">
                  {(['resort', 'restaurant', 'salon', 'library'] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-3 py-1 text-xs font-semibold rounded-lg capitalize transition-all cursor-pointer whitespace-nowrap ${
                        activeTab === tab
                          ? 'bg-indigo-600 text-white shadow-md'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Showcase Image & Live Card Overlay */}
              <div className="relative mt-4 rounded-xl overflow-hidden group aspect-[16/9] sm:aspect-[21/9]">
                <img
                  src={previews[activeTab].image}
                  alt={previews[activeTab].title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Gradient vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#070913] via-transparent to-transparent opacity-90" />

                {/* Dynamic Floating Badge */}
                <div className="absolute top-4 right-4 bg-indigo-950/90 backdrop-blur-md border border-indigo-500/40 px-3.5 py-1.5 rounded-full text-xs font-bold text-indigo-200 shadow-xl flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  {previews[activeTab].badge}
                </div>

                {/* Bottom Card Info */}
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400 bg-indigo-950/80 px-2.5 py-1 rounded-md border border-indigo-500/30">
                      {previews[activeTab].tag}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-white mt-1.5 font-heading drop-shadow-md">
                      {previews[activeTab].title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 drop-shadow">
                      {previews[activeTab].category}
                    </p>
                  </div>

                  <a
                    href="#portfolio"
                    className="px-4 py-2 rounded-xl bg-white/90 hover:bg-white text-slate-900 font-bold text-xs shadow-lg transition-all flex items-center gap-1.5"
                  >
                    <span>Inspect Build</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Bottom Live Metrics Strip */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-5 mt-4 border-t border-white/10 text-center">
                {AGENCY_INFO.stats.map((stat, i) => (
                  <div key={i} className="p-2 rounded-xl bg-white/[0.02]">
                    <div className="text-xl sm:text-2xl font-black text-white font-heading">
                      {stat.value}
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-400 font-medium mt-0.5">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
