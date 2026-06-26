/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import { 
  Phone, 
  MapPin, 
  Clock, 
  MessageSquare, 
  Sparkles, 
  CheckCircle, 
  MessageCircle,
  Calendar,
  AlertCircle
} from 'lucide-react';

interface ContactProps {
  initialService?: string;
}

export default function Contact({ initialService = '' }: ContactProps) {
  // Form fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(initialService || 'Aluminium Sliding Windows');
  const [address, setAddress] = useState('');
  const [budget, setBudget] = useState('₹50,000 - ₹1,00,000');
  const [message, setMessage] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');

  // Statuses
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const projectTypesList = [
    'Aluminium Sliding Windows',
    'Aluminium Sliding Doors',
    'Casement Windows',
    'Office Partitions',
    'Glass Partitions',
    'Toughened Glass Work',
    '12mm Glass Installation',
    'Patch Fittings',
    'ACP Cladding Facades',
    'Structural Glazing',
    'Curtain Walls',
    'UPVC Windows',
    'Aluminium Profile Work',
    'Kitchen Cabinets',
    'Modular Kitchen Fabrication',
    'Aluminium Wardrobes',
    'Glass Cupboards',
    'Hospital Glass Cabins',
    'Office Cabins',
    'Balcony Glass Railings',
    'Commercial Shop Front Glass',
    'Mosquito Mesh Work',
    'Custom Metal Fabrication'
  ];

  const budgetTiers = [
    'Under ₹25,000',
    '₹25,000 - ₹50,000',
    '₹50,000 - ₹1,00,000',
    '₹1,00,000 - ₹3,00,000',
    '₹3,00,000 - ₹10,00,000',
    'Above ₹10,00,000'
  ];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !address) {
      setErrorMsg('Please fill in Name, Phone, and Site Address.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');
    try {
      await addDoc(collection(db, 'inquiries'), {
        name,
        phone,
        email: email || 'N/A',
        projectType,
        address,
        budget,
        message: message || 'N/A',
        preferredDate: preferredDate || 'N/A',
        preferredTime: preferredTime || 'N/A',
        timestamp: new Date().toISOString(),
        status: 'new', // new, contacted, site-visit-scheduled, completed, archived
        sheetSynced: false
      });

      setSubmitSuccess(true);
      setName('');
      setPhone('');
      setEmail('');
      setAddress('');
      setMessage('');
      setPreferredDate('');
      setPreferredTime('');
    } catch (err: any) {
      console.error('Error logging lead to Firestore:', err);
      setErrorMsg('Failed to submit quote request. Please try again or WhatsApp us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact-section" className="py-24 bg-slate-900 text-white relative">
      <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/40 via-transparent to-blue-950/20 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 font-mono text-xs uppercase font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-blue-500 animate-pulse" />
            Get In Touch
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Schedule a Free Estimate
          </h2>
          <p className="text-slate-400 text-sm">
            Ready to remodel your space? Send a quote request or schedule a site visit below. Our team typically responds within 2 hours.
          </p>
        </div>

        {/* Contact Grid Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Panel: Details and Location Maps */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-slate-950/60 border border-slate-850 p-8 rounded-3xl backdrop-blur-md shadow-lg space-y-6">
              <h3 className="text-xl font-bold text-white border-b border-slate-800 pb-3">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-blue-600/10 rounded-xl border border-blue-500/25 text-blue-400 mt-1">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">Our Workshop Address</h4>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mt-1">
                      H.No. 9-140, Boduppal Main Road,<br />
                      Near Peerzadiguda Kaman,<br />
                      Medchal Malkajgiri, Telangana – 500039
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-blue-600/10 rounded-xl border border-blue-500/25 text-blue-400 mt-1">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold text-white text-sm">Call/WhatsApp Contacts</h4>
                    <div className="flex flex-wrap gap-x-4 gap-y-1">
                      <a href="tel:+918639936090" className="text-xs sm:text-sm text-slate-300 hover:text-blue-400 transition-colors">
                        Sajid Pathan: <strong>+91 8639936090</strong> (Owner)
                      </a>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1">
                      <a href="tel:+919398472945" className="text-xs sm:text-sm text-slate-300 hover:text-blue-400 transition-colors">
                        Mohsin Pathan: <strong>+91 93984 72945</strong> (Fabrications)
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-blue-600/10 rounded-xl border border-blue-500/25 text-blue-400 mt-1">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">Business Hours</h4>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                      Monday – Saturday: 9:00 AM – 8:30 PM<br />
                      Sunday: Closed (Emergencies available)
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct Quick Chat Links */}
              <div className="flex gap-4 pt-4 border-t border-slate-800">
                <a
                  id="contact-whatsapp-chat"
                  href="https://wa.me/918639936090"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  WhatsApp Us
                </a>
                <a
                  id="contact-call-now"
                  href="tel:+918639936090"
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md"
                >
                  <Phone className="w-4 h-4 fill-current" />
                  Call Sajid
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="overflow-hidden rounded-3xl border border-slate-800 shadow-xl h-[280px] bg-slate-950 relative">
              <iframe
                title="Classic Aluminium Workshop Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.1352467364124!2d78.58359411532884!3d17.4053744062085!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9ec0bfdf7cb9%3A0xe7f9b08f57f6b970!2sBoduppal%20Main%20Road%2C%20Hyderabad%2C%20Telangana%20500039!5e0!3m2!1sen!2sin!4v1687714900000!5m2!1sen!2sin"
                className="w-full h-full border-0 filter invert-[90%] hue-rotate-[180deg] brightness-95 grayscale-[20%]"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Panel: CRM lead generation Form */}
          <div className="lg:col-span-7">
            <div className="bg-slate-950/60 border border-slate-850 p-6 sm:p-8 rounded-3xl backdrop-blur-md shadow-xl">
              
              {submitSuccess ? (
                <div className="py-12 px-6 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/35 text-emerald-400 flex items-center justify-center mx-auto shadow-inner">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-white">Quotation Request Logged!</h3>
                  <p className="text-slate-300 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{name}</strong>! Your inquiry for <strong>{projectType}</strong> has been secured in our system. Sajid Pathan or Mohsin Pathan will call you shortly on <strong>{phone}</strong> to confirm your site visit.
                  </p>
                  <button
                    id="submit-another-inquiry"
                    onClick={() => setSubmitSuccess(false)}
                    className="mt-6 px-6 py-3 bg-slate-800 hover:bg-slate-750 border border-slate-700 hover:border-slate-650 rounded-xl text-xs font-bold uppercase tracking-wider text-white transition-all"
                  >
                    Submit Another Query
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="Sajid Pathan"
                        className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Mobile Number *</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        placeholder="+91 8639936090"
                        className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Email Address</label>
                      <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="sajid@example.com"
                        className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Project Category *</label>
                      <select
                        value={projectType}
                        onChange={e => setProjectType(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors appearance-none"
                      >
                        {projectTypesList.map((type, idx) => (
                          <option key={idx} value={type} className="bg-slate-900">{type}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Estimated Budget</label>
                      <select
                        value={budget}
                        onChange={e => setBudget(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors appearance-none"
                      >
                        {budgetTiers.map((tier, idx) => (
                          <option key={idx} value={tier} className="bg-slate-900">{tier}</option>
                        ))}
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Preferred Visit</label>
                        <input
                          type="date"
                          value={preferredDate}
                          onChange={e => setPreferredDate(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3 py-3 text-white text-xs outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Preferred Time</label>
                        <input
                          type="time"
                          value={preferredTime}
                          onChange={e => setPreferredTime(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3 py-3 text-white text-xs outline-none transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Site Installation Address *</label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={e => setAddress(e.target.value)}
                      placeholder="H.No. 9-140, Boduppal Main Road, Hyderabad - 500039"
                      className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Detailed Project Requirements / Message</label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={e => setMessage(e.target.value)}
                      placeholder="e.g. Need sliding double-panel casement balcony windows with high grade locks and mosquito mesh fitment..."
                      className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors"
                    />
                  </div>

                  {errorMsg && (
                    <div className="flex gap-2 items-center p-4 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl text-sm">
                      <AlertCircle className="w-5 h-5 flex-shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold rounded-xl text-sm shadow-lg shadow-blue-500/15 hover:shadow-blue-500/25 transform hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {submitting ? 'Registering Lead...' : 'Submit Quote Request'}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
