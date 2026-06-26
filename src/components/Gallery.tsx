/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';
import { Sparkles, Maximize2, X, Info } from 'lucide-react';

export default function Gallery() {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filters = [
    'All',
    'Sliding Windows & Doors',
    'Office & Cabins',
    'Hospital Cabins',
    'Kitchens & Wardrobes',
    'Glass Railings',
    'ACP & Glazing',
    'Showroom Fronts',
    'Fabrication Team'
  ];

  const filteredItems = selectedFilter === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === selectedFilter);

  return (
    <section id="gallery-section" className="py-24 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 font-mono text-xs uppercase font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Visual Showcase
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Our Image Gallery
          </h2>
          <p className="text-slate-400 text-sm">
            High-definition visual logs of our workshop operations, material selections, on-site assemblies, and completed designs.
          </p>
        </div>

        {/* Gallery filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-5xl mx-auto">
          {filters.map((filter) => (
            <button
              key={filter}
              id={`gallery-filter-${filter.replace(/\s+/g, '-').toLowerCase()}`}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-350 ${
                selectedFilter === filter
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 scale-102 font-bold'
                  : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Masonry-style Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              id={`gallery-item-${item.id}`}
              onClick={() => setLightboxItem(item)}
              className="break-inside-avoid relative overflow-hidden rounded-2xl bg-slate-950 border border-slate-850 hover:border-blue-500/50 group cursor-pointer transition-all duration-500 hover:shadow-2xl shadow-lg"
            >
              {/* Image with fallback */}
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-auto object-cover group-hover:scale-104 transition-all duration-700 filter brightness-95"
                referrerPolicy="no-referrer"
              />

              {/* Hover Caption Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-yellow-400 font-mono text-[10px] font-bold uppercase tracking-widest mb-1.5 block">
                  {item.category}
                </span>
                <h3 className="text-lg font-bold text-white mb-1 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-300 line-clamp-2">
                  {item.description}
                </p>
                <div className="absolute top-4 right-4 p-2 bg-slate-900/90 border border-slate-700 rounded-lg text-white">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal Overlay */}
        {lightboxItem && (
          <div
            id="gallery-lightbox"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-md animate-fade-in"
            onClick={() => setLightboxItem(null)}
          >
            {/* Lightbox Content Container */}
            <div
              id="lightbox-content-card"
              className="relative max-w-4xl w-full bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                id="lightbox-close-btn"
                onClick={() => setLightboxItem(null)}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-slate-950/75 hover:bg-slate-950/90 text-white border border-slate-800 transition-colors"
                title="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>

              {/* High-res Image rendering */}
              <div className="relative max-h-[70vh] bg-slate-950 overflow-hidden flex items-center justify-center">
                <img
                  src={lightboxItem.imageUrl}
                  alt={lightboxItem.title}
                  className="max-h-[70vh] w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Text Description Tray */}
              <div className="p-6 bg-slate-950 border-t border-slate-850 flex items-start gap-4">
                <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20 text-blue-400">
                  <Info className="w-5 h-5" />
                </div>
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="text-xl font-bold text-white">{lightboxItem.title}</h3>
                    <span className="text-yellow-400 font-mono text-[10px] font-bold uppercase tracking-widest bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-full">
                      {lightboxItem.category}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {lightboxItem.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
