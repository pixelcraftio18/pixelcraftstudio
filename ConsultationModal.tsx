import React from 'react';
import { Sparkles, Code2, Layers, Cpu, Database, Palette, Zap, Globe, Shield, Terminal } from 'lucide-react';

export const BrandTicker: React.FC = () => {
  const stack = [
    { name: 'React 19', icon: Code2 },
    { name: 'Tailwind CSS', icon: Palette },
    { name: 'Three.js & 3D WebGL', icon: Layers },
    { name: 'OpenAI & Generative AI', icon: Cpu },
    { name: 'Next.js Flagship', icon: Globe },
    { name: 'Google Cloud & Vercel', icon: Database },
    { name: 'Core Web Vitals 99+', icon: Zap },
    { name: 'SSL & 24/7 Security', icon: Shield },
    { name: 'TypeScript Precision', icon: Terminal },
    { name: 'Figma & Apple UI', icon: Sparkles }
  ];

  return (
    <div className="border-y border-white/10 bg-[#070913]/60 py-6 overflow-hidden relative">
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#05070f] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#05070f] to-transparent z-10 pointer-events-none" />

      <div className="flex animate-marquee gap-8 items-center">
        {[...stack, ...stack, ...stack].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white/[0.03] border border-white/5 text-slate-300 text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap hover:border-indigo-500/40 hover:text-white transition-all shadow-sm"
            >
              <Icon className="w-4 h-4 text-indigo-400" />
              <span>{item.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
