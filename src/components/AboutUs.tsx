import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, HardHat, Award, Milestone, Calendar, ArrowRight, User } from 'lucide-react';
import { TEAM_MEMBERS, MILESTONES } from '../data';

export default function AboutUs() {
  const [selectedMilestoneYear, setSelectedMilestoneYear] = useState<string>('2026');

  const activeMilestone = MILESTONES.find((m) => m.year === selectedMilestoneYear) || MILESTONES[MILESTONES.length - 1];

  const corePillars = [
    {
      icon: <HardHat className="w-5 h-5 text-teal-500" />,
      title: 'Personalized House Designs',
      description: "We don't believe in cookie-cutter homes. Every floor plan and 3D elevation is tailored to your specific family needs and block size."
    },
    {
      icon: <Award className="w-5 h-5 text-cyan-400" />,
      title: 'Detailed BOQ & Costing',
      description: 'Avoid construction nightmares. We provide hyper-accurate Bills of Quantities so you know exactly what your build will cost before you start.'
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-emerald-500" />,
      title: 'High-Quality 3D Rendering',
      description: 'See your future home in stunning 4K detail. We offer realistic day and night renders so you can confidently approve designs and colors.'
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#041212] border-t border-b border-white/5 relative overflow-hidden">
      {/* Mesh glowing background blobs */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-sky-950/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 space-y-24 relative z-10">
        
        {/* Core Layout of Intro Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6 text-left">
            <span className="inline-block px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[10px] font-bold uppercase tracking-[0.2em]">
              Our Startup Journey
            </span>
            <h3 className="font-sans font-black text-3xl sm:text-4xl text-white tracking-tight leading-none">
              Designing Sri Lanka's Modern Homes.
            </h3>
            <p className="font-sans text-xs text-slate-400 leading-relaxed">
              Titan Engineering was born from a unified vision: to make high-quality, customized house designs accessible to everyone. We work directly with homeowners to draft precise 2D plans, 3D elevations, and accurate construction estimates.
            </p>

            <div className="space-y-4 pt-4">
              <h4 className="text-xs font-sans font-bold uppercase tracking-widest text-slate-500 text-left">
                Our Core Pillars
              </h4>
              <div className="space-y-3">
                {corePillars.map((pillar, idx) => (
                  <div key={idx} className="flex gap-4 p-4 rounded-none bg-[#020B0B] border border-white/10 text-left">
                    <div className="flex-shrink-0 mt-0.5">{pillar.icon}</div>
                    <div className="space-y-1">
                      <h5 className="font-sans font-bold text-slate-200 text-sm">{pillar.title}</h5>
                      <p className="font-sans text-xs text-slate-400 leading-normal">{pillar.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-8">
            {/* Elegant Milestones Timeline Visual */}
            <div className="bg-[#020B0B] border border-white/10 rounded-none p-6 space-y-6">
              <div className="text-left border-b border-white/10 pb-4">
                <span className="text-[9px] font-sans font-bold text-teal-400 uppercase tracking-widest leading-none">
                  DECADAL CHRONICLE
                </span>
                <h4 className="font-sans font-bold text-sm text-slate-200 mt-1 flex items-center">
                  <Milestone className="w-4 h-4 mr-1.5 text-cyan-400 animate-pulse" />
                  <span>Interactive Corporate Lifeline</span>
                </h4>
              </div>

              {/* Milestones Horizontal Selection node line */}
              <div className="relative flex items-center justify-between py-4 max-w-sm mx-auto">
                <div className="absolute left-0 right-0 h-[2px] bg-white/10 z-0" />
                {MILESTONES.map((milestone) => {
                  const isSelected = selectedMilestoneYear === milestone.year;
                  return (
                    <button
                      key={milestone.year}
                      id={`milestone-node-${milestone.year}`}
                      onClick={() => setSelectedMilestoneYear(milestone.year)}
                      className="relative z-10 focus:outline-none cursor-pointer flex flex-col items-center animate-none"
                    >
                      <div className={`w-8 h-8 rounded-none border flex items-center justify-center transition-all ${
                        isSelected
                          ? 'bg-teal-500 text-white border-teal-500 font-black scale-110'
                          : 'bg-slate-950 text-slate-400 border-white/10 hover:border-slate-500 font-bold'
                      }`}>
                        <span className="text-[10px] uppercase">{milestone.year.slice(2)}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Milestone Details visual drawer wrapper */}
              <div className="min-h-[140px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMilestone.year}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-3 text-left bg-[#041212] p-4 border border-white/5 rounded-none"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-sans text-[10px] text-teal-400 font-bold tracking-widest uppercase">
                        Fiscal Year {activeMilestone.year}
                      </span>
                      {activeMilestone.badge && (
                        <span className="text-[8.5px] uppercase font-bold tracking-widest px-2 py-0.5 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-none">
                          {activeMilestone.badge}
                        </span>
                      )}
                    </div>
                    <h5 className="font-sans font-bold text-white text-sm">
                      {activeMilestone.title}
                    </h5>
                    <p className="font-sans text-xs text-slate-450 leading-normal">
                      {activeMilestone.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Live Callout about technical certifications */}
            <div className="p-4 rounded-none bg-teal-500/10 border border-teal-500/30 flex items-center justify-between text-left">
              <div>
                <p className="text-[10px] uppercase font-bold text-teal-400 tracking-widest">Council Approval Ready</p>
                <p className="text-xs text-slate-300 mt-1 pr-6 leading-relaxed">Our design dossiers and 2D floor plans are specifically formatted to meet strict local municipal council regulations across Sri Lanka.</p>
              </div>
              <ArrowRight className="w-5 h-5 text-teal-400 flex-shrink-0 animate-pulse" />
            </div>
          </div>
        </div>

        {/* Corporate Leadership Segment */}
        <div id="corporate-leadership" className="space-y-10 pt-12 border-t border-white/10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="font-sans text-[9px] tracking-widest font-bold text-slate-500 uppercase">
              OUR TEAM
            </span>
            <h4 className="font-sans font-black text-2xl sm:text-3xl text-white tracking-tight">
              Designers & Estimators
            </h4>
          </div>

          <div id="directors-grid" className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member, idx) => (
              <div
                key={idx}
                id={`leader-${idx}`}
                className="bg-white/5 border border-white/10 rounded-none overflow-hidden hover:border-teal-500/50 hover:bg-white/10 transition-all duration-300 group flex flex-col"
              >
                {/* Professional Portrait with Grayscale to Color hover effect */}
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-900 border-b border-white/10">
                  <img
                    src={member.imageUrl}
                    alt={member.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020B0B] via-transparent to-transparent opacity-90" />
                </div>

                <div className="p-6 flex flex-col flex-grow text-left">
                  <div className="space-y-1 mb-4 border-b border-white/10 pb-4">
                    <h5 className="font-sans font-black text-white text-lg group-hover:text-teal-400 transition-colors tracking-tight">
                      {member.name}
                    </h5>
                    <p className="font-sans text-[10px] text-teal-500 uppercase tracking-widest font-bold">
                      {member.role}
                    </p>
                  </div>

                  <p className="font-sans text-sm text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
                    {member.bio}
                  </p>

                  <div className="mt-auto pt-6 flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-none bg-white/5 flex items-center justify-center border border-white/10 hover:bg-teal-500 hover:text-white hover:border-teal-500 cursor-pointer text-slate-400 transition-colors">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
