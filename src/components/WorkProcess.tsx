/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PROCESS_STEPS } from '../data';
import { Compass, Hammer, Sparkles } from 'lucide-react';

export default function WorkProcess() {
  return (
    <section id="work-process-section" className="py-24 bg-slate-950 text-white relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-400/10 border border-yellow-400/20 rounded-full text-yellow-400 font-mono text-xs uppercase font-semibold">
            <Compass className="w-3.5 h-3.5 animate-spin-slow" />
            Our Blueprint
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            How We Work
          </h2>
          <p className="text-slate-400 text-sm">
            Our systematic, 10-step fabrication and installation process ensures zero measuring errors, absolute budget transparency, and professional structural fits.
          </p>
        </div>

        {/* Process Timeline Block */}
        <div className="relative border-l-2 border-slate-800 ml-4 md:ml-12 space-y-12 max-w-5xl mx-auto">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={idx}
              id={`process-step-${step.step}`}
              className="relative pl-8 md:pl-16 group"
            >
              {/* Circular Step Pin */}
              <div className="absolute -left-[17px] top-0 w-8 h-8 rounded-full bg-slate-900 border-2 border-slate-700 flex items-center justify-center font-mono text-xs font-bold text-yellow-400 group-hover:border-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow">
                {step.step}
              </div>

              {/* Step Card body */}
              <div className="bg-slate-900/40 border border-slate-850 hover:border-slate-800 p-6 md:p-8 rounded-2xl backdrop-blur-sm transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                    {step.title}
                  </h3>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500 font-bold">
                    Phase {Math.floor(idx / 3) + 1}
                  </span>
                </div>
                <p className="text-xs md:text-sm text-slate-400 leading-relaxed max-w-3xl">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
