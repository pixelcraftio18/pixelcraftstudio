import React, { useState } from 'react';
import { Star, CheckCircle2, ShieldCheck } from 'lucide-react';
import { REVIEWS_DATA } from '../data/agencyData';

export const ClientReviewsSection: React.FC = () => {
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);

  const stats = [
    { label: 'Verified 5-Star Reviews', value: '4.98 / 5.0' },
    { label: 'Client Retention Rate', value: '99.4%' },
    { label: 'Customer Revenue Lift', value: '+3.8x Avg' },
    { label: 'On-Time Delivery Record', value: '100%' }
  ];

  return (
    <section id="reviews" className="py-24 relative overflow-hidden bg-[#070913]/60 border-t border-white/5">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>100% Client Satisfaction Track Record</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            Loved By Business Owners & Directors
          </h2>
          <p className="mt-4 text-slate-400 text-base">
            Read real feedback from resort directors, clinic founders, library administrators, and startups who scaled their revenue with PixelCraft Studio.
          </p>
        </div>

        {/* Animated Statistics Banner */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12 p-6 rounded-3xl glass-panel border border-indigo-500/30 bg-gradient-to-r from-indigo-950/40 via-[#070913] to-purple-950/40">
          {stats.map((s, idx) => (
            <div key={idx} className="text-center p-3">
              <div className="text-2xl sm:text-3xl font-black text-white font-heading">
                {s.value}
              </div>
              <div className="text-xs text-slate-300 font-medium mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Featured Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-14">
          {REVIEWS_DATA.map((rev, index) => (
            <div
              key={rev.id}
              onClick={() => setActiveReviewIndex(index)}
              className={`p-8 rounded-3xl transition-all duration-300 relative flex flex-col justify-between cursor-pointer ${
                activeReviewIndex === index
                  ? 'glass-panel border-2 border-indigo-500 shadow-2xl shadow-indigo-950/80 -translate-y-1'
                  : 'glass-panel border border-white/10 hover:border-indigo-500/40'
              }`}
            >
              <div>
                {/* Top Row: Stars + Metric Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>

                  <span className="text-[11px] font-bold text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-500/30">
                    {rev.metric}
                  </span>
                </div>

                {/* Quote */}
                <p className="mt-5 text-sm sm:text-base text-slate-200 leading-relaxed italic">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>

              {/* Client Profile */}
              <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <img
                    src={rev.avatar}
                    alt={rev.clientName}
                    className="w-12 h-12 rounded-full object-cover border-2 border-indigo-400"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white font-heading">
                      {rev.clientName}
                    </h4>
                    <p className="text-[11px] text-slate-400">
                      {rev.role}, <strong className="text-slate-300">{rev.company}</strong>
                    </p>
                  </div>
                </div>

                {rev.verified && (
                  <div className="hidden sm:flex items-center gap-1 text-[10px] font-bold text-emerald-400 uppercase tracking-wider bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Verified Project</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
