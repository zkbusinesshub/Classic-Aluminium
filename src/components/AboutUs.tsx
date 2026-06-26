/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Shield, Sparkles, Clock, Compass, Users, Award, Zap, CheckCircle2 } from 'lucide-react';

export default function AboutUs() {
  const whyChooseUsStats = [
    { value: '10+', label: 'Years Experience', icon: Award, desc: 'Established mastery in metal and glass engineering.' },
    { value: '500+', label: 'Projects Completed', icon: Shield, desc: 'Flawless residential, commercial, and industrial executions.' },
    { value: '100%', label: 'Happy Customers', icon: Users, desc: 'Pristine 5-star local community rating.' },
    { value: '24/7', label: 'Support', icon: Clock, desc: 'Committed after-sales maintenance and adjustments.' }
  ];

  const valuePillars = [
    { title: 'Premium Materials', desc: 'We source only architectural-grade aluminium profiles (Jindal, Hindalco) and certified premium toughened glass (Saint-Gobain, ModiGuard).' },
    { title: 'Affordable Pricing', desc: 'No middlemen. Absolute transparent, line-item quotations with zero hidden fabrication or transport fees.' },
    { title: 'Modern Equipment', desc: 'Our facility uses precision double-mitre saw cutters, heavy-duty copy routers, and high-performance glass handling cranes.' },
    { title: 'On-Time Delivery', desc: 'Engineered project scheduling. We deploy skilled on-site erection teams to hand over projects strictly within specified timelines.' },
    { title: 'Reliable Safety', desc: 'Mohsin Pathan leads safe, heavy-duty scaffolding and harness-fitted window installations for high-rise buildings.' }
  ];

  return (
    <section id="about-us-section" className="py-24 bg-gradient-to-b from-slate-900 to-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* About Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Visual Showcase - Collage/Styled Blocks */}
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl" />
            
            {/* Main Image Layer */}
            <div className="relative z-10 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800"
                alt="Fabrication Workshop Work"
                className="w-full h-[450px] object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              {/* Overlay Label Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-slate-900/95 border border-slate-700/80 p-6 rounded-2xl backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-white text-lg">
                    CP
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg">Classic Aluminium</h4>
                    <p className="text-sm text-yellow-400 font-mono">Hyderabad\'s Premier Fabricator</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text/Narrative Block */}
          <div className="space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 font-mono text-xs uppercase font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                Who We Are
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Crafting Luxury Aluminium & Glass Masterpieces
              </h2>
            </div>

            <p className="text-slate-300 leading-relaxed text-base">
              Founded and owned by <strong className="text-white font-semibold">Sajid Pathan</strong>, 
              <strong className="text-blue-400 font-semibold"> Classic Aluminium Fabrication Work</strong> has established itself as Hyderabad\'s premier destination for custom aluminium, UPVC, and glass systems.
            </p>

            <p className="text-slate-300 leading-relaxed text-base">
              With a state-of-the-art manufacturing workshop, our dedicated on-site team is co-led by the owner\'s brother, 
              <strong className="text-white font-semibold"> Mohsin Pathan</strong>, an industry-recognized master of metal joinery, structural glazing layout, and flawless glass fitments. 
            </p>

            {/* Quick Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex gap-3 items-start bg-slate-900/40 border border-slate-800/60 p-4 rounded-xl">
                <CheckCircle2 className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white text-sm">Residential Expertise</h4>
                  <p className="text-xs text-slate-400">Sliding balcony doors, mosquito mesh, cupboards.</p>
                </div>
              </div>
              
              <div className="flex gap-3 items-start bg-slate-900/40 border border-slate-800/60 p-4 rounded-xl">
                <CheckCircle2 className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white text-sm">Commercial Scale</h4>
                  <p className="text-xs text-slate-400">Structural glazing, curtain walls, hospital cabins.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Counters / Stats Section */}
        <div className="mt-28 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {whyChooseUsStats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-slate-900/60 border border-slate-800 hover:border-slate-700/80 p-8 rounded-2xl text-center backdrop-blur-sm shadow-xl transform hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="mx-auto w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                <stat.icon className="w-6 h-6 text-blue-400 group-hover:text-white" />
              </div>
              <h3 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                {stat.value}
              </h3>
              <p className="text-sm font-bold text-yellow-400 mt-2 tracking-wide font-mono uppercase">
                {stat.label}
              </p>
              <p className="text-xs text-slate-400 mt-2 max-w-xs mx-auto">
                {stat.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Why Choose Us Detailed Pillars */}
        <div className="mt-28">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-400/10 border border-yellow-400/20 rounded-full text-yellow-400 font-mono text-xs uppercase font-semibold">
              <Zap className="w-3.5 h-3.5" />
              Our Excellence
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Why Choose Classic Aluminium?
            </h2>
            <p className="text-slate-400 text-sm">
              We approach every joint, seal, and glass panel installation with meticulous attention to detail, backed by durable safety compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {valuePillars.map((pillar, idx) => (
              <div
                key={idx}
                className="bg-slate-900/40 hover:bg-slate-900/70 border border-slate-850 p-8 rounded-2xl relative overflow-hidden transition-all duration-300 group"
              >
                <div className="absolute top-0 left-0 w-1.5 h-full bg-blue-600 group-hover:bg-yellow-400 transition-colors" />
                <h4 className="text-lg font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {pillar.title}
                </h4>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
