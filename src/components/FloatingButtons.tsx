/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone, MessageCircle } from 'lucide-react';

export default function FloatingButtons() {
  return (
    <div
      id="sticky-floating-triggers"
      className="fixed bottom-6 right-6 z-45 flex flex-col gap-3.5"
    >
      {/* WhatsApp Sticky Trigger */}
      <a
        id="floating-whatsapp-trigger"
        href="https://wa.me/918639936090?text=Hello%20Classic%20Aluminium%2C%20I%20am%20interested%20in%20a%20free%20quotation."
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center w-14 h-14 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-2xl hover:shadow-emerald-500/30 transform hover:-translate-y-1 transition-all duration-300 group relative"
        title="WhatsApp Sajid Pathan"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="absolute right-16 bg-slate-900/90 border border-slate-800 text-white font-mono text-[10px] font-bold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow backdrop-blur-sm pointer-events-none">
          WhatsApp Sajid Pathan
        </span>
      </a>

      {/* Call Sticky Trigger */}
      <a
        id="floating-call-trigger"
        href="tel:+918639936090"
        className="flex items-center justify-center w-14 h-14 bg-blue-600 hover:bg-blue-500 text-white rounded-full shadow-2xl hover:shadow-blue-500/30 transform hover:-translate-y-1 transition-all duration-300 group relative"
        title="Call Sajid Pathan"
      >
        <Phone className="w-5 h-5 fill-current" />
        <span className="absolute right-16 bg-slate-900/90 border border-slate-800 text-white font-mono text-[10px] font-bold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow backdrop-blur-sm pointer-events-none">
          Call Sajid Pathan
        </span>
      </a>
    </div>
  );
}
