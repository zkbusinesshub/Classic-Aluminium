/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { FAQS } from '../data';
import { FAQItem } from '../types';
import { HelpCircle, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';

export default function FAQ() {
  const [openFaq, setOpenFaq] = useState<string | null>('faq-1');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All FAQs' },
    { id: 'pricing', label: 'Pricing & Cost' },
    { id: 'process', label: 'Our Work Process' },
    { id: 'technical', label: 'Technical & Safety' },
    { id: 'general', label: 'General Info' }
  ];

  const toggleFaq = (id: string) => {
    setOpenFaq(prev => (prev === id ? null : id));
  };

  const filteredFaqs = selectedCategory === 'all'
    ? FAQS
    : FAQS.filter(f => f.category === selectedCategory);

  return (
    <section id="faq-section" className="py-24 bg-gradient-to-b from-slate-900 to-slate-950 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 font-mono text-xs uppercase font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Clear Answers
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-400 text-sm max-w-2xl mx-auto">
            Got questions about project scheduling, toughened safety glass, or our structural warranty terms? We have direct answers.
          </p>
        </div>

        {/* Categories filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`faq-cat-btn-${cat.id}`}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* FAQs list accordion items */}
        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div
                key={faq.id}
                id={`faq-item-container-${faq.id}`}
                className="bg-slate-900/40 border border-slate-850 hover:border-slate-800 rounded-2xl overflow-hidden backdrop-blur-sm transition-all duration-300"
              >
                {/* Header question button */}
                <button
                  id={`faq-trigger-${faq.id}`}
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left p-6 sm:p-8 flex justify-between items-center gap-4 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <HelpCircle className="w-5 h-5 text-blue-400 flex-shrink-0" />
                    <span className="font-bold text-sm sm:text-base text-white">{faq.question}</span>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  )}
                </button>

                {/* Body answer */}
                <div
                  id={`faq-answer-${faq.id}`}
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-[500px] border-t border-slate-850 p-6 sm:p-8' : 'max-h-0 pointer-events-none'
                  } overflow-hidden`}
                >
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
