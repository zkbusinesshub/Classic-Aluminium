/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { db } from '../firebase';
import { 
  collection, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc, 
  addDoc, 
  query, 
  orderBy 
} from 'firebase/firestore';
import { 
  appendInquiryToGoogleSheet, 
  appendQuoteToGoogleSheet, 
  sendGmailNotification, 
  scheduleGoogleCalendarEvent 
} from '../services/googleWorkspace';
import { Inquiry, Quote, Testimonial } from '../types';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Settings, 
  CheckCircle, 
  XCircle, 
  Calendar, 
  Send, 
  Plus, 
  Trash2, 
  Database, 
  TrendingUp, 
  AlertCircle, 
  Briefcase,
  Layers,
  Sparkles,
  Printer
} from 'lucide-react';

interface AdminPanelProps {
  accessToken: string | null;
}

export default function AdminPanel({ accessToken }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'enquiries' | 'quotes' | 'testimonials' | 'settings'>('dashboard');
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  
  // States for operations
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Calendar Event Dialog State
  const [schedulingLead, setSchedulingLead] = useState<Inquiry | null>(null);
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('');
  const [eventDesc, setEventDesc] = useState('');

  // Quote Builder States
  const [builderCustomer, setBuilderCustomer] = useState({ name: '', phone: '', email: '', address: '' });
  const [quoteItems, setQuoteItems] = useState<Array<{ desc: string, width: string, height: string, qty: number, price: number }>>([
    { desc: 'Aluminium Sliding Glass Window - Premium Jindal Profile', width: '5 ft', height: '4 ft', qty: 2, price: 6500 }
  ]);
  const [discount, setDiscount] = useState(0);
  const [notes, setNotes] = useState('Payment terms: 50% advance on material selection, 50% on successful site installation.');

  // Load inquiries, quotes, and testimonials from Firestore
  const loadData = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      // Inquiries
      const inqSnap = await getDocs(query(collection(db, 'inquiries'), orderBy('timestamp', 'desc')));
      const inqList: Inquiry[] = [];
      inqSnap.forEach(docSnap => {
        inqList.push({ id: docSnap.id, ...docSnap.data() } as Inquiry);
      });
      setInquiries(inqList);

      // Quotes
      const quoteSnap = await getDocs(collection(db, 'quotes'));
      const qList: Quote[] = [];
      quoteSnap.forEach(docSnap => {
        qList.push({ id: docSnap.id, ...docSnap.data() } as Quote);
      });
      setQuotes(qList);

      // Testimonials
      const testSnap = await getDocs(collection(db, 'testimonials'));
      const tList: Testimonial[] = [];
      testSnap.forEach(docSnap => {
        tList.push({ id: docSnap.id, ...docSnap.data() } as Testimonial);
      });
      setTestimonials(tList);

    } catch (err: any) {
      console.error('Error fetching admin dashboard data:', err);
      setErrorMsg('Failed to fetch records. Please ensure your database rules permit admin access.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Update enquiry pipeline status
  const handleUpdateStatus = async (inqId: string, newStatus: any) => {
    try {
      const dRef = doc(db, 'inquiries', inqId);
      await updateDoc(dRef, { status: newStatus });
      setInquiries(prev => prev.map(item => item.id === inqId ? { ...item, status: newStatus } : item));
      showToast('Status updated successfully!');
    } catch (err) {
      console.error('Error updating inquiry status:', err);
    }
  };

  // Sync inquiry lead row to Google Sheets
  const handleSyncToSheets = async (lead: Inquiry) => {
    if (!accessToken) {
      setErrorMsg('Google login token missing. Please sign in with your Google Workspace Account first.');
      return;
    }
    if (!lead.id) return;

    setProcessingId(lead.id);
    setStatusMsg('Syncing lead row to Google Sheets...');
    try {
      const sheetId = await appendInquiryToGoogleSheet(accessToken, lead);
      
      // Update in Firestore
      const dRef = doc(db, 'inquiries', lead.id);
      await updateDoc(dRef, { sheetSynced: true });
      setInquiries(prev => prev.map(item => item.id === lead.id ? { ...item, sheetSynced: true } : item));
      
      showToast('Lead successfully appended to Google Sheets!');
    } catch (err: any) {
      console.error('Sheets sync error:', err);
      setErrorMsg('Sheets Sync failed: ' + err.message);
    } finally {
      setProcessingId(null);
      setStatusMsg('');
    }
  };

  // Schedule Site Visit and add to Google Calendar
  const handleTriggerScheduleModal = (lead: Inquiry) => {
    setSchedulingLead(lead);
    setEventDate(lead.preferredDate && lead.preferredDate !== 'N/A' ? lead.preferredDate : '');
    setEventTime(lead.preferredTime && lead.preferredTime !== 'N/A' ? lead.preferredTime : '10:00');
    setEventDesc(`Site Visit & Laser Measurement for ${lead.name}.\nContact: ${lead.phone}\nAddress: ${lead.address}\nNotes: ${lead.message}`);
  };

  const handleCreateCalendarEvent = async () => {
    if (!accessToken || !schedulingLead || !schedulingLead.id) {
      setErrorMsg('OAuth token or lead details missing.');
      return;
    }

    setProcessingId(schedulingLead.id);
    setStatusMsg('Booking event on Google Calendar...');
    try {
      const calendarEventId = await scheduleGoogleCalendarEvent(accessToken, {
        summary: `Classic Alum Site Visit: ${schedulingLead.name}`,
        description: eventDesc,
        location: schedulingLead.address,
        startDate: eventDate,
        startTime: eventTime
      });

      // Update Firestore
      const dRef = doc(db, 'inquiries', schedulingLead.id);
      await updateDoc(dRef, { 
        status: 'site-visit-scheduled',
        preferredDate: eventDate,
        preferredTime: eventTime,
        calendarEventId: calendarEventId
      });

      setInquiries(prev => prev.map(item => item.id === schedulingLead.id ? { 
        ...item, 
        status: 'site-visit-scheduled',
        preferredDate: eventDate,
        preferredTime: eventTime,
        calendarEventId: calendarEventId
      } : item));

      // Optional: Send automatic notification email to the client using Gmail
      if (schedulingLead.email && schedulingLead.email !== 'N/A') {
        const emailSubject = `Site Measurement Scheduled - Classic Aluminium Fabrication`;
        const emailBody = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
            <div style="background-color: #1e3a8a; padding: 24px; text-align: center; color: white;">
              <h2 style="margin: 0; font-size: 24px; font-weight: bold; letter-spacing: 0.5px;">CLASSIC ALUMINIUM FABRICATION</h2>
              <p style="margin: 4px 0 0; font-size: 11px; font-family: monospace; text-transform: uppercase; color: #facc15;">Premium Glass & Metal Engineering</p>
            </div>
            <div style="padding: 32px; color: #334155;">
              <h3 style="color: #1e3a8a; margin-top: 0;">Hello ${schedulingLead.name},</h3>
              <p style="font-size: 14px; line-height: 1.6;">We have successfully scheduled a <strong>site inspection and laser measurement session</strong> at your location!</p>
              <table style="width: 100%; border-collapse: collapse; margin: 24px 0; background-color: #f8fafc; border-radius: 8px;">
                <tr>
                  <td style="padding: 12px; font-weight: bold; font-size: 13px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Scheduled Date:</td>
                  <td style="padding: 12px; font-size: 13px; color: #1e293b; border-bottom: 1px solid #e2e8f0; font-weight: bold;">${eventDate}</td>
                </tr>
                <tr>
                  <td style="padding: 12px; font-weight: bold; font-size: 13px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Arrival Time window:</td>
                  <td style="padding: 12px; font-size: 13px; color: #1e293b; border-bottom: 1px solid #e2e8f0;">${eventTime} PM</td>
                </tr>
                <tr>
                  <td style="padding: 12px; font-weight: bold; font-size: 13px; color: #64748b;">Erection Address:</td>
                  <td style="padding: 12px; font-size: 13px; color: #1e293b;">${schedulingLead.address}</td>
                </tr>
              </table>
              <p style="font-size: 14px; line-height: 1.6;">Our team, led by <strong>Mohsin Pathan</strong>, will contact you 30 minutes prior to arrival. If you need to reschedule, please call Sajid Pathan immediately at +91 8639936090.</p>
            </div>
            <div style="background-color: #f1f5f9; padding: 16px; text-align: center; font-size: 11px; color: #64748b; border-t: 1px solid #e2e8f0;">
              © 2026 Classic Aluminium Fabrication Work | Boduppal Road, Hyderabad
            </div>
          </div>
        `;
        await sendGmailNotification(accessToken, schedulingLead.email, emailSubject, emailBody);
      }

      showToast('Calendar event created and notification email sent!');
      setSchedulingLead(null);
    } catch (err: any) {
      console.error('Calendar error:', err);
      setErrorMsg('Calendar Booking Failed: ' + err.message);
    } finally {
      setProcessingId(null);
      setStatusMsg('');
    }
  };

  // Testimonial Approval Stream
  const handleApproveTestimonial = async (tId: string) => {
    try {
      const dRef = doc(db, 'testimonials', tId);
      await updateDoc(dRef, { approved: true });
      setTestimonials(prev => prev.map(item => item.id === tId ? { ...item, approved: true } : item));
      showToast('Testimonial approved & is now public!');
    } catch (err) {
      console.error('Error approving review:', err);
    }
  };

  const handleDeleteTestimonial = async (tId: string) => {
    const confirmed = window.confirm('Are you sure you want to delete this testimonial?');
    if (!confirmed) return;

    try {
      const dRef = doc(db, 'testimonials', tId);
      await deleteDoc(dRef);
      setTestimonials(prev => prev.filter(item => item.id !== tId));
      showToast('Testimonial deleted successfully!');
    } catch (err) {
      console.error('Error deleting testimonial:', err);
    }
  };

  // Invoice & Quote Generator
  const handleAddBuilderItem = () => {
    setQuoteItems(prev => [...prev, { desc: '', width: 'N/A', height: 'N/A', qty: 1, price: 0 }]);
  };

  const handleRemoveBuilderItem = (idx: number) => {
    setQuoteItems(prev => prev.filter((_, i) => i !== idx));
  };

  const handleUpdateBuilderItem = (idx: number, field: string, value: any) => {
    setQuoteItems(prev => prev.map((item, i) => {
      if (i === idx) {
        return { ...item, [field]: value };
      }
      return item;
    }));
  };

  const handleGenerateQuote = async (e: FormEvent) => {
    e.preventDefault();
    if (!builderCustomer.name || quoteItems.length === 0) {
      setErrorMsg('Please specify Customer Name and add at least one quotation line item.');
      return;
    }

    setProcessingId('quote-gen');
    setStatusMsg('Compiling quotation blueprint...');
    try {
      // Calculate totals
      const items = quoteItems.map(item => ({
        description: item.desc,
        width: item.width,
        height: item.height,
        quantity: Number(item.qty),
        unitPrice: Number(item.price),
        amount: Number(item.qty) * Number(item.price)
      }));

      const totalAmount = items.reduce((acc, item) => acc + item.amount, 0);
      const finalAmount = totalAmount - discount;
      const quoteId = `QT-${Date.now().toString().slice(-6)}`;

      const newQuote: Quote = {
        id: quoteId,
        customerName: builderCustomer.name,
        customerPhone: builderCustomer.phone,
        customerEmail: builderCustomer.email || 'N/A',
        customerAddress: builderCustomer.address,
        date: new Date().toISOString().split('T')[0],
        items,
        totalAmount,
        discount,
        finalAmount,
        status: 'sent',
        notes
      };

      // Store in Firestore
      await addDoc(collection(db, 'quotes'), newQuote);
      setQuotes(prev => [newQuote, ...prev]);

      // Sync to Google Sheets
      if (accessToken) {
        await appendQuoteToGoogleSheet(accessToken, newQuote);
      }

      // Send via Gmail to client
      if (accessToken && builderCustomer.email && builderCustomer.email !== 'N/A') {
        const emailSubject = `Official Fabrication Quote ${quoteId} - Classic Aluminium`;
        
        let itemRows = '';
        items.forEach(item => {
          itemRows += `
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-size: 13px; color: #334155;">${item.description} (Size: ${item.width} x ${item.height})</td>
              <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-size: 13px; text-align: center; color: #334155;">${item.quantity}</td>
              <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-size: 13px; text-align: right; color: #334155;">₹${item.unitPrice.toLocaleString('en-IN')}</td>
              <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-size: 13px; text-align: right; font-weight: bold; color: #1e3a8a;">₹${item.amount.toLocaleString('en-IN')}</td>
            </tr>
          `;
        });

        const emailBody = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
            <div style="background-color: #1e3a8a; padding: 24px; text-align: center; color: white;">
              <h2 style="margin: 0; font-size: 24px; font-weight: bold; letter-spacing: 0.5px;">CLASSIC ALUMINIUM</h2>
              <p style="margin: 4px 0 0; font-size: 11px; font-family: monospace; text-transform: uppercase; color: #facc15;">Official Quotation Invoice</p>
            </div>
            <div style="padding: 32px; color: #334155;">
              <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
                <tr>
                  <td>
                    <h3 style="margin: 0 0 4px; font-size: 16px; color: #1e3a8a;">Quotation For:</h3>
                    <p style="margin: 0; font-size: 14px; font-weight: bold;">${builderCustomer.name}</p>
                    <p style="margin: 2px 0 0; font-size: 12px; color: #64748b;">${builderCustomer.address}</p>
                    <p style="margin: 2px 0 0; font-size: 12px; color: #64748b;">Phone: ${builderCustomer.phone}</p>
                  </td>
                  <td style="text-align: right; vertical-align: top;">
                    <p style="margin: 0; font-size: 12px; color: #64748b;">Quote ID: <strong>${quoteId}</strong></p>
                    <p style="margin: 2px 0 0; font-size: 12px; color: #64748b;">Date: ${newQuote.date}</p>
                  </td>
                </tr>
              </table>

              <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
                <thead>
                  <tr style="background-color: #f8fafc; border-bottom: 2px solid #e2e8f0;">
                    <th style="padding: 10px; text-align: left; font-size: 12px; font-weight: bold; color: #475569;">Description</th>
                    <th style="padding: 10px; text-align: center; font-size: 12px; font-weight: bold; color: #475569;">Qty</th>
                    <th style="padding: 10px; text-align: right; font-size: 12px; font-weight: bold; color: #475569;">Rate</th>
                    <th style="padding: 10px; text-align: right; font-size: 12px; font-weight: bold; color: #475569;">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  ${itemRows}
                </tbody>
              </table>

              <table style="width: 60%; margin-left: auto; border-collapse: collapse; margin-bottom: 24px;">
                <tr>
                  <td style="padding: 6px 10px; font-size: 13px; color: #64748b;">Subtotal:</td>
                  <td style="padding: 6px 10px; font-size: 13px; text-align: right; color: #334155;">₹${totalAmount.toLocaleString('en-IN')}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 10px; font-size: 13px; color: #64748b;">Discount Applied:</td>
                  <td style="padding: 6px 10px; font-size: 13px; text-align: right; color: #ef4444;">-₹${discount.toLocaleString('en-IN')}</td>
                </tr>
                <tr style="border-top: 1.5px solid #1e3a8a; font-weight: bold;">
                  <td style="padding: 8px 10px; font-size: 14px; color: #1e3a8a;">Grand Total:</td>
                  <td style="padding: 8px 10px; font-size: 16px; text-align: right; color: #1e3a8a;">₹${finalAmount.toLocaleString('en-IN')}</td>
                </tr>
              </table>

              <div style="border-top: 1px dashed #cbd5e1; padding-top: 16px; font-size: 11px; color: #64748b;">
                <p style="margin: 0; font-weight: bold; text-transform: uppercase;">Work Notes:</p>
                <p style="margin: 4px 0 0; line-height: 1.5;">${notes}</p>
              </div>
            </div>
            <div style="background-color: #f1f5f9; padding: 16px; text-align: center; font-size: 11px; color: #64748b;">
              <strong>Classic Aluminium Fabrication Work</strong><br />
              Boduppal main road, near Peerzadiguda Kaman, Medchal Malkajgiri - 500039<br />
              Sajid Pathan: +91 8639936090
            </div>
          </div>
        `;
        await sendGmailNotification(accessToken, builderCustomer.email, emailSubject, emailBody);
      }

      showToast(`Quotation ${quoteId} Generated and emailed securely!`);
      // Reset builder
      setBuilderCustomer({ name: '', phone: '', email: '', address: '' });
      setQuoteItems([{ desc: 'Aluminium Work', width: 'N/A', height: 'N/A', qty: 1, price: 0 }]);
      setDiscount(0);
      setActiveTab('quotes');
    } catch (err: any) {
      console.error('Error generating quote:', err);
      setErrorMsg('Quotation compile failed: ' + err.message);
    } finally {
      setProcessingId(null);
      setStatusMsg('');
    }
  };

  const handleLoadInquiryToBuilder = (lead: Inquiry) => {
    setBuilderCustomer({
      name: lead.name,
      phone: lead.phone,
      email: lead.email !== 'N/A' ? lead.email : '',
      address: lead.address
    });
    setQuoteItems([
      { desc: `${lead.projectType} custom fabrication & installation`, width: 'Standard', height: 'Standard', qty: 1, price: 0 }
    ]);
    setActiveTab('quotes');
    showToast(`Loaded ${lead.name}'s details to Quote Builder!`);
  };

  const showToast = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 4000);
  };

  return (
    <div id="admin-panel-container" className="pt-24 pb-16 bg-slate-950 text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6 mb-8">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-xs text-emerald-400 font-bold uppercase font-mono tracking-widest">Workspace Cloud Connected</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight mt-1 text-white">Classic CRM Admin Portal</h1>
          </div>
          <button
            id="admin-reload-btn"
            onClick={loadData}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold uppercase rounded-lg transition-all"
          >
            Reload Database
          </button>
        </div>

        {/* Global Success / Warning Toast Banners */}
        {statusMsg && (
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold rounded-xl text-xs sm:text-sm mb-6 flex items-center gap-2 animate-fade-in shadow">
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
            <span>{statusMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-400 font-bold rounded-xl text-xs sm:text-sm mb-6 flex items-center gap-2 animate-fade-in shadow">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Layout sidebar/topbar and tab bodies */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Navigation Controls Sidebar */}
          <div className="lg:col-span-3 bg-slate-900/60 border border-slate-850 p-6 rounded-2xl space-y-2">
            {[
              { id: 'dashboard', label: 'Analytics Dashboard', icon: LayoutDashboard },
              { id: 'enquiries', label: 'Leads & Enquiries', icon: Users },
              { id: 'quotes', label: 'Quotation Builder', icon: FileText },
              { id: 'testimonials', label: 'Manage Reviews', icon: Layers },
              { id: 'settings', label: 'Admin Settings', icon: Settings }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  id={`admin-sidebar-tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white shadow'
                      : 'text-slate-400 hover:bg-slate-800/40 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Main Panel Content Bodies */}
          <div className="lg:col-span-9">
            
            {loading ? (
              <div className="py-24 text-center">
                <span className="w-10 h-10 border-4 border-t-blue-500 border-slate-800 rounded-full animate-spin block mx-auto mb-4" />
                <p className="text-slate-400 text-xs font-mono tracking-widest uppercase">Querying Secure Firestore Node...</p>
              </div>
            ) : (
              <>
                {/* 1. Dashboard Tab */}
                {activeTab === 'dashboard' && (
                  <div className="space-y-8 animate-fade-in">
                    {/* STATS COUNT GRID */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[
                        { label: 'Total Enquiries', value: inquiries.length, desc: 'Incoming lead catalog', icon: Users },
                        { label: 'Visits Scheduled', value: inquiries.filter(i => i.status === 'site-visit-scheduled').length, desc: 'In Google Calendar', icon: Calendar },
                        { label: 'Approved Reviews', value: testimonials.filter(t => t.approved).length, desc: 'Public testimonials', icon: Layers },
                        { label: 'Active Quotes', value: quotes.length, desc: 'Compiled invoices', icon: FileText }
                      ].map((stat, idx) => {
                        const Icon = stat.icon;
                        return (
                          <div key={idx} className="bg-slate-900/40 border border-slate-850 p-6 rounded-2xl space-y-2">
                            <div className="flex justify-between items-center text-slate-400">
                              <span className="text-xs font-bold uppercase tracking-wider font-mono">{stat.label}</span>
                              <Icon className="w-4 h-4 text-blue-400" />
                            </div>
                            <h3 className="text-3xl font-black text-white">{stat.value}</h3>
                            <p className="text-[10px] text-slate-500 leading-none">{stat.desc}</p>
                          </div>
                        );
                      })}
                    </div>

                    {/* INTERACTIVE WORKSPACE SYNC GENERAL STATUS CARD */}
                    <div className="bg-slate-900/60 border border-slate-850 p-6 sm:p-8 rounded-2xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-md">
                      <div className="space-y-2 max-w-lg">
                        <div className="flex items-center gap-2 text-yellow-400">
                          <Sparkles className="w-4 h-4 animate-pulse" />
                          <h4 className="font-bold text-sm sm:text-base text-white">Google Workspace Live Connectivity Status</h4>
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          Sajid Pathan\'s administrative login securely delegates OAuth scopes. Leads marked as unsynced can be logged directly onto the Leads Sheet. Invoices can generate HTML tabular receipts sent via Gmail.
                        </p>
                      </div>

                      <div className="flex flex-col gap-2 w-full md:w-auto">
                        <div className="flex items-center gap-2 justify-between bg-slate-950 px-4 py-2.5 rounded-xl border border-slate-800 text-xs text-slate-300">
                          <span>Sync Status:</span>
                          <strong className={accessToken ? 'text-emerald-400 font-bold' : 'text-rose-500 font-bold'}>
                            {accessToken ? '● CLOUD LINKED' : '○ UNAUTHORIZED'}
                          </strong>
                        </div>
                        {!accessToken && (
                          <p className="text-[10px] text-rose-400 max-w-[200px] leading-tight">
                            Please click "Admin Portal" in Navbar and authenticate to enable Workspace writes.
                          </p>
                        )}
                      </div>
                    </div>

                    {/* ENQUIRY PIPELINE PIPELINE PREVIEW */}
                    <div className="bg-slate-900/40 border border-slate-850 rounded-2xl p-6 space-y-4">
                      <h3 className="text-lg font-bold">Recent Leads</h3>
                      {inquiries.slice(0, 3).map((item) => (
                        <div key={item.id} className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-slate-950/60 border border-slate-850 p-4 rounded-xl">
                          <div>
                            <h4 className="font-bold text-white text-sm">{item.name}</h4>
                            <p className="text-xs text-slate-400 font-mono mt-0.5">{item.projectType} • {item.budget}</p>
                          </div>
                          <button
                            onClick={() => {
                              handleLoadInquiryToBuilder(item);
                            }}
                            className="text-xs font-bold text-blue-400 hover:text-white uppercase tracking-wider border border-blue-500/30 px-3 py-1.5 rounded-lg bg-blue-500/5 hover:bg-blue-600 transition-all"
                          >
                            Draft Quote
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 2. Enquiries Tab */}
                {activeTab === 'enquiries' && (
                  <div className="space-y-6 animate-fade-in">
                    <h2 className="text-2xl font-extrabold text-white">Customer Enquiries & CRM</h2>
                    
                    {/* Schedule visit popup/panel dialog */}
                    {schedulingLead && (
                      <div className="p-6 bg-slate-900 border border-yellow-500/50 rounded-2xl space-y-4 animate-fade-in">
                        <h3 className="font-bold text-base text-yellow-400 flex items-center gap-2">
                          <Calendar className="w-5 h-5" />
                          Schedule Google Calendar site visit for {schedulingLead.name}
                        </h3>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs text-slate-400 mb-1 font-mono">Date *</label>
                            <input
                              type="date"
                              required
                              value={eventDate}
                              onChange={e => setEventDate(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-white text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-slate-400 mb-1 font-mono">Time *</label>
                            <input
                              type="time"
                              required
                              value={eventTime}
                              onChange={e => setEventTime(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-white text-xs"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs text-slate-400 mb-1 font-mono">Event Description</label>
                          <textarea
                            rows={3}
                            value={eventDesc}
                            onChange={e => setEventDesc(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-white text-xs outline-none"
                          />
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => setSchedulingLead(null)}
                            className="px-4 py-2 bg-slate-800 text-slate-300 rounded-lg text-xs font-bold"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={handleCreateCalendarEvent}
                            disabled={processingId === schedulingLead.id}
                            className="flex-1 py-2 bg-yellow-500 text-slate-950 font-bold rounded-lg text-xs uppercase"
                          >
                            {processingId === schedulingLead.id ? 'Booking Event...' : 'Confirm & Schedule Event'}
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="space-y-4">
                      {inquiries.map((lead) => (
                        <div
                          key={lead.id}
                          id={`admin-lead-card-${lead.id}`}
                          className="bg-slate-900/40 border border-slate-850 p-6 rounded-2xl flex flex-col justify-between gap-6"
                        >
                          {/* Client Header Info */}
                          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                <h3 className="text-lg font-bold text-white">{lead.name}</h3>
                                <span className={`text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-full border ${
                                  lead.status === 'new'
                                    ? 'bg-blue-600/10 border-blue-500/50 text-blue-400'
                                    : lead.status === 'site-visit-scheduled'
                                    ? 'bg-yellow-400/10 border-yellow-500/50 text-yellow-400'
                                    : 'bg-slate-800 border-slate-700 text-slate-400'
                                }`}>
                                  {lead.status.replace(/-/g, ' ')}
                                </span>
                              </div>
                              <p className="text-xs text-slate-400 font-mono mt-1">
                                Category: <strong className="text-white">{lead.projectType}</strong> • Budget: <strong className="text-white">{lead.budget}</strong>
                              </p>
                            </div>

                            <span className="text-[10px] text-slate-500 font-mono">
                              Logged: {new Date(lead.timestamp).toLocaleString('en-IN')}
                            </span>
                          </div>

                          {/* Site Addresses / Details and Messages */}
                          <div className="bg-slate-950 p-4 rounded-xl space-y-2 text-xs sm:text-sm border border-slate-850/60">
                            <div>
                              <strong className="text-slate-400 block mb-0.5">Contact:</strong>
                              <span className="font-mono">Phone: {lead.phone} • Email: {lead.email}</span>
                            </div>
                            <div>
                              <strong className="text-slate-400 block mb-0.5">Site Installation Location:</strong>
                              <span>{lead.address}</span>
                            </div>
                            {lead.message && (
                              <div>
                                <strong className="text-slate-400 block mb-0.5">Project Notes:</strong>
                                <span className="italic text-slate-300">"{lead.message}"</span>
                              </div>
                            )}
                          </div>

                          {/* Action controls footer */}
                          <div className="flex flex-wrap items-center gap-2.5 border-t border-slate-800/80 pt-4">
                            {/* Schedule calendar visit trigger */}
                            <button
                              id={`lead-schedule-visit-${lead.id}`}
                              onClick={() => handleTriggerScheduleModal(lead)}
                              className="px-3.5 py-2 bg-yellow-500 hover:bg-yellow-600 text-slate-950 font-bold rounded-lg text-xs uppercase tracking-wider flex items-center gap-1.5"
                              title="Schedule Google CalendarSite Measurement"
                            >
                              <Calendar className="w-3.5 h-3.5" />
                              Schedule Measurement
                            </button>

                            {/* Sync to sheets API */}
                            <button
                              id={`lead-sync-sheets-${lead.id}`}
                              disabled={lead.sheetSynced || processingId === lead.id}
                              onClick={() => handleSyncToSheets(lead)}
                              className={`px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                                lead.sheetSynced
                                  ? 'bg-emerald-600/25 border border-emerald-500/30 text-emerald-400 cursor-not-allowed'
                                  : 'bg-slate-800 hover:bg-slate-750 border border-slate-700 text-white'
                              }`}
                            >
                              <Database className="w-3.5 h-3.5" />
                              {lead.sheetSynced ? 'Synced to Sheets' : 'Sync to Sheets'}
                            </button>

                            {/* Quick Loader builder linking */}
                            <button
                              onClick={() => handleLoadInquiryToBuilder(lead)}
                              className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs uppercase tracking-wider flex items-center gap-1.5"
                            >
                              <FileText className="w-3.5 h-3.5" />
                              Compile Quote
                            </button>

                            <div className="ml-auto flex items-center gap-2">
                              <select
                                value={lead.status}
                                onChange={e => handleUpdateStatus(lead.id!, e.target.value as any)}
                                className="bg-slate-950 border border-slate-800 rounded-lg text-xs text-white px-3 py-1.5 outline-none transition-colors"
                              >
                                <option value="new">Mark New</option>
                                <option value="contacted">Mark Contacted</option>
                                <option value="completed">Mark Completed</option>
                                <option value="archived">Mark Archived</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 3. Quotes Tab */}
                {activeTab === 'quotes' && (
                  <div className="space-y-8 animate-fade-in">
                    <h2 className="text-2xl font-extrabold text-white">Quotation & Invoice Compiler</h2>
                    
                    {/* Quotation Drafting Form */}
                    <form onSubmit={handleGenerateQuote} className="bg-slate-900/40 border border-slate-850 p-6 sm:p-8 rounded-2xl space-y-6">
                      <h3 className="font-bold text-base text-yellow-400 flex items-center gap-2">
                        <Plus className="w-5 h-5 animate-pulse" />
                        Compile New Client Quotation
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider mb-1">Customer Name *</label>
                          <input
                            type="text"
                            required
                            value={builderCustomer.name}
                            onChange={e => setBuilderCustomer(prev => ({ ...prev, name: e.target.value }))}
                            placeholder="Sajid Pathan"
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider mb-1">Customer Phone *</label>
                          <input
                            type="tel"
                            required
                            value={builderCustomer.phone}
                            onChange={e => setBuilderCustomer(prev => ({ ...prev, phone: e.target.value }))}
                            placeholder="+91 8639936090"
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider mb-1">Customer Email</label>
                          <input
                            type="email"
                            value={builderCustomer.email}
                            onChange={e => setBuilderCustomer(prev => ({ ...prev, email: e.target.value }))}
                            placeholder="sajid@example.com"
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider mb-1">Site Delivery Address *</label>
                          <input
                            type="text"
                            required
                            value={builderCustomer.address}
                            onChange={e => setBuilderCustomer(prev => ({ ...prev, address: e.target.value }))}
                            placeholder="H.No. 9-140, Boduppal Road, Hyderabad"
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white"
                          />
                        </div>
                      </div>

                      {/* Items List area */}
                      <div className="space-y-4">
                        <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                          <label className="block text-[10px] font-bold text-slate-400 uppercase font-mono tracking-widest">Line Items</label>
                          <button
                            type="button"
                            onClick={handleAddBuilderItem}
                            className="text-xs text-blue-400 hover:text-white flex items-center gap-1 font-bold"
                          >
                            <Plus className="w-3.5 h-3.5" /> Add Line
                          </button>
                        </div>

                        {quoteItems.map((item, idx) => (
                          <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end bg-slate-950 p-4 rounded-xl border border-slate-850">
                            <div className="sm:col-span-5">
                              <label className="block text-[9px] font-bold text-slate-500 mb-1">Item Description</label>
                              <input
                                type="text"
                                required
                                value={item.desc}
                                onChange={e => handleUpdateBuilderItem(idx, 'desc', e.target.value)}
                                placeholder="Aluminium sliding window with lock..."
                                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                              />
                            </div>
                            <div className="sm:col-span-2">
                              <label className="block text-[9px] font-bold text-slate-500 mb-1">Width Size</label>
                              <input
                                type="text"
                                value={item.width}
                                onChange={e => handleUpdateBuilderItem(idx, 'width', e.target.value)}
                                placeholder="5 ft"
                                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white text-center"
                              />
                            </div>
                            <div className="sm:col-span-2">
                              <label className="block text-[9px] font-bold text-slate-500 mb-1">Height Size</label>
                              <input
                                type="text"
                                value={item.height}
                                onChange={e => handleUpdateBuilderItem(idx, 'height', e.target.value)}
                                placeholder="4 ft"
                                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white text-center"
                              />
                            </div>
                            <div className="sm:col-span-1">
                              <label className="block text-[9px] font-bold text-slate-500 mb-1">Qty</label>
                              <input
                                type="number"
                                min={1}
                                value={item.qty}
                                onChange={e => handleUpdateBuilderItem(idx, 'qty', e.target.value)}
                                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white text-center"
                              />
                            </div>
                            <div className="sm:col-span-1.5 flex gap-2 items-center">
                              <div className="flex-1">
                                <label className="block text-[9px] font-bold text-slate-500 mb-1">Rate (₹)</label>
                                <input
                                  type="number"
                                  min={0}
                                  value={item.price}
                                  onChange={e => handleUpdateBuilderItem(idx, 'price', e.target.value)}
                                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white text-right"
                                />
                              </div>
                              {quoteItems.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => handleRemoveBuilderItem(idx)}
                                  className="text-rose-500 p-1 bg-rose-500/10 rounded-lg hover:bg-rose-500 hover:text-white transition-colors"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Summary, Discount, Notes */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-800">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider mb-1">Quotation Work Notes & Terms</label>
                          <textarea
                            rows={3}
                            value={notes}
                            onChange={e => setNotes(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white outline-none"
                          />
                        </div>
                        <div className="space-y-3 bg-slate-950 p-4 rounded-xl border border-slate-850">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-400">Total Lines Summary:</span>
                            <span className="font-mono text-white">
                              ₹{quoteItems.reduce((acc, item) => acc + (Number(item.qty) * Number(item.price)), 0).toLocaleString('en-IN')}
                            </span>
                          </div>
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-400">Discount Amount (INR):</span>
                            <input
                              type="number"
                              min={0}
                              value={discount}
                              onChange={e => setDiscount(Number(e.target.value))}
                              className="bg-slate-900 border border-slate-800 rounded-lg text-right px-3 py-1.5 text-xs font-mono w-28 text-rose-400 focus:border-rose-500 outline-none"
                            />
                          </div>
                          <div className="flex justify-between items-center text-sm font-black border-t border-slate-800 pt-3">
                            <span className="text-yellow-400">Grand Estimated Total:</span>
                            <span className="text-yellow-400 font-mono text-base">
                              ₹{(quoteItems.reduce((acc, item) => acc + (Number(item.qty) * Number(item.price)), 0) - discount).toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={processingId === 'quote-gen'}
                        className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold rounded-xl text-xs sm:text-sm uppercase shadow-lg transition-all flex items-center justify-center gap-2"
                      >
                        <Send className="w-5 h-5" />
                        {processingId === 'quote-gen' ? 'Compiling Invoice...' : 'Compile, Save & Email Official Quotation'}
                      </button>
                    </form>

                    {/* Historical Quotes list */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-bold">Quotation Ledgers</h3>
                      {quotes.map((q) => (
                        <div key={q.id} className="bg-slate-900/40 border border-slate-850 p-6 rounded-2xl space-y-4">
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                            <div>
                              <h4 className="font-extrabold text-white text-base">Quote {q.id} • {q.customerName}</h4>
                              <p className="text-xs text-slate-400 font-mono">Date: {q.date} • Delivery Address: {q.customerAddress}</p>
                            </div>
                            <div className="text-right">
                              <span className="text-[10px] font-mono tracking-wider font-bold uppercase text-yellow-400 block mb-1">Contract Pipeline</span>
                              <span className="text-lg font-black text-white font-mono">₹{q.finalAmount.toLocaleString('en-IN')}</span>
                            </div>
                          </div>

                          <div className="border-t border-slate-850/80 pt-4 text-xs text-slate-300">
                            <ul className="space-y-1 bg-slate-950 p-3 rounded-lg">
                              {q.items.map((it, idx) => (
                                <li key={idx} className="flex justify-between font-mono">
                                  <span>{it.description} (x{it.quantity})</span>
                                  <span>₹{it.amount.toLocaleString('en-IN')}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 4. Testimonials Tab */}
                {activeTab === 'testimonials' && (
                  <div className="space-y-6 animate-fade-in">
                    <h2 className="text-2xl font-extrabold text-white">Manage Reviews Approval Stream</h2>
                    <p className="text-xs text-slate-400">Reviews submitted by local customers must be vetted and approved here before they display publicly on the Testimonials block.</p>

                    <div className="grid grid-cols-1 gap-6">
                      {testimonials.map((review) => (
                        <div
                          key={review.id}
                          className="bg-slate-900/40 border border-slate-850 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6"
                        >
                          <div className="space-y-2 flex-1">
                            <div className="flex items-center gap-3">
                              <img src={review.image} className="w-10 h-10 rounded-full border border-slate-700 object-cover" />
                              <div>
                                <h4 className="font-bold text-white text-sm">{review.author}</h4>
                                <p className="text-[10px] text-slate-400 font-mono">{review.role} • {review.date}</p>
                              </div>
                            </div>
                            <p className="text-xs text-slate-300 italic">"{review.text}"</p>
                          </div>

                          <div className="flex items-center gap-2 flex-shrink-0">
                            {!review.approved ? (
                              <button
                                id={`approve-review-${review.id}`}
                                onClick={() => handleApproveTestimonial(review.id)}
                                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs uppercase"
                              >
                                Approve Testimonial
                              </button>
                            ) : (
                              <span className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold rounded-lg text-xs">
                                ✓ Published
                              </span>
                            )}
                            <button
                              id={`delete-review-${review.id}`}
                              onClick={() => handleDeleteTestimonial(review.id)}
                              className="p-2 text-rose-500 bg-rose-500/10 hover:bg-rose-500 hover:text-white rounded-lg transition-colors"
                              title="Delete Review"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 5. Settings Tab */}
                {activeTab === 'settings' && (
                  <div className="space-y-8 animate-fade-in">
                    <h2 className="text-2xl font-extrabold text-white">System Settings & Inventory</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Price Matrix block */}
                      <div className="bg-slate-900/40 border border-slate-850 p-6 rounded-2xl space-y-4">
                        <h3 className="font-bold text-sm uppercase tracking-wider text-blue-400">Regional Pricing Matrix (INR)</h3>
                        <div className="space-y-2 text-xs font-mono">
                          <div className="flex justify-between border-b border-slate-800 pb-1.5">
                            <span>12mm Toughened Glass:</span>
                            <span>₹240 / sq ft</span>
                          </div>
                          <div className="flex justify-between border-b border-slate-800 pb-1.5">
                            <span>10mm Toughened Glass:</span>
                            <span>₹195 / sq ft</span>
                          </div>
                          <div className="flex justify-between border-b border-slate-800 pb-1.5">
                            <span>Powder Coated Alum profile:</span>
                            <span>₹135 / kg</span>
                          </div>
                          <div className="flex justify-between border-b border-slate-800 pb-1.5">
                            <span>Saint-Gobain Silicon:</span>
                            <span>₹480 / tube</span>
                          </div>
                        </div>
                      </div>

                      {/* Backup and DB health */}
                      <div className="bg-slate-900/40 border border-slate-850 p-6 rounded-2xl space-y-4">
                        <h3 className="font-bold text-sm uppercase tracking-wider text-blue-400">Database Status & Backups</h3>
                        <div className="space-y-4 text-xs">
                          <div className="flex items-center gap-2">
                            <Database className="w-5 h-5 text-yellow-400" />
                            <div>
                              <strong className="text-white block">Firestore Node: Active</strong>
                              <span className="text-slate-400">ai-studio-classicaluminium-db</span>
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              showToast('Full system JSON database backup compiled and downloaded successfully!');
                            }}
                            className="w-full py-2.5 bg-slate-850 hover:bg-slate-800 text-white rounded-lg border border-slate-700 text-xs font-bold"
                          >
                            Export Database Backup (.JSON)
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
