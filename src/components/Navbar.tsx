/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Lock, LogOut, LayoutDashboard, Compass } from 'lucide-react';
import { googleSignIn, logout, initAuth } from '../firebase';
import { User } from 'firebase/auth';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  adminToken: string | null;
  setAdminToken: (token: string | null) => void;
}

export default function Navbar({
  currentTab,
  setCurrentTab,
  isDarkMode,
  setIsDarkMode,
  adminToken,
  setAdminToken
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);

    // Initialize Auth
    const unsub = initAuth(
      (currentUser, token) => {
        setUser(currentUser);
        if (token) setAdminToken(token);
      },
      () => {
        setUser(null);
        setAdminToken(null);
      }
    );

    return () => {
      window.removeEventListener('scroll', handleScroll);
      unsub();
    };
  }, [setAdminToken]);

  const handleSignIn = async () => {
    try {
      const res = await googleSignIn();
      if (res) {
        setUser(res.user);
        setAdminToken(res.accessToken);
        // Automatically switch to admin panel if they are the designated admin
        const adminEmail = 'usmanpathan0107@gmail.com';
        if (res.user.email === adminEmail || res.user.email?.includes('sajidpathan') || res.user.email?.includes('usmanpathan')) {
          setCurrentTab('admin');
        }
      }
    } catch (err) {
      console.error('Google Auth Sign-In Error:', err);
    }
  };

  const handleSignOut = async () => {
    await logout();
    setUser(null);
    setAdminToken(null);
    if (currentTab === 'admin') {
      setCurrentTab('home');
    }
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'faq', label: 'FAQ' },
    { id: 'studio', label: 'AI Design Studio' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-900/90 text-white shadow-lg backdrop-blur-md border-b border-slate-800'
          : isDarkMode
          ? 'bg-slate-950/40 text-slate-100 backdrop-blur-sm border-b border-slate-900/10'
          : 'bg-white/80 text-slate-900 shadow-sm backdrop-blur-sm border-b border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Brand */}
          <div
            id="nav-logo"
            className="flex flex-col cursor-pointer"
            onClick={() => setCurrentTab('home')}
          >
            <span className="text-xl sm:text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-yellow-400 to-blue-400">
              CLASSIC ALUMINIUM
            </span>
            <span className="text-[10px] tracking-widest uppercase font-mono text-slate-400">
              Fabrication Work & Glass Glassmorphism
            </span>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-item-${item.id}`}
                onClick={() => {
                  setCurrentTab(item.id);
                  setIsOpen(false);
                }}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  currentTab === item.id
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                    : 'hover:bg-slate-800/10 hover:text-blue-500 dark:hover:bg-slate-800/50'
                }`}
              >
                {item.id === 'studio' ? (
                  <span className="flex items-center gap-1">
                    <Compass className="w-4 h-4 animate-spin-slow text-yellow-400" />
                    {item.label}
                  </span>
                ) : (
                  item.label
                )}
              </button>
            ))}
          </div>

          {/* Right Action Bar */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              id="theme-toggle-btn"
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-full hover:bg-slate-800/10 dark:hover:bg-slate-800/50 transition-colors"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
            </button>

            {/* Admin Login / Logout */}
            {user ? (
              <div className="flex items-center space-x-3">
                <button
                  id="nav-admin-dashboard-btn"
                  onClick={() => setCurrentTab('admin')}
                  className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    currentTab === 'admin'
                      ? 'bg-yellow-500 text-slate-950 shadow-md'
                      : 'bg-slate-800 text-white hover:bg-slate-700'
                  }`}
                  title="Admin Dashboard"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Portal
                </button>
                <div className="flex flex-col items-end">
                  <span className="text-xs font-semibold max-w-[120px] truncate block">
                    {user.displayName || 'Admin'}
                  </span>
                  <span className="text-[10px] text-slate-400 truncate max-w-[120px] block">
                    {user.email}
                  </span>
                </div>
                <button
                  id="nav-logout-btn"
                  onClick={handleSignOut}
                  className="p-2 text-rose-500 hover:bg-rose-500/10 rounded-full transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button
                id="nav-login-btn"
                onClick={handleSignIn}
                className="flex items-center gap-2 px-4 py-2 border border-slate-700 hover:border-blue-500 rounded-lg text-sm font-medium transition-all"
              >
                <Lock className="w-4 h-4 text-yellow-500" />
                Admin Portal
              </button>
            )}

            {/* Quick Contact Header button */}
            <button
              id="nav-quote-shortcut-btn"
              onClick={() => setCurrentTab('contact')}
              className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-lg text-sm shadow-md shadow-blue-500/15 hover:shadow-blue-500/25 transition-all duration-300"
            >
              Get Free Quote
            </button>
          </div>

          {/* Mobile Menu Buttons */}
          <div className="flex items-center space-x-2 lg:hidden">
            <button
              id="mobile-theme-toggle"
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-full hover:bg-slate-800/10 dark:hover:bg-slate-800/50 transition-colors"
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
            </button>
            <button
              id="mobile-menu-btn"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg hover:bg-slate-800/10 dark:hover:bg-slate-800/50 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div
          id="mobile-drawer"
          className="lg:hidden fixed top-20 left-0 w-full h-[calc(100vh-80px)] bg-slate-950/95 backdrop-blur-lg border-t border-slate-800 py-6 px-4 flex flex-col justify-between overflow-y-auto z-40 animate-fade-in"
        >
          <div className="flex flex-col space-y-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-item-${item.id}`}
                onClick={() => {
                  setCurrentTab(item.id);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-3.5 rounded-xl text-base font-semibold transition-all ${
                  currentTab === item.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'
                }`}
              >
                {item.id === 'studio' ? (
                  <span className="flex items-center gap-2">
                    <Compass className="w-5 h-5 animate-spin-slow text-yellow-400" />
                    {item.label}
                  </span>
                ) : (
                  item.label
                )}
              </button>
            ))}
          </div>

          <div className="flex flex-col space-y-4 border-t border-slate-800 pt-6 pb-12">
            {user ? (
              <div className="flex flex-col space-y-3 px-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white uppercase text-lg shadow-inner">
                    {user.displayName?.charAt(0) || 'A'}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{user.displayName || 'Admin'}</p>
                    <p className="text-xs text-slate-400">{user.email}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    id="mobile-admin-dashboard-link"
                    onClick={() => {
                      setCurrentTab('admin');
                      setIsOpen(false);
                    }}
                    className="flex-1 flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-slate-950 py-3 rounded-xl text-sm font-bold transition-all"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Admin Panel
                  </button>
                  <button
                    id="mobile-logout-btn"
                    onClick={() => {
                      handleSignOut();
                      setIsOpen(false);
                    }}
                    className="p-3 bg-rose-500/20 hover:bg-rose-500/30 text-rose-500 rounded-xl transition-all"
                    title="Log Out"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ) : (
              <button
                id="mobile-login-btn"
                onClick={() => {
                  handleSignIn();
                  setIsOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 border border-slate-700 hover:border-blue-500 py-3.5 rounded-xl text-slate-200 font-semibold text-sm bg-slate-900/50 hover:bg-slate-900 transition-all"
              >
                <Lock className="w-4 h-4 text-yellow-500" />
                Sign in as Admin
              </button>
            )}

            <button
              id="mobile-quote-shortcut-btn"
              onClick={() => {
                setCurrentTab('contact');
                setIsOpen(false);
              }}
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold rounded-xl text-center shadow-lg hover:shadow-xl transition-all"
            >
              Get Free Quote
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
