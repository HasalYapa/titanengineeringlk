import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, CheckCircle2, Building, Cpu, ShieldAlert } from 'lucide-react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialType?: string;
}

export default function QuoteModal({ isOpen, onClose, initialType = 'house-design' }: QuoteModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    projectType: initialType,
    scale: 'medium',
    timeline: '3-6m',
    description: '',
    smartSensors: true,
    digitalTwin: false,
    ecoConcrete: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  const resetForm = () => {
    setIsSuccess(false);
    onClose();
  };

  const calculateEstimate = () => {
    let base = 50000; 
    if (formData.projectType === 'floor-plan') base = 25000;
    if (formData.projectType === 'full-package') base = 120000;
    
    let multiplier = 1;
    if (formData.scale === 'large') multiplier = 2.5;
    if (formData.scale === 'mega') multiplier = 4;

    let addons = 0;
    if (formData.smartSensors) addons += 15000;
    if (formData.digitalTwin) addons += 25000;
    if (formData.ecoConcrete) addons += 30000;

    const total = base * multiplier + addons;
    return 'LKR ' + total.toLocaleString();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="quote-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            id="quote-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#020617]/80 backdrop-blur-md"
          />

          <motion.div
            id="quote-modal-content"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-2xl bg-[#020B0B] border border-white/10 rounded-none shadow-2xl overflow-hidden z-10"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#041212]">
              <div className="flex items-center space-x-2">
                <div className="w-2.5 h-2.5 bg-teal-500 rounded-none animate-pulse" />
                <h3 className="font-sans font-black text-sm text-white uppercase tracking-widest">
                  Request a Design Quote
                </h3>
              </div>
              <button
                onClick={onClose}
                className="text-slate-400 hover:text-white p-1 hover:bg-white/5 rounded-none transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[75vh] overflow-y-auto p-6">
              {!isSuccess ? (
                <form id="quote-request-form" onSubmit={handleSubmit} className="space-y-6">
                  <div className="p-4 rounded-none bg-teal-500/10 border border-teal-500/20 flex items-start space-x-3">
                    <ShieldAlert className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-300 leading-relaxed font-sans text-left">
                      Our Lead Designers will compile a customized design brief and estimation model tailored for your plot of land and required square footage.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Kasun Silva"
                        className="w-full bg-[#041212] border border-white/10 rounded-none px-4 py-2.5 text-white text-sm focus:outline-none focus:border-teal-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. kasun@email.com"
                        className="w-full bg-[#041212] border border-white/10 rounded-none px-4 py-2.5 text-white text-sm focus:outline-none focus:border-teal-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                        Project Location *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="e.g. Nugegoda, Colombo"
                        className="w-full bg-[#041212] border border-white/10 rounded-none px-4 py-2.5 text-white text-sm focus:outline-none focus:border-teal-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                        Phone Contact
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. +94 77 123 4567"
                        className="w-full bg-[#041212] border border-white/10 rounded-none px-4 py-2.5 text-white text-sm focus:outline-none focus:border-teal-500 transition-colors"
                      />
                    </div>
                  </div>

                  <hr className="border-white/10" />

                  <div className="space-y-4">
                    <h4 className="text-xs font-sans font-bold text-white uppercase tracking-widest flex items-center space-x-1.5 text-left">
                      <Building className="w-4 h-4 text-teal-500" />
                      <span>Project Specifications</span>
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-left">
                      <div className="col-span-1 md:col-span-3">
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                          Required Service Package
                        </label>
                        <select
                          value={formData.projectType}
                          onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                          className="w-full bg-[#041212] border border-white/10 rounded-none px-3 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-teal-500 transition-colors"
                        >
                          <option value="house-design">Custom House Design & Architecture</option>
                          <option value="floor-plan">2D Floor Planning & Layout</option>
                          <option value="full-package">Full Package (Design + 3D + BOQ)</option>
                          <option value="costing">Only BOQ & Structural Costing</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                          Land Size
                        </label>
                        <select
                          value={formData.scale}
                          onChange={(e) => setFormData({ ...formData, scale: e.target.value })}
                          className="w-full bg-[#041212] border border-white/10 rounded-none px-3 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-teal-500 transition-colors"
                        >
                          <option value="medium">10 - 20 Perches</option>
                          <option value="small">&lt; 10 Perches (Compact)</option>
                          <option value="large">20 - 40 Perches</option>
                          <option value="mega">&gt; 40 Perches (Large Estate)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                          Target Timeline
                        </label>
                        <select
                          value={formData.timeline}
                          onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                          className="w-full bg-[#041212] border border-white/10 rounded-none px-3 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-teal-500 transition-colors"
                        >
                          <option value="immediate">Immediately</option>
                          <option value="3-6m">In 3-6 Months</option>
                          <option value="6-12m">Future Planning</option>
                        </select>
                      </div>

                      <div className="rounded-none bg-[#041212] p-2.5 border border-white/5 flex flex-col justify-center items-center text-center">
                        <span className="text-[10px] text-slate-500 uppercase tracking-widest font-sans font-bold">Estimated Design Fees</span>
                        <span className="text-xs text-teal-400 font-mono font-bold mt-1">{calculateEstimate()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 text-left">
                    <h4 className="text-xs font-sans font-bold text-white uppercase tracking-widest flex items-center space-x-1.5">
                      <Cpu className="w-4 h-4 text-cyan-400" />
                      <span>Optional Extras</span>
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <label className="flex items-center space-x-3 p-3 bg-[#041212] border border-white/5 rounded-none hover:border-white/15 cursor-pointer transition-all">
                        <input
                          type="checkbox"
                          checked={formData.smartSensors}
                          onChange={(e) => setFormData({ ...formData, smartSensors: e.target.checked })}
                          className="rounded-none text-teal-500 focus:ring-teal-500/20 bg-slate-900 border-slate-700 h-4 w-4"
                        />
                        <div className="flex flex-col">
                          <span className="text-xs font-semibold text-slate-200">2D Layout Approval</span>
                          <span className="text-[10px] text-slate-500">Council prep</span>
                        </div>
                      </label>

                      <label className="flex items-center space-x-3 p-3 bg-[#041212] border border-white/5 rounded-none hover:border-white/15 cursor-pointer transition-all">
                        <input
                          type="checkbox"
                          checked={formData.digitalTwin}
                          onChange={(e) => setFormData({ ...formData, digitalTwin: e.target.checked })}
                          className="rounded-none text-teal-500 focus:ring-teal-500/20 bg-slate-900 border-slate-700 h-4 w-4"
                        />
                        <div className="flex flex-col">
                          <span className="text-xs font-semibold text-slate-200">3D Renderings</span>
                          <span className="text-[10px] text-slate-500">High-res exterior</span>
                        </div>
                      </label>

                      <label className="flex items-center space-x-3 p-3 bg-[#041212] border border-white/5 rounded-none hover:border-white/15 cursor-pointer transition-all">
                        <input
                          type="checkbox"
                          checked={formData.ecoConcrete}
                          onChange={(e) => setFormData({ ...formData, ecoConcrete: e.target.checked })}
                          className="rounded-none text-teal-500 focus:ring-teal-500/20 bg-slate-900 border-slate-700 h-4 w-4"
                        />
                        <div className="flex flex-col">
                          <span className="text-xs font-semibold text-slate-200">Interior Vibe Check</span>
                          <span className="text-[10px] text-slate-500">Moodboard & lighting</span>
                        </div>
                      </label>
                    </div>
                  </div>

                  <div className="text-left">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                      Tell us about your dream home...
                    </label>
                    <textarea
                      rows={3}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Number of bedrooms, aesthetic style (tropical, modern, minimalist), specific challenges..."
                      className="w-full bg-[#041212] border border-white/10 rounded-none px-4 py-2.5 text-white text-sm focus:outline-none focus:border-teal-500 transition-colors resize-none font-sans"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-none shadow-none flex items-center justify-center space-x-2 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed border-none"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-slate-100 border-t-transparent rounded-full animate-spin" />
                          <span>Generating Draft Model...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Design Inquiry</span>
                          <Send className="w-4 h-4 ml-1" />
                        </>
                      )}
                    </button>
                    <p className="text-center text-[11px] text-slate-500 mt-2">
                      A designer will reach out within 24 hours to schedule a free consultation.
                    </p>
                  </div>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 flex flex-col items-center text-center space-y-4"
                >
                  <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-none flex items-center justify-center animate-bounce">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-sans font-black text-xl text-white uppercase tracking-wider">Inquiry Sent Successfully</h4>
                    <p className="text-xs text-slate-450">Design Brief Code: <span className="font-mono text-teal-400 font-semibold uppercase">TN-{Math.floor(1000 + Math.random() * 9000)}</span></p>
                  </div>
                  <div className="max-w-md p-4 rounded-none bg-[#010606] border border-white/10 text-left space-y-2 text-xs text-slate-300">
                    <p><strong>Package Interest:</strong> {formData.projectType}</p>
                    <p><strong>Primary Contact:</strong> {formData.name}</p>
                    <p><strong>Estimated Fees:</strong> {calculateEstimate()}</p>
                    <p className="border-t border-white/5 pt-2 text-[11px] text-slate-500 leading-relaxed">
                      Thank you! One of our lead architectural designers will contact you shortly to begin drafting your dream home concepts.
                    </p>
                  </div>
                  <button
                    onClick={resetForm}
                    className="px-6 py-3 bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-none text-xs uppercase tracking-widest transition-colors cursor-pointer border-none"
                  >
                    Return to Designs
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
