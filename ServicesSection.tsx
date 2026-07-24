import React, { useState } from 'react';
import { Sparkles, Eye, ArrowUpRight, Check, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/agencyData';
import { ProjectItem } from '../types';

interface PortfolioSectionProps {
  onOpenConsultation: (prefillPlan?: string) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onOpenConsultation }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);

  const categories = ['All', 'Hospitality', 'Salon & Wellness', 'Library & Edu', '3D & AI', 'Branding'];

  const filteredProjects = activeCategory === 'All'
    ? PORTFOLIO_DATA
    : PORTFOLIO_DATA.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 relative overflow-hidden bg-[#070913]/70 border-t border-white/5">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Proven Business Impact</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
              Featured Client Masterpieces
            </h2>
            <p className="mt-3 text-slate-400 text-base max-w-xl">
              Explore recent digital flagships engineered by Raja Singh Chauhan and Neha that generated breakthrough conversions.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5 bg-white/[0.03] p-1.5 rounded-2xl border border-white/10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group rounded-3xl overflow-hidden glass-panel border border-white/10 hover:border-indigo-500/50 transition-all duration-500 flex flex-col justify-between"
            >
              <div>
                {/* Image Container with Hover Actions */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070913] via-transparent to-transparent opacity-80" />

                  {/* Top Floating Category & Location */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/60 backdrop-blur-md text-indigo-300 border border-white/10">
                      {project.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-black/60 backdrop-blur-md text-slate-300 border border-white/10">
                      {project.location}
                    </span>
                  </div>

                  {/* Hover Actions: Fullscreen & Quick Details */}
                  <div className="absolute inset-0 bg-indigo-950/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <button
                      onClick={() => setFullscreenImage(project.image)}
                      className="p-3 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-md transition-all cursor-pointer"
                      title="Fullscreen Preview"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="px-4 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Project Details</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Content Box */}
                <div className="p-6">
                  <div className="text-[11px] text-indigo-400 font-semibold uppercase tracking-wider">
                    {project.client} • {project.year}
                  </div>
                  <h3 className="text-lg font-bold text-white font-heading mt-1.5 group-hover:text-indigo-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                    {project.summary}
                  </p>

                  {/* Impact Metric Pills */}
                  <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-white/10">
                    {project.metrics.slice(0, 2).map((m, i) => (
                      <div key={i} className="p-2 rounded-xl bg-white/[0.03] text-center">
                        <div className="text-sm font-bold text-emerald-400 font-mono">
                          {m.value}
                        </div>
                        <div className="text-[10px] text-slate-400 font-medium truncate">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Action */}
              <div className="px-6 pb-6 pt-0">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="w-full py-2.5 rounded-xl bg-white/[0.05] hover:bg-indigo-600 text-slate-200 hover:text-white font-semibold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Read Case Study Popup</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Project Details Popup Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-fadeIn">
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl glass-panel border border-indigo-500/40 p-6 sm:p-8 bg-[#090c1c]">
            
            {/* Close button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Content */}
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  {selectedProject.category}
                </span>
                <span className="text-xs text-slate-400">
                  {selectedProject.location} • {selectedProject.year}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
                {selectedProject.title}
              </h3>

              <div className="rounded-2xl overflow-hidden aspect-[16/9] border border-white/10">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Challenge vs Solution */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-rose-950/20 border border-rose-500/20">
                  <span className="text-xs font-bold text-rose-400 uppercase tracking-wider block mb-1">
                    The Client Challenge:
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {selectedProject.challenge}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/20">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
                    PixelCraft Solution:
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              {/* Verified Metrics */}
              <div>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                  Verified Project Results:
                </span>
                <div className="grid grid-cols-3 gap-3">
                  {selectedProject.metrics.map((m, i) => (
                    <div key={i} className="p-3 rounded-xl bg-white/[0.04] border border-white/10 text-center">
                      <div className="text-lg font-black text-emerald-400 font-mono">
                        {m.value}
                      </div>
                      <div className="text-[11px] text-slate-300 font-medium">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2 pt-2">
                {selectedProject.tags.map((tag, i) => (
                  <span key={i} className="text-xs px-3 py-1 rounded-lg bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 flex items-center gap-1">
                    <Check className="w-3 h-3 text-emerald-400" />
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3 justify-end">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 text-xs font-semibold cursor-pointer"
                >
                  Close Case Study
                </button>
                <button
                  onClick={() => {
                    const title = selectedProject.title;
                    setSelectedProject(null);
                    onOpenConsultation(`Similar to ${title}`);
                  }}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Build A Similar Website For Me</span>
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Image Lightbox */}
      {fullscreenImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-2xl cursor-pointer"
          onClick={() => setFullscreenImage(null)}
        >
          <button
            onClick={() => setFullscreenImage(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={fullscreenImage}
            alt="Fullscreen Preview"
            className="max-w-[95vw] max-h-[90vh] object-contain rounded-2xl shadow-2xl"
          />
        </div>
      )}

    </section>
  );
};
