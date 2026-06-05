import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquareQuote, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', project: '', review: '', rating: 5 });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setIsReviewOpen(false);
      setFormData({ name: '', project: '', review: '', rating: 5 });
    }, 2000);
  };

  return (
    <section id="testimonials" className="py-24 bg-[#010606] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div className="text-left space-y-4 max-w-2xl">
            <span className="inline-block px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[10px] font-bold uppercase tracking-[0.2em]">
              Client Feedback
            </span>
            <h3 className="font-sans font-black text-3xl sm:text-4xl text-white tracking-tight">
              Project Reviews
            </h3>
            <p className="font-sans text-xs text-slate-400 leading-relaxed">
              Read what our clients have to say about our architectural designs, BOQ estimates, and professional services.
            </p>
          </div>
          <button
            onClick={() => setIsReviewOpen(!isReviewOpen)}
            className="px-6 py-3 bg-teal-500 hover:bg-teal-600 text-white font-bold text-xs uppercase tracking-widest transition-colors flex items-center space-x-2 border-none cursor-pointer"
          >
            <MessageSquareQuote className="w-4 h-4" />
            <span>Leave a Review</span>
          </button>
        </div>

        <AnimatePresence>
          {isReviewOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-12"
            >
              <div className="bg-[#041212] border border-white/10 p-6 max-w-2xl mx-auto">
                {!isSubmitted ? (
                  <form onSubmit={handleSubmit} className="space-y-4 text-left">
                    <h4 className="text-white font-bold mb-4 font-sans uppercase tracking-widest text-sm text-center">Share Your Experience</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Your Name</label>
                        <input
                          type="text" required
                          value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className="w-full bg-[#020B0B] border border-white/10 px-4 py-2.5 text-white text-sm focus:outline-none focus:border-teal-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Project Name</label>
                        <input
                          type="text" required
                          value={formData.project} onChange={(e) => setFormData({...formData, project: e.target.value})}
                          className="w-full bg-[#020B0B] border border-white/10 px-4 py-2.5 text-white text-sm focus:outline-none focus:border-teal-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Rating</label>
                      <div className="flex space-x-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setFormData({...formData, rating: star})}
                            className="bg-transparent border-none cursor-pointer p-0"
                          >
                            <Star className={`w-6 h-6 ${formData.rating >= star ? 'text-yellow-400 fill-yellow-400' : 'text-slate-600'}`} />
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Your Review</label>
                      <textarea
                        required rows={3}
                        value={formData.review} onChange={(e) => setFormData({...formData, review: e.target.value})}
                        className="w-full bg-[#020B0B] border border-white/10 px-4 py-2.5 text-white text-sm focus:outline-none focus:border-teal-500 resize-none"
                      />
                    </div>
                    <button type="submit" className="w-full py-3 bg-teal-500 hover:bg-teal-600 text-white font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer border-none">
                      Submit Review
                    </button>
                  </form>
                ) : (
                  <div className="py-8 flex flex-col items-center justify-center text-center space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-teal-500" />
                    <p className="text-white font-bold text-lg uppercase tracking-widest">Review Submitted</p>
                    <p className="text-slate-400 text-sm">Thank you for your valuable feedback, {formData.name}!</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-[#041212] border border-white/5 p-6 flex flex-col justify-between text-left group hover:border-teal-500/30 transition-colors">
              <div>
                <div className="flex space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm italic leading-relaxed mb-6 font-sans">
                  "{t.quote}"
                </p>
              </div>
              <div className="pt-4 border-t border-white/5">
                <p className="text-white font-bold text-sm tracking-wide">{t.author}</p>
                <p className="text-[10px] text-teal-400 uppercase tracking-widest mt-1">{t.role} - {t.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
