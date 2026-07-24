import React, { useState } from 'react';
import { Sparkles, Check, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { PRICING_PLANS } from '../data/agencyData';
import { Currency } from '../types';

interface PricingSectionProps {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  onOpenConsultation: (prefillPlan?: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  currency,
  setCurrency,
  onOpenConsultation
}) => {
  const [billingCycle, setBillingCycle] = useState<'project' | 'retainer'>('project');

  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-purple-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Transparent Investment Plans</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            Predictable Pricing. Extraordinary Returns.
          </h2>
          <p className="mt-4 text-slate-400 text-base">
            Choose the package that fits your ambition. No hidden costs. 100% satisfaction guarantee.
          </p>

          {/* Billing Switcher & Currency Toggle */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            
            {/* One-time vs Retainer */}
            <div className="bg-white/[0.04] p-1 rounded-xl border border-white/10 flex items-center text-xs font-semibold">
              <button
                onClick={() => setBillingCycle('project')}
                className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
                  billingCycle === 'project'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                One-Time Project Build
              </button>
              <button
                onClick={() => setBillingCycle('retainer')}
                className={`px-4 py-2 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                  billingCycle === 'retainer'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>Monthly Retainer</span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.2 rounded font-bold">
                  Save 20%
                </span>
              </button>
            </div>

            {/* Currency Button */}
            <div className="bg-white/[0.04] p-1 rounded-xl border border-white/10 flex items-center text-xs font-semibold">
              <button
                onClick={() => setCurrency('INR')}
                className={`px-3 py-2 rounded-lg transition-all cursor-pointer ${
                  currency === 'INR' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                ₹ INR
              </button>
              <button
                onClick={() => setCurrency('USD')}
                className={`px-3 py-2 rounded-lg transition-all cursor-pointer ${
                  currency === 'USD' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                $ USD
              </button>
            </div>

          </div>
        </div>

        {/* 4 Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const rawPriceINR = billingCycle === 'retainer' ? Math.round(plan.priceINR * 0.8) : plan.priceINR;
            const rawPriceUSD = billingCycle === 'retainer' ? Math.round(plan.priceUSD * 0.8) : plan.priceUSD;

            const formattedPrice = currency === 'INR'
              ? `₹${rawPriceINR.toLocaleString('en-IN')}`
              : `$${rawPriceUSD.toLocaleString('en-US')}`;

            return (
              <div
                key={plan.id}
                className={`rounded-3xl p-7 flex flex-col justify-between transition-all duration-300 relative ${
                  plan.popular
                    ? 'bg-gradient-to-b from-indigo-950/90 via-[#0a0d24] to-[#050711] border-2 border-indigo-500 shadow-2xl shadow-indigo-950/80 -translate-y-2'
                    : 'glass-panel border border-white/10 hover:border-indigo-500/40 hover:-translate-y-1'
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-pink-500 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-full shadow-lg flex items-center gap-1">
                    <Zap className="w-3 h-3 fill-white" />
                    <span>Most Popular Choice</span>
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-bold text-white font-heading">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 min-h-[36px] leading-relaxed">
                    {plan.tagline}
                  </p>

                  {/* Price Row */}
                  <div className="mt-6 pb-6 border-b border-white/10">
                    <div className="text-3xl sm:text-4xl font-black text-white font-heading">
                      {formattedPrice}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-1.5">
                      <span>{billingCycle === 'retainer' ? 'per month billed monthly' : 'one-time investment'}</span>
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-3 mt-6">
                    <span className="text-[11px] uppercase font-bold text-indigo-300 tracking-wider block">
                      Everything Included:
                    </span>
                    {plan.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom CTA & Timeline */}
                <div className="mt-8 pt-6 border-t border-white/10">
                  <div className="text-[11px] text-slate-400 mb-3 flex items-center justify-between">
                    <span>Turnaround:</span>
                    <strong className="text-white">{plan.deliveryTime}</strong>
                  </div>

                  <button
                    onClick={() => onOpenConsultation(`${plan.name} Plan (${formattedPrice})`)}
                    className={`w-full py-3.5 rounded-xl font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      plan.popular
                        ? 'bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white shadow-indigo-600/30'
                        : 'bg-white/10 hover:bg-indigo-600 text-white'
                    }`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Guarantee Banner */}
        <div className="mt-14 p-6 rounded-2xl glass-panel border border-emerald-500/30 bg-emerald-950/20 text-center max-w-2xl mx-auto flex items-center justify-center gap-3">
          <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0" />
          <p className="text-xs text-slate-200">
            <strong className="text-emerald-300 font-bold">100% Risk-Free Guarantee:</strong> If you are not delighted with your design mockup, Raja Singh Chauhan and Neha offer a 100% refund on deposits.
          </p>
        </div>

      </div>
    </section>
  );
};
