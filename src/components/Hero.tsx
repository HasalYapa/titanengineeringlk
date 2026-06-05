import { motion } from 'motion/react';
import { ChevronRight, Cpu, HelpCircle, Activity, Globe, Anchor } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { STATS } from '../data';

interface HeroProps {
  onOpenQuote: (initialType?: string) => void;
}

export default function Hero({ onOpenQuote }: HeroProps) {
  const navigate = useNavigate();

  const handleNavigate = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-6rem)] py-20 flex items-center justify-center overflow-hidden bg-[#041212]"
    >
      {/* Background Structural Grid Pattern */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_80%,transparent_100%)] opacity-80" />

      {/* Atmospheric Orange and Electric Blue Glow Effects */}
      <div className="absolute top-1/4 right-0 w-2/3 h-full opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-l from-cyan-500/20 to-transparent"></div>
        <svg width="100%" height="100%" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 350 L150 150 L250 250 L350 50" stroke="white" strokeWidth="0.5" />
          <circle cx="150" cy="150" r="4" fill="#14b8a6" />
          <circle cx="350" cy="50" r="4" fill="#14b8a6" />
        </svg>
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
        {/* Left Text Block */}
        <div className="lg:col-span-7 space-y-8 text-left">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block px-3.5 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[10px] font-bold uppercase tracking-[0.2em]"
          >
            Bespoke House Designs
          </motion.div>

          {/* Heading */}
          <div className="space-y-6">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="font-sans font-extrabold text-5xl sm:text-6xl lg:text-7xl text-white leading-[0.95] tracking-tighter"
            >
              Designing Your Dream Home From <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-450">
                Concept to Reality
              </span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="bg-white/5 backdrop-blur-xl border-l-4 border-teal-500 p-6"
            >
              <p className="font-sans text-base sm:text-lg text-slate-300 leading-relaxed font-medium">
                Titan Engineering is a dynamic startup specializing in modern house designs, precise 2D/3D architectural plans, and comprehensive BOQ estimations. We exist to bring your architectural vision to life.
              </p>
            </motion.div>
          </div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
          >
            <button
              id="hero-cta-showcase"
              onClick={() => handleNavigate('/projects')}
              className="px-8 py-4 bg-teal-500 hover:bg-teal-600 text-white font-bold text-xs uppercase tracking-widest rounded-none shadow-none transition-all flex items-center justify-center space-x-2 cursor-pointer border-none"
            >
              <span>View Our Projects</span>
              <Activity className="w-4 h-4 ml-1 text-white/80" />
            </button>
            <button
              id="hero-cta-quote"
              onClick={() => onOpenQuote('house-design')}
              className="px-8 py-4 border border-white/20 hover:bg-white/5 text-white font-bold text-xs uppercase tracking-widest rounded-none transition-all flex items-center justify-center space-x-1 cursor-pointer"
            >
              <span>Get a Quote</span>
              <ChevronRight className="w-4 h-4 text-teal-500" />
            </button>
          </motion.div>

          {/* Quick Metrics Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="pt-6 border-t border-white/10 grid grid-cols-3 gap-6"
          >
            <div id="quick-metric-1">
              <p className="font-sans text-xl sm:text-2xl font-black text-white leading-none">50+</p>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mt-1.5">Projects Designed</p>
            </div>
            <div id="quick-metric-2">
              <p className="font-sans text-xl sm:text-2xl font-black text-white leading-none">3D</p>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mt-1.5">Visualizations</p>
            </div>
            <div id="quick-metric-3">
              <p className="font-sans text-xl sm:text-2xl font-black text-white leading-none">100%</p>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mt-1.5">Client Satisfaction</p>
            </div>
          </motion.div>
        </div>

        {/* Right High-Impact Image Area */}
        <div className="lg:col-span-5 relative mt-8 lg:mt-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="relative rounded-none overflow-hidden border border-white/10 bg-[#020B0B] p-3 group"
          >
            {/* Visual Glassmorphic Accent Border */}
            <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/10 via-transparent to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-750 pointer-events-none" />

            {/* Main Visual Image representing Civil & Smart Tech Integration */}
            <div className="relative w-full aspect-[4/3] rounded-none overflow-hidden bg-slate-900 border border-white/5">
              <img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop"
                alt="Modern house design and elevation"
                referrerPolicy="no-referrer"
                className="block w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#041212] via-transparent to-transparent opacity-80" />

              {/* Float telemetry card 1: Active Telemetry Anchor */}
              <div
                id="floating-telemetry-panel-1"
                className="absolute top-4 left-4 p-3 bg-[#041212]/90 backdrop-blur-md border border-white/10 shadow-md flex items-center space-x-3 rounded-none"
              >
                <div className="w-2 h-2 bg-emerald-500 animate-pulse" />
                <div>
                  <p className="text-[9px] font-bold text-slate-300 font-sans tracking-wide leading-none">FLOOR PLAN V2.1</p>
                  <p className="text-xs font-bold text-emerald-400 font-mono mt-1">Approved & Finalized</p>
                </div>
              </div>

              {/* Float telemetry card 2: Total Monitored Payload */}
              <div
                id="floating-telemetry-panel-2"
                className="absolute bottom-4 right-4 p-3.5 bg-[#041212]/95 backdrop-blur-md border border-white/10 shadow-md flex items-start space-x-3 max-w-[200px] rounded-none"
              >
                <Cpu className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest font-sans">Project Status</p>
                  <p className="text-sm font-black text-white font-sans leading-none mt-1">On Schedule</p>
                  <div className="w-full bg-white/10 h-[3px] overflow-hidden mt-2">
                    <div className="bg-teal-500 h-full w-[85%] animate-pulse" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Secondary Structural Grid Elements (Outset from the image card) */}
          <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-br from-teal-500/10 to-amber-500/0 -z-10 blur-xl" />
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-tr from-cyan-600/5 to-teal-500/0 -z-10 blur-2xl" />
        </div>
      </div>

      {/* Decorative Wave Transition Divider (using standard vectors instead of external files) */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#020512] to-transparent pointer-events-none" />
    </section>
  );
}
