import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronRight } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

interface HeaderProps {
  onOpenQuote: (initialType?: string) => void;
}

export default function Header({ onOpenQuote }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (path: string) => {
    setIsMobileMenuOpen(false);
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'Smart Showcase', path: '/showcase' },
    { label: 'Projects', path: '/projects' },
    { label: 'About Us', path: '/about' }
  ];

  return (
    <header
      id="titan-sticky-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#041212]/95 backdrop-blur-md py-4 border-b border-white/10 shadow-lg shadow-black/20'
          : 'bg-[#010606] py-6 border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          id="nav-logo"
          className="flex items-center space-x-4 text-left focus:outline-none group cursor-pointer"
        >
          <div className="flex items-center space-x-3 mb-1">
            <div className="flex-shrink-0 text-teal-500 transition-transform group-hover:scale-105 duration-300">
              <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
                <g fill="currentColor">
                  <rect x="35" y="10" width="30" height="30" rx="4" transform="rotate(45 50 25)" />
                  <rect x="13" y="32" width="30" height="30" rx="4" transform="rotate(45 28 47)" />
                  <rect x="57" y="32" width="30" height="30" rx="4" transform="rotate(45 72 47)" />
                </g>
              </svg>
            </div>
            <div className="flex flex-col text-left">
              <h1 className="font-sans font-black text-2xl tracking-tighter text-white uppercase leading-none mb-0.5">
                TITAN
              </h1>
              <h2 className="font-sans font-bold text-sm tracking-widest text-teal-400 uppercase leading-none">
                Engineering
              </h2>
            </div>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav id="desktop-navigation" className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <button
                key={link.path}
                id={`nav-link-${link.path.replace('/', '')}`}
                onClick={() => handleNavigate(link.path)}
                className={`font-sans text-[11px] font-bold uppercase tracking-widest transition-all cursor-pointer relative py-1 focus:outline-none ${
                  isActive
                    ? 'text-teal-500'
                    : 'text-slate-350 hover:text-teal-400'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.div
                    layoutId="activeUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-teal-500"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            )
          })}
        </nav>

        {/* Action Button CTA */}
        <div className="hidden md:flex items-center space-x-6">
          <button
            id="nav-cta-calc"
            onClick={() => handleNavigate('/estimator')}
            className={`font-sans text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
              location.pathname === '/estimator' ? 'text-teal-500' : 'text-slate-450 hover:text-teal-500'
            }`}
          >
            Cost Estimator
          </button>
          <button
            id="nav-cta-quote"
            onClick={() => onOpenQuote('smart')}
            className="font-sans text-xs font-black uppercase tracking-wider bg-teal-500 hover:bg-teal-600 text-white px-6 py-2.5 rounded-none transition-all cursor-pointer border-none flex items-center space-x-2"
          >
            <span>Get a Quote</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Menu Toggle button */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-slate-300 hover:text-white p-2 rounded-none bg-slate-900 border border-slate-800 transition-colors"
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-[#041212] border-b border-white/10 mt-4 px-6 pb-6 space-y-6"
          >
            <div className="flex flex-col space-y-4 pt-2">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <button
                    key={link.path}
                    id={`mobile-link-${link.path.replace('/', '')}`}
                    onClick={() => handleNavigate(link.path)}
                    className={`text-left font-sans text-xs font-bold uppercase tracking-widest py-2.5 border-b border-white/5 ${
                      isActive ? 'text-teal-500 font-bold' : 'text-slate-450 hover:text-teal-400'
                    }`}
                  >
                    {link.label}
                  </button>
                )
              })}
            </div>

            <div className="flex flex-col space-y-3">
              <button
                id="mobile-nav-calc"
                onClick={() => handleNavigate('/estimator')}
                className="w-full text-center py-2.5 bg-white/5 border border-white/10 text-slate-300 rounded-none font-sans text-xs uppercase tracking-widest hover:text-white"
              >
                Cost Calculator
              </button>
              <button
                id="mobile-nav-cta"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenQuote('smart');
                }}
                className="w-full text-center py-3 bg-teal-500 hover:bg-teal-600 text-white rounded-none font-sans text-xs font-black uppercase tracking-widest"
              >
                Get a Quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
