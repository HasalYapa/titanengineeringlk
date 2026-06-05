import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Send, Check, ShieldCheck, Landmark } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubscribed(true);
    setTimeout(() => {
      setEmail('');
    }, 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#010606] border-t border-white/5 pt-16 pb-8 relative overflow-hidden">
      {/* Background Accent glow */}
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-teal-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Logo and Intro box (Grid 4) */}
          <div className="md:col-span-4 space-y-4 text-left">
            <Link
              to="/"
              onClick={scrollToTop}
              className="flex items-center space-x-3 text-left focus:outline-none group cursor-pointer"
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
            <p className="text-xs text-slate-400 leading-normal max-w-xs font-light mt-4">
              We specialize in beautiful, functional house designs, accurate 3D floor plans, and comprehensive Bill of Quantities (BOQ) cost estimations tailored for Sri Lankan families.
            </p>
            <div className="flex items-center space-x-2 text-[11px] text-slate-400 border border-white/10 bg-[#020B0B] p-2.5 rounded-none max-w-xs justify-center">
              <ShieldCheck className="w-4 h-4 text-emerald-500 mr-1" />
              <span>Certified Professional Designers</span>
            </div>
          </div>

          {/* Links Directory (Grid 2 + 2) */}
          <div className="md:col-span-2 space-y-4 text-left">
            <p className="text-[10px] font-bold text-slate-350 font-sans uppercase tracking-widest">Navigation</p>
            <ul className="space-y-2 text-xs">
              {[
                { name: 'Home Landing', path: '/' },
                { name: 'Our Services', path: '/services' },
                { name: 'Design Tracking', path: '/showcase' },
                { name: 'Recent Projects', path: '/projects' },
                { name: 'Why Choose Us', path: '/about' }
              ].map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.path}
                    onClick={scrollToTop}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer block focus:outline-none"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4 text-left">
            <p className="text-[10px] font-bold text-slate-350 font-sans uppercase tracking-widest">Studio Locations</p>
            <ul className="space-y-3.5 text-xs text-slate-450 font-sans">
              <li className="flex items-start">
                <MapPin className="w-4 h-4 text-teal-500 mr-2 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-250">Colombo Design Studio</p>
                  <p className="text-[11px] text-slate-500 leading-tight">No. 12, High Level Road, Nugegoda, Colombo</p>
                </div>
              </li>
              <li className="flex items-start">
                <MapPin className="w-4 h-4 text-cyan-400 mr-2 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-250">Kandy Branch</p>
                  <p className="text-[11px] text-slate-500 leading-tight">Peradeniya Road, Kandy</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact and Newsletter (Grid 3) */}
          <div className="md:col-span-3 space-y-4 text-left">
            <p className="text-[10px] font-bold text-slate-350 font-sans uppercase tracking-widest">Contact Information</p>
            <div className="space-y-2 text-xs text-slate-450 font-mono">
              <p className="flex items-center text-slate-300">
                <Phone className="w-3.5 h-3.5 mr-2 text-teal-500" />
                <span>+94 11 242 4242</span>
              </p>
              <p className="flex items-center text-slate-300">
                <Mail className="w-3.5 h-3.5 mr-2 text-[#0066cc]" />
                <span>info@titanengineering.lk</span>
              </p>
            </div>

            {/* Newsletter subscriber box */}
            <div className="pt-2">
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono font-bold mb-2">Design Inspiration Newsletter</p>
              <form onSubmit={handleSubscribe} className="relative flex items-center">
                <input
                  id="foot-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isSubscribed}
                  placeholder={isSubscribed ? 'Subscribed successfully' : 'Enter email...'}
                  className="w-full bg-[#020B0B] border border-white/10 rounded-none px-3.5 py-2.5 text-slate-200 text-xs focus:outline-none focus:border-teal-500 disabled:opacity-75"
                />
                <button
                  id="foot-newsletter-btn"
                  type="submit"
                  className="absolute right-1 text-slate-300 hover:text-white p-1 hover:bg-[#041212] rounded-none bg-transparent"
                  aria-label="Subscribe"
                >
                  {isSubscribed ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Send className="w-4 h-4 text-teal-500" />
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        <hr className="border-white/10" />

        {/* copyright and disclosures */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 font-mono">
          <p>© 2026 titanengineering.lk. All Design Rights Reserved.</p>
          <div className="flex space-x-4">
            <span className="hover:text-slate-300 select-none">House Designs LK</span>
            <span>•</span>
            <span className="hover:text-slate-300 select-none">Secure Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-300 select-none">Web Design Colombo</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
