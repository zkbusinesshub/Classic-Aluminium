/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone, MapPin, Clock, Hammer, Mail } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="website-footer" className="bg-slate-950 text-slate-400 border-t border-slate-900 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-12">
        
        {/* Col 1: Branding and Brief info */}
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-blue-700 flex items-center justify-center border border-blue-500/30 text-white shadow-md">
              <Hammer className="w-5 h-5" />
            </div>
            <span className="font-extrabold text-white text-lg tracking-tight">Classic Aluminium</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-sm">
            Hyderabad\'s leading heavy-duty custom metal fabrication company specializing in Jindal aluminium sliding windows, acoustical toughened glass partitions, modular kitchens, and ACP facades.
          </p>
        </div>

        {/* Col 2: Useful Links */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-white font-bold text-sm uppercase tracking-wider font-mono">Useful Navigation</h4>
          <ul className="space-y-2 text-xs sm:text-sm">
            {[
              { id: 'hero', label: 'Home Page' },
              { id: 'services', label: 'Bespoke Services' },
              { id: 'projects', label: 'Completed Projects' },
              { id: 'gallery', label: 'Design Gallery' },
              { id: 'ai-studio', label: 'AI Design Studio' },
              { id: 'contact', label: 'Schedule Estimate' }
            ].map((link) => (
              <li key={link.id}>
                <button
                  id={`footer-nav-${link.id}`}
                  onClick={() => onNavigate(link.id)}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Contacts Quick recap */}
        <div className="md:col-span-5 space-y-4 text-xs sm:text-sm">
          <h4 className="text-white font-bold text-sm uppercase tracking-wider font-mono">Headquarters & Contacts</h4>
          <div className="space-y-3.5">
            <div className="flex gap-3 items-start">
              <MapPin className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
              <span>
                H.No. 9-140, Boduppal Main Road, Near Peerzadiguda Kaman, Medchal Malkajgiri, Telangana – 500039
              </span>
            </div>
            <div className="flex gap-3 items-start">
              <Phone className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
              <div>
                <a href="tel:+918639936090" className="hover:text-white block">Sajid Pathan: <strong>+91 8639936090</strong></a>
                <a href="tel:+919398472945" className="hover:text-white block mt-0.5">Mohsin Pathan: <strong>+91 93984 72945</strong></a>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <Clock className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
              <span>Monday – Saturday: 9:00 AM – 8:30 PM (Sunday Closed)</span>
            </div>
          </div>
        </div>

      </div>

      {/* Copy footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-900 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-600 font-mono">
        <span>© {currentYear} Classic Aluminium Fabrication Work. All Rights Reserved.</span>
        <span>Designed & Developed with Workspace AI Connectivity</span>
      </div>
    </footer>
  );
}
