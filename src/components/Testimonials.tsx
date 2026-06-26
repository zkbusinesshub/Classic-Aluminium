/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { db } from '../firebase';
import { collection, addDoc, query, where, getDocs } from 'firebase/firestore';
import { TESTIMONIALS } from '../data';
import { Testimonial } from '../types';
import { Star, MessageSquare, Quote, PenTool, Sparkles } from 'lucide-react';

export default function Testimonials() {
  const [reviews, setReviews] = useState<Testimonial[]>(TESTIMONIALS);
  const [showReviewForm, setShowReviewForm] = useState(false);
  
  // Submit new review state
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    const fetchApprovedReviews = async () => {
      try {
        const q = query(collection(db, 'testimonials'), where('approved', '==', true));
        const querySnap = await getDocs(q);
        const fbReviews: Testimonial[] = [];
        querySnap.forEach(doc => {
          fbReviews.push({ id: doc.id, ...doc.data() } as Testimonial);
        });

        if (fbReviews.length > 0) {
          // Merge static and firestore reviews, deduplicating
          const merged = [...fbReviews, ...TESTIMONIALS].filter(
            (item, index, self) => self.findIndex(t => t.id === item.id || t.author === item.author) === index
          );
          setReviews(merged);
        }
      } catch (err) {
        console.warn('Testimonial retrieval error, fallback to static:', err);
      }
    };
    fetchApprovedReviews();
  }, [submitSuccess]);

  const handleSubmitReview = async (e: FormEvent) => {
    e.preventDefault();
    if (!name || !text) return;

    setSubmitting(true);
    try {
      await addDoc(collection(db, 'testimonials'), {
        author: name,
        role: role || 'Local Customer',
        text: text,
        rating: rating,
        image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150', // Default Avatar
        date: new Date().toISOString().split('T')[0],
        approved: false // Admin must approve it!
      });

      setSubmitSuccess(true);
      setName('');
      setRole('');
      setRating(5);
      setText('');
      setTimeout(() => {
        setSubmitSuccess(false);
        setShowReviewForm(false);
      }, 4000);
    } catch (err) {
      console.error('Error adding review:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="testimonials-section" className="py-24 bg-slate-950 text-white relative">
      <div className="absolute inset-0 bg-radial-gradient from-blue-950/20 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-400/10 border border-yellow-400/20 rounded-full text-yellow-400 font-mono text-xs uppercase font-semibold">
            <Quote className="w-3.5 h-3.5" />
            Client Voice
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            What Our Clients Say
          </h2>
          <p className="text-slate-400 text-sm">
            Read certified Google-style review ratings from corporate managers, architects, villa owners, and medical officers across Telangana.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((testimonial) => (
            <div
              key={testimonial.id}
              id={`review-card-${testimonial.id}`}
              className="bg-slate-900/60 border border-slate-850 hover:border-slate-800 p-8 rounded-3xl relative overflow-hidden backdrop-blur-md flex flex-col justify-between shadow-lg"
            >
              <div className="space-y-4">
                {/* Gold Stars */}
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className={`w-4 h-4 ${
                        starIdx < testimonial.rating ? 'fill-yellow-400 text-yellow-400' : 'text-slate-600'
                      }`}
                    />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-slate-300 italic leading-relaxed">
                  "{testimonial.text}"
                </p>
              </div>

              {/* Author Details Block */}
              <div className="flex items-center gap-4 border-t border-slate-850/80 pt-6 mt-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.author}
                  className="w-12 h-12 rounded-full border-2 border-blue-500 object-cover shadow"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-white text-sm">{testimonial.author}</h4>
                  <p className="text-[10px] sm:text-xs text-slate-400 tracking-wide font-mono">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trigger Review Writing Form Button */}
        <div className="text-center mt-12">
          {!showReviewForm ? (
            <button
              id="write-review-btn"
              onClick={() => setShowReviewForm(true)}
              className="px-6 py-3.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-white font-bold rounded-xl text-sm transition-all shadow-md flex items-center gap-2 mx-auto"
            >
              <PenTool className="w-4 h-4 text-blue-400" />
              Write a Review
            </button>
          ) : (
            <div
              id="write-review-form-container"
              className="max-w-xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 text-left mt-8 shadow-2xl animate-fade-in"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white">Share Your Experience</h3>
                <button
                  id="close-review-form"
                  onClick={() => setShowReviewForm(false)}
                  className="text-slate-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              {submitSuccess ? (
                <div className="p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-center text-emerald-400 font-semibold text-sm">
                  ✓ Review submitted! Thank you. Your feedback will appear publicly on our website as soon as the administrator approves it.
                </div>
              ) : (
                <form onSubmit={handleSubmitReview} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="e.g., Sajid Pathan"
                      className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Your Role / Company</label>
                    <input
                      type="text"
                      value={role}
                      onChange={e => setRole(e.target.value)}
                      placeholder="e.g., Architect, Gachibowli"
                      className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((starVal) => (
                        <button
                          key={starVal}
                          type="button"
                          onClick={() => setRating(starVal)}
                          className="p-1 hover:scale-110 transition-transform"
                        >
                          <Star
                            className={`w-6 h-6 ${
                              starVal <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-slate-600'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Your Message *</label>
                    <textarea
                      required
                      rows={4}
                      value={text}
                      onChange={e => setText(e.target.value)}
                      placeholder="Share details of your modular kitchen, window design or office cabins..."
                      className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-850 text-white font-bold rounded-xl text-sm transition-all shadow-md disabled:opacity-50"
                  >
                    {submitting ? 'Submitting review...' : 'Submit Review'}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
