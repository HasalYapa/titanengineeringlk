import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { SERVICES } from '../data';
import { Service } from '../types';

interface ServicesProps {
  onOpenQuote: (initialType?: string) => void;
}

export default function Services({ onOpenQuote }: ServicesProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'civil' | 'smart' | 'management'>('all');
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(null);

  const filteredServices = SERVICES.filter(
    (service) => selectedCategory === 'all' || service.category === selectedCategory
  );

  const getIcon = (name: string) => {
    const IconEl = (Icons as any)[name];
    return IconEl ? <IconEl className="w-6 h-6 text-teal-500 group-hover:text-amber-400 transition-colors" /> : <Icons.HelpCircle className="w-6 h-6 text-teal-500" />;
  };

  const categoriesSet = [
    { id: 'all', label: 'All Operations' },
    { id: 'civil', label: 'Megastructure Civil Works' },
    { id: 'smart', label: 'IoT Sensor Networks' },
    { id: 'management', label: 'Project Control System' }
  ];

  return (
    <section id="services" className="py-24 bg-[#020B0B] relative overflow-hidden border-t border-b border-white/5">
      {/* Background Subtle Elements */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-cyan-950/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-teal-950/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-16">
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="inline-block px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[10px] font-bold uppercase tracking-[0.2em]"
          >
            Structural Capabilities
          </motion.div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.1 }}
            className="font-sans font-black text-3xl sm:text-4xl text-white tracking-tight"
          >
            Industrial-Grade Services. Built for Generations.
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.2 }}
            className="font-sans text-sm text-slate-400 leading-relaxed"
          >
            We operate at the convergence of heavy material science and high-speed telemetry. Select an operating class below to review our technical design thresholds.
          </motion.p>
        </div>

        {/* Filter Navigation */}
        <div id="service-category-tabs" className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
          {categoriesSet.map((cat) => (
            <button
              key={cat.id}
              id={`service-cat-${cat.id}`}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-5 py-2.5 rounded-none text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-teal-500 text-white font-bold border border-teal-500/10'
                  : 'bg-white/5 text-slate-400 hover:text-white border border-white/5 hover:border-white/15'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid Blocks */}
        <div id="services-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => (
              <motion.div
                key={service.id}
                id={`service-card-${service.id}`}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 25 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="bg-[#041212]/70 border border-white/5 hover:border-white/15 rounded-none p-6 flex flex-col justify-between group transition-all hover:shadow-xl hover:shadow-black/20 relative overflow-hidden"
              >
                {/* Visual Glow Layer on Card Hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/5 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="space-y-6 relative z-10">
                  {/* Icon & Structural Spec Tag */}
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-none bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-teal-500 transition-colors">
                      {getIcon(service.iconName)}
                    </div>
                    <div className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-none font-mono text-[9px] text-[#22d3ee] uppercase tracking-widest">
                      Class-{service.category.toUpperCase()}
                    </div>
                  </div>

                  {/* Text Title & Copy */}
                  <div className="space-y-2">
                    <h4 className="font-sans font-bold text-lg text-white tracking-tight group-hover:text-teal-500 transition-colors">
                      {service.title}
                    </h4>
                    <p className="font-sans text-xs text-slate-400 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Highlights Bullet Reveal drawer */}
                  <AnimatePresence>
                    {expandedServiceId === service.id && (
                      <motion.div
                        id={`service-drawer-${service.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden border-t border-white/10 pt-4 mt-2 space-y-2.5"
                      >
                        <p className="text-[10px] font-bold text-teal-400 uppercase tracking-widest mb-1">
                          Standard Engineering Deliverables:
                        </p>
                        {service.details.map((bullet, bIdx) => (
                           <div key={bIdx} className="flex items-start space-x-2 text-left">
                             <Icons.Check className="w-3.5 h-3.5 text-teal-500 flex-shrink-0 mt-0.5" />
                             <span className="text-[11px] text-slate-350 leading-normal">{bullet}</span>
                           </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Footer and Callouts */}
                <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between relative z-10">
                  <div className="text-left">
                    <p className="text-[9px] text-slate-500 uppercase tracking-wider font-bold">
                      {service.metrics.label}
                    </p>
                    <p className="text-sm font-black text-slate-200 font-mono leading-none mt-1">
                      {service.metrics.value}
                    </p>
                  </div>

                  <button
                    id={`service-expand-btn-${service.id}`}
                    onClick={() => setExpandedServiceId(expandedServiceId === service.id ? null : service.id)}
                    className="flex items-center space-x-1.5 text-[10px] uppercase font-bold tracking-widest text-[#94a3b8] hover:text-[#f8fafc] transition-colors focus:outline-none cursor-pointer"
                  >
                    <span>{expandedServiceId === service.id ? 'Hide Specs' : 'Detailed Specs'}</span>
                    {expandedServiceId === service.id ? (
                      <Icons.ChevronUp className="w-3.5 h-3.5 text-teal-500" />
                    ) : (
                      <Icons.ChevronDown className="w-3.5 h-3.5 text-teal-500" />
                    )}
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Floating Callout section */}
        <div className="bg-[#041212]/95 border border-white/10 rounded-none p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-black/10">
          <div className="space-y-2 text-left md:max-w-xl">
            <h4 className="font-sans font-bold text-xl text-white flex items-center space-x-2">
              <span className="w-2 h-2 bg-teal-500" />
              <span>Seeking Specialized Tenders or Custom Specifications?</span>
            </h4>
            <p className="text-xs text-slate-350 leading-normal">
              Titan Engineering is registered with local and international bidding consortia under civil and electronics integration codes. We coordinate complete environmental impact and geotechnical reports.
            </p>
          </div>
          <button
            id="services-section-cta"
            onClick={() => onOpenQuote('digital-twin')}
            className="px-6 py-3.5 bg-teal-500 hover:bg-teal-600 text-white font-bold text-xs uppercase tracking-widest rounded-none border-none flex items-center space-x-1.5 transition-all cursor-pointer whitespace-nowrap self-stretch md:self-auto justify-center"
          >
            <span>Consult Design Engineer</span>
            <Icons.ChevronRight className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>
    </section>
  );
}
