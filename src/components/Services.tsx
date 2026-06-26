/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { SERVICES } from '../data';
import { ServiceItem } from '../types';
import { Sparkles, Check, ChevronRight, HelpCircle, ArrowRight } from 'lucide-react';

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'windows-doors', label: 'Windows & Doors' },
    { id: 'partitions-cabins', label: 'Partitions & Cabins' },
    { id: 'glazing-cladding', label: 'Glazing & Cladding' },
    { id: 'kitchens-wardrobes', label: 'Kitchen & Wardrobes' },
    { id: 'other', label: 'Other Work' }
  ];

  const filteredServices = activeCategory === 'all'
    ? SERVICES
    : SERVICES.filter(s => s.category === activeCategory);

  return (
    <section id="services-section" className="py-24 bg-slate-950 text-white relative">
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-950/10 via-transparent to-yellow-950/5 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 font-mono text-xs uppercase font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Our Portfolio of Skills
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Premium Fabrication Services
          </h2>
          <p className="text-slate-400 text-sm">
            We deliver state-of-the-art residential and commercial metal structures using the highest-quality alloys and toughened glass. Find the perfect fit for your project.
          </p>
        </div>

        {/* Category Filters Tab Header */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`service-cat-tab-${cat.id}`}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 scale-102'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Cards Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, idx) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className="bg-slate-900/60 border border-slate-850 rounded-2xl overflow-hidden backdrop-blur-md hover:border-blue-500/50 transition-all duration-500 flex flex-col justify-between group h-full shadow-lg"
            >
              {/* Card Image Cover */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 filter brightness-95"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
                <span className="absolute top-4 left-4 bg-slate-950/80 border border-slate-700/50 text-yellow-400 font-mono text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-sm">
                  {categories.find(c => c.id === service.category)?.label || 'Work'}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-3">
                    {service.description}
                  </p>
                </div>

                {/* Micro Features bullet items */}
                <ul className="space-y-2 border-t border-slate-800 pt-4">
                  {service.features.slice(0, 2).map((feat, fidx) => (
                    <li key={fidx} className="flex items-center gap-2 text-xs text-slate-300">
                      <Check className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                      <span className="truncate">{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-2">
                  <button
                    id={`service-view-details-${service.id}`}
                    onClick={() => setSelectedService(service)}
                    className="flex-1 py-3 text-xs font-bold uppercase tracking-wider bg-slate-800 hover:bg-slate-750 text-white rounded-xl transition-all border border-slate-700 hover:border-slate-650"
                  >
                    View Details
                  </button>
                  <button
                    id={`service-quote-btn-${service.id}`}
                    onClick={() => onSelectService(service.title)}
                    className="flex-1 py-3 text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-850 text-white rounded-xl transition-all shadow-md shadow-blue-500/10"
                  >
                    Get Quote
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Service Dialog Lightbox Modal Overlay */}
        {selectedService && (
          <div
            id="service-modal-overlay"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in"
          >
            <div
              id="service-modal-card"
              className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] md:max-h-[80vh] overflow-y-auto"
            >
              {/* Modal left side Image */}
              <div className="relative w-full md:w-1/2 h-48 md:h-auto min-h-[250px] bg-slate-950">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-slate-900 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-mono font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow">
                  {categories.find(c => c.id === selectedService.category)?.label}
                </span>
              </div>

              {/* Modal right side content details */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="text-2xl font-extrabold text-white">
                      {selectedService.title}
                    </h3>
                    <button
                      id="service-modal-close"
                      onClick={() => setSelectedService(null)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
                      title="Close"
                    >
                      ✕
                    </button>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {selectedService.description}
                  </p>

                  {/* Features & Benefits details lists */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div>
                      <h4 className="font-bold text-blue-400 text-xs uppercase tracking-wider mb-2 font-mono">
                        Key Features
                      </h4>
                      <ul className="space-y-1.5">
                        {selectedService.features.map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-1.5 text-xs text-slate-300">
                            <span className="text-blue-500 font-bold flex-shrink-0">•</span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-yellow-400 text-xs uppercase tracking-wider mb-2 font-mono">
                        Long-Term Benefits
                      </h4>
                      <ul className="space-y-1.5">
                        {selectedService.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-start gap-1.5 text-xs text-slate-300">
                            <span className="text-yellow-500 font-bold flex-shrink-0">✓</span>
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Modal footer Actions */}
                <div className="flex gap-3 border-t border-slate-800 pt-4">
                  <button
                    id="service-modal-back"
                    onClick={() => setSelectedService(null)}
                    className="px-4 py-3 bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white font-semibold rounded-xl text-sm transition-all"
                  >
                    Go Back
                  </button>
                  <button
                    id="service-modal-quote-btn"
                    onClick={() => {
                      onSelectService(selectedService.title);
                      setSelectedService(null);
                    }}
                    className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold rounded-xl text-sm transition-all shadow-md flex items-center justify-center gap-1"
                  >
                    Request Estimate
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
