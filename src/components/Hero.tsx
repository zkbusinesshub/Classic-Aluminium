/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Phone, CheckCircle, ArrowRight, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroProps {
  onNavigate: (tab: string) => void;
}

const SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1920',
    title: 'Premium Aluminium & Glass Fabrication Solutions',
    subtitle: 'High-end engineering for luxury villas, apartments, office complexes, and retail stores in Hyderabad.',
    badge: 'Classic Craftsmanship'
  },
  {
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1920',
    title: 'Corporate Office Cabins & Glass Partitions',
    subtitle: 'Maximize workspace daylight and privacy with custom 12mm toughened glass layouts and slim-profile frames.',
    badge: 'Acoustic Workspace'
  },
  {
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1920',
    title: 'Waterproof Aluminium Modular Kitchens',
    subtitle: 'Say goodbye to termites, dampness, and warping. Experience modern hygienic composite storage.',
    badge: 'Termite & Water Proof'
  },
  {
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1920',
    title: 'Heavy Structural Glazing & ACP Exterior Cladding',
    subtitle: 'Modernize commercial facades with PVDF-coated aluminium panels and high-strength wind-resistant systems.',
    badge: 'Commercial Facades'
  }
];

export default function Hero({ onNavigate }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <div
      id="hero-section"
      className="relative w-full h-[85vh] sm:h-[90vh] overflow-hidden bg-slate-950 text-white mt-20"
    >
      {/* Slider Carousel Background */}
      {SLIDES.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out transform ${
            idx === currentSlide ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0 pointer-events-none'
          }`}
        >
          {/* Cover image */}
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center filter brightness-[0.45]"
            referrerPolicy="no-referrer"
          />
          
          {/* Golden/Blue Abstract Backdrop Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-900/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-transparent to-transparent" />
        </div>
      ))}

      {/* Main Content Layout Container */}
      <div className="relative max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center z-20">
        <div className="max-w-3xl space-y-6">
          {/* Animated Badge */}
          <div className="inline-flex items-center gap-2 bg-blue-600/30 border border-blue-500/50 px-4 py-1.5 rounded-full backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-yellow-400 animate-ping" />
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400 font-mono">
              {SLIDES[currentSlide].badge}
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white drop-shadow-md">
            {SLIDES[currentSlide].title}
          </h1>

          {/* Subtext Description */}
          <p className="text-base sm:text-lg text-slate-300 drop-shadow max-w-2xl leading-relaxed">
            {SLIDES[currentSlide].subtitle}
          </p>

          {/* Key Quick USPs */}
          <div className="hidden sm:flex items-center gap-6 text-sm text-slate-200 py-2">
            <span className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-yellow-400" />
              10+ Years Experience
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-yellow-400" />
              Free Site Visits
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-yellow-400" />
              100% Satisfaction Guaranteed
            </span>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
            <button
              id="hero-quote-btn"
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transform hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 group text-base"
            >
              Get Free Quote
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              id="hero-projects-btn"
              onClick={() => onNavigate('projects')}
              className="px-8 py-4 bg-slate-900/80 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 text-white font-bold rounded-xl shadow backdrop-blur-md transform hover:-translate-y-0.5 transition-all text-center text-base"
            >
              View Projects
            </button>
            
            {/* Direct Instant Contact Call/WhatsApp Shortcuts */}
            <div className="flex items-center gap-3 sm:pl-4 justify-center sm:justify-start">
              <a
                id="hero-whatsapp-btn"
                href="https://wa.me/918639936090?text=Hello%20Classic%20Aluminium%2C%20I%20am%20interested%20in%20a%20free%20quotation."
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-md transition-all transform hover:scale-105"
                title="WhatsApp Sajid Pathan"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
              </a>
              <a
                id="hero-call-btn"
                href="tel:+918639936090"
                className="p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md transition-all transform hover:scale-105"
                title="Call Sajid Pathan"
              >
                <Phone className="w-5 h-5 fill-current" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Manual Slider Navigation Arrows */}
      <button
        id="hero-prev-btn"
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-slate-950/40 hover:bg-slate-950/80 border border-slate-800 text-white backdrop-blur-sm transition-all"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        id="hero-next-btn"
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-slate-950/40 hover:bg-slate-950/80 border border-slate-800 text-white backdrop-blur-sm transition-all"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex space-x-2">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            id={`hero-slide-dot-${idx}`}
            onClick={() => setCurrentSlide(idx)}
            className={`w-3.5 h-1.5 rounded-full transition-all duration-300 ${
              idx === currentSlide ? 'bg-yellow-400 w-8' : 'bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
