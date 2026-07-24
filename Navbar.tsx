import React, { useState, useMemo } from 'react';
import { Sparkles, Search, ZoomIn, X, Filter } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/agencyData';
import { GalleryItem } from '../types';

export const GallerySection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);

  // Extract unique categories dynamically from the data so it supports unlimited future additions seamlessly
  const categories = useMemo(() => {
    const cats = new Set<string>();
    cats.add('All');
    GALLERY_ITEMS.forEach((item) => cats.add(item.category));
    return Array.from(cats);
  }, []);

  // Filter gallery items by search query and category
  const filteredGallery = useMemo(() => {
    return GALLERY_ITEMS.filter((item) => {
      const matchCat = selectedCategory === 'All' || item.category === selectedCategory;
      const query = searchTerm.toLowerCase();
      const matchSearch =
        !searchTerm ||
        item.title.toLowerCase().includes(query) ||
        item.caption.toLowerCase().includes(query) ||
        item.tags.some((t) => t.toLowerCase().includes(query));
      return matchCat && matchSearch;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <section id="gallery" className="py-24 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated Visual Archive</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            Infinite Inspiration Gallery
          </h2>
          <p className="mt-3 text-slate-400 text-base">
            Search and explore ultra-high resolution digital renders, luxury website layouts, and brand visual assets.
          </p>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-2xl glass-panel border border-white/10">
          
          {/* Keyword Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search gallery by keyword (e.g. resort, dashboard, 3D)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 transition-colors"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Dynamic Category Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
            <Filter className="w-4 h-4 text-slate-500 hidden sm:inline mr-1" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white bg-white/[0.02] hover:bg-white/[0.06]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* Gallery Masonry Layout */}
        {filteredGallery.length === 0 ? (
          <div className="text-center py-16 text-slate-400 text-sm">
            No visuals match &ldquo;{searchTerm}&rdquo;. Try another search keyword.
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 mt-10">
            {filteredGallery.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveLightboxItem(item)}
                className="break-inside-avoid group relative rounded-3xl overflow-hidden glass-panel border border-white/10 hover:border-indigo-500/50 transition-all duration-500 cursor-pointer shadow-xl"
              >
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-auto object-cover group-hover:scale-106 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070913] via-transparent to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-300" />

                  {/* Hover Overlay Details */}
                  <div className="absolute inset-0 p-5 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-indigo-950/80 text-indigo-300 border border-indigo-500/30 backdrop-blur-md">
                        {item.category}
                      </span>
                      <div className="p-2 rounded-full bg-white/20 text-white backdrop-blur-md">
                        <ZoomIn className="w-4 h-4" />
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-white font-heading">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-slate-300 mt-1 line-clamp-2">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Fullscreen Interactive Lightbox */}
      {activeLightboxItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-2xl animate-fadeIn">
          
          <button
            onClick={() => setActiveLightboxItem(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="relative max-w-5xl w-full max-h-[92vh] flex flex-col items-center">
            <img
              src={activeLightboxItem.image}
              alt={activeLightboxItem.title}
              className="max-h-[70vh] w-auto max-w-full object-contain rounded-2xl shadow-2xl border border-white/10"
            />

            <div className="mt-4 text-center max-w-xl">
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
                {activeLightboxItem.category} • {activeLightboxItem.client}
              </span>
              <h3 className="text-xl font-bold text-white mt-1">
                {activeLightboxItem.title}
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                {activeLightboxItem.caption}
              </p>
            </div>
          </div>

        </div>
      )}

    </section>
  );
};
