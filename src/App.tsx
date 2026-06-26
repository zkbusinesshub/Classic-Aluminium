/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import Projects from './components/Projects';
import Gallery from './components/Gallery';
import WorkProcess from './components/WorkProcess';
import FAQ from './components/FAQ';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import AiDesignStudio from './components/AiDesignStudio';
import AdminPanel from './components/AdminPanel';
import FloatingButtons from './components/FloatingButtons';
import Footer from './components/Footer';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [selectedServiceForQuote, setSelectedServiceForQuote] = useState<string>('');

  // Auto-scroll to top when tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentTab]);

  const handleNavigate = (tab: string) => {
    setCurrentTab(tab);
  };

  const handleRequestQuoteForService = (serviceName: string) => {
    setSelectedServiceForQuote(serviceName);
    setCurrentTab('contact');
  };

  return (
    <div id="classic-aluminium-app" className="min-h-screen bg-slate-950 text-white font-sans antialiased overflow-x-hidden selection:bg-blue-600 selection:text-white">
      {/* 1. Header Navigation Bar */}
      <Navbar 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        adminToken={adminToken}
        setAdminToken={setAdminToken}
      />

      {/* 2. Main Viewport Tab Router */}
      <main className="relative min-h-[75vh]">
        
        {/* VIEW 1: Home View (Orchestrates a premium scrolling overview of the business) */}
        {currentTab === 'home' && (
          <div id="home-view" className="animate-fade-in">
            <Hero onNavigate={handleNavigate} />
            <AboutUs />
            <WorkProcess />
            <Testimonials />
            <FAQ />
          </div>
        )}

        {/* VIEW 2: Services Catalog Tab */}
        {currentTab === 'services' && (
          <div id="services-view" className="animate-fade-in">
            <Services onSelectService={handleRequestQuoteForService} />
          </div>
        )}

        {/* VIEW 3: Projects Tab */}
        {currentTab === 'projects' && (
          <div id="projects-view" className="animate-fade-in">
            <Projects />
          </div>
        )}

        {/* VIEW 4: Photo Gallery Tab */}
        {currentTab === 'gallery' && (
          <div id="gallery-view" className="animate-fade-in">
            <Gallery />
          </div>
        )}

        {/* VIEW 5: AI Design Studio & Grounded Chat Consultation */}
        {currentTab === 'ai-studio' && (
          <div id="ai-studio-view" className="animate-fade-in">
            <AiDesignStudio />
          </div>
        )}

        {/* VIEW 6: Contact & site visit Scheduler Form */}
        {currentTab === 'contact' && (
          <div id="contact-view" className="animate-fade-in">
            <Contact initialService={selectedServiceForQuote} />
          </div>
        )}

        {/* VIEW 7: Administrative Workspace CRM Portal */}
        {currentTab === 'admin' && (
          <div id="admin-view" className="animate-fade-in">
            <AdminPanel accessToken={adminToken} />
          </div>
        )}

      </main>

      {/* 3. Footer Branding */}
      <Footer onNavigate={handleNavigate} />

      {/* 4. Floating Conversion Buttons (WhatsApp & Direct call) */}
      <FloatingButtons />
    </div>
  );
}
