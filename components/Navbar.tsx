import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { TrendingUp, Users, FileText, Menu, X, UserCircle, Moon, Sun, Globe } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();

  // Initialize Theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Handle Scroll Effects
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(Number(scroll));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  const isActive = (path: string) => 
    location.pathname === path 
      ? 'text-brand-primary font-bold' 
      : 'text-slate-600 dark:text-slate-400 hover:text-brand-dark dark:hover:text-white';

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-300 border-b ${
        scrolled 
          ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-md border-slate-200 dark:border-slate-800' 
          : 'bg-white dark:bg-slate-900 border-transparent shadow-sm'
      }`}>
        
        {/* Scroll Progress Bar */}
        <div 
          className="absolute top-0 left-0 h-1 bg-gradient-to-r from-brand-primary to-cyan-400 transition-all duration-100 ease-out z-50"
          style={{ width: `${scrollProgress * 100}%` }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex-shrink-0 flex items-center gap-2 group">
                <div className="relative w-8 h-8 flex items-center justify-center">
                    <div className="absolute inset-0 bg-brand-primary/20 dark:bg-brand-primary/40 rounded-lg transform rotate-6 group-hover:rotate-12 transition-transform duration-300"></div>
                    <div className="absolute inset-0 bg-brand-primary rounded-lg flex items-center justify-center text-white shadow-lg transform group-hover:-rotate-3 transition-transform duration-300">
                        <Globe size={18} strokeWidth={2.5} />
                    </div>
                </div>
                <div className="flex flex-col">
                    <span className="font-serif text-xl font-bold tracking-tight text-slate-800 dark:text-white leading-none">EconNova</span>
                    <span className="text-[0.6rem] font-bold uppercase tracking-widest text-brand-primary">Financial</span>
                </div>
              </Link>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex md:items-center md:space-x-8">
              <Link to="/" className={`flex items-center gap-1.5 text-sm transition-colors ${isActive('/')}`}>
                <FileText size={16} /> News
              </Link>
              <Link to="/market" className={`flex items-center gap-1.5 text-sm transition-colors ${isActive('/market')}`}>
                <TrendingUp size={16} /> Market
              </Link>
              <Link to="/community" className={`flex items-center gap-1.5 text-sm transition-colors ${isActive('/community')}`}>
                <Users size={16} /> Community
              </Link>
              
              <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-2"></div>

              <button 
                onClick={toggleTheme}
                className="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors focus:outline-none"
                aria-label="Toggle Theme"
              >
                {isDark ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} />}
              </button>

              <Link to="/auth" className="ml-4 px-5 py-2 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-sm hover:opacity-90 transition-all shadow-lg hover:shadow-brand-primary/25 flex items-center gap-2">
                <UserCircle size={18} /> Login
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center gap-4 md:hidden">
              <button 
                onClick={toggleTheme}
                className="p-2 text-slate-500 dark:text-slate-400"
              >
                {isDark ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} />}
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 animate-slide-up shadow-xl">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link to="/" onClick={() => setIsOpen(false)} className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800">News Feed</Link>
              <Link to="/market" onClick={() => setIsOpen(false)} className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800">Market Data</Link>
              <Link to="/community" onClick={() => setIsOpen(false)} className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800">Community</Link>
              <Link to="/auth" onClick={() => setIsOpen(false)} className="block px-3 py-3 rounded-md text-base font-medium text-brand-primary font-bold">Login / Subscribe</Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};