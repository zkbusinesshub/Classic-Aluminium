/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { PROJECTS } from '../data';
import { Project } from '../types';
import { Calendar, MapPin, ChevronRight, CheckCircle, Sparkles } from 'lucide-react';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeImageIdx, setActiveImageIdx] = useState<Record<string, number>>({});

  const categories = [
    'All',
    'Residential',
    'Commercial',
    'Office',
    'Hospital',
    'Showroom'
  ];

  const filteredProjects = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeCategory);

  const toggleNextImage = (projId: string, maxImages: number) => {
    setActiveImageIdx(prev => {
      const current = prev[projId] || 0;
      return {
        ...prev,
        [projId]: (current + 1) % maxImages
      };
    });
  };

  return (
    <section id="projects-section" className="py-24 bg-gradient-to-b from-slate-950 to-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 font-mono text-xs uppercase font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Proven Masterpieces
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Our Completed Projects
          </h2>
          <p className="text-slate-400 text-sm">
            Explore our real-world installations. From premium villas in Jubilee Hills to expansive corporate workspaces in Hitech City, we deliver perfection.
          </p>
        </div>

        {/* Categories filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`project-cat-${cat}`}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 scale-102'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Cards Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => {
            const currentImgIdx = activeImageIdx[project.id] || 0;
            const imagesCount = project.images.length;
            const currentImage = project.images[currentImgIdx];

            return (
              <div
                key={project.id}
                id={`project-card-${project.id}`}
                className="bg-slate-900/60 border border-slate-850 rounded-3xl overflow-hidden backdrop-blur-md shadow-xl flex flex-col sm:flex-row h-full hover:border-slate-700 transition-all duration-300 group"
              >
                {/* Left: Project Image Slider area */}
                <div className="relative w-full sm:w-1/2 h-64 sm:h-auto min-h-[250px] bg-slate-950 overflow-hidden flex-shrink-0">
                  <img
                    src={currentImage}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Overlay background grad */}
                  <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-slate-950/70 via-transparent to-transparent" />

                  {/* Multi Image Indicator Overlay */}
                  {imagesCount > 1 && (
                    <button
                      id={`project-slide-next-${project.id}`}
                      onClick={() => toggleNextImage(project.id, imagesCount)}
                      className="absolute bottom-4 right-4 bg-slate-900/80 border border-slate-700 hover:bg-slate-800 text-white p-2 rounded-xl text-xs font-mono font-bold flex items-center gap-1 backdrop-blur-sm shadow"
                    >
                      <span>Next Image</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}

                  <span className="absolute top-4 left-4 bg-blue-600 border border-blue-500 text-white text-[10px] font-mono font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow">
                    {project.category}
                  </span>
                </div>

                {/* Right: Project text specifications */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-yellow-400">
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-xs font-bold uppercase tracking-wider font-mono">Completed Erection</span>
                    </div>
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech specs / Location and date */}
                  <div className="border-t border-slate-800/80 pt-4 space-y-2">
                    <div className="flex items-center gap-2 text-slate-300 text-xs">
                      <MapPin className="w-3.5 h-3.5 text-blue-500" />
                      <strong className="font-semibold">{project.location}</strong>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400 text-xs">
                      <Calendar className="w-3.5 h-3.5 text-slate-500" />
                      <span>Completed: {new Date(project.completionDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
