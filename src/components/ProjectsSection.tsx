import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Calendar, Layers, ChevronRight, BarChart3, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROJECTS, STATS, CLIENT_LOGOS } from '../data';
import { Project } from '../types';

interface ProjectsSectionProps {
  onOpenQuote: (initialType?: string) => void;
  limit?: number;
}

export default function ProjectsSection({ onOpenQuote, limit }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  const categories = ['all', 'Structural', 'Smart Infrastructure', 'Environmental'];

  const filteredProjects = PROJECTS.filter(
    (project) => selectedCategory === 'all' || project.category === selectedCategory
  );

  const displayProjects = limit ? filteredProjects.slice(0, limit) : filteredProjects;

  return (
    <section id="projects" className="py-24 bg-[#020B0B] border-t border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 space-y-24">
        
        {/* Projects Title Block */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="text-left space-y-4 max-w-2xl">
            <span className="inline-block px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[10px] font-bold uppercase tracking-[0.2em]">
              Recent Works
            </span>
            <h3 className="font-sans font-black text-3xl sm:text-4xl text-white tracking-tight">
              Our Completed Design Projects
            </h3>
            <p className="font-sans text-xs text-slate-400 leading-relaxed">
              We specialize in modern house designs tailored to Sri Lankan climates. From compact single-story eco-homes to luxurious two-story modern villas, our designs match your lifestyle.
            </p>
          </div>

          {/* Filter Categories for Projects */}
          <div id="project-filter-tabs" className="flex flex-wrap gap-1 bg-white/5 p-1.5 border border-white/10 rounded-none">
            {['all', 'Residential', '3D Design', 'BOQ'].map((cat) => (
              <button
                key={cat}
                id={`project-tab-${cat}`}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-none text-[10px] uppercase font-bold tracking-widest transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-teal-500 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat === 'all' ? 'All Portfolios' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid Section */}
        <div id="projects-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {displayProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                id={`project-card-${project.id}`}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                onMouseEnter={() => setHoveredProjectId(project.id)}
                onMouseLeave={() => setHoveredProjectId(null)}
                className="bg-[#041212]/70 border border-white/5 hover:border-white/15 rounded-none overflow-hidden shadow-lg hover:shadow-black/60 flex flex-col group h-full relative"
              >
                {/* Visual Image container */}
                <div className="relative aspect-[3/2] overflow-hidden bg-slate-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-750 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/0 to-transparent" />

                  {/* Top-aligned Badges */}
                  <div className="absolute top-4 left-4 flex gap-1.5">
                    <span className="px-2.5 py-1 bg-[#041212]/95 border border-white/10 rounded-none font-sans text-[9px] text-white uppercase tracking-widest font-semibold flex items-center">
                      <MapPin className="w-2.5 h-2.5 mr-1 text-teal-500 animate-pulse" />
                      <span>{project.location}</span>
                    </span>
                    <span className={`px-2.5 py-1 rounded-none font-sans text-[9px] uppercase tracking-widest font-semibold ${
                      project.status === 'Completed'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                        : project.status === 'Commissioning'
                        ? 'bg-sky-500/10 text-sky-400 border border-sky-450/30'
                        : 'bg-teal-500/10 text-teal-400 border border-teal-400/30'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Info block */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2 text-left">
                    <p className="text-[10px] font-sans text-teal-500 uppercase tracking-widest leading-none font-bold">
                      {project.category}
                    </p>
                    <h4 className="font-sans font-bold text-base text-white group-hover:text-teal-500 transition-colors">
                      {project.title}
                    </h4>
                    <p className="font-sans text-xs text-slate-400 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Smart Integrations Overlay overlay inside the card body */}
                  {project.smartIntegrations && (
                    <div className="space-y-1.5 pt-3 border-t border-white/10 text-left">
                      <p className="text-[9px] uppercase tracking-wider font-bold text-slate-500">Embedded Tech:</p>
                      <div className="flex flex-wrap gap-1">
                        {project.smartIntegrations.map((smartStr, smIdx) => (
                          <span
                            key={smIdx}
                            className="bg-white/5 px-2 py-0.5 rounded-none text-[8.5px] font-mono text-[#38bdf8] font-semibold border border-white/5"
                          >
                            {smartStr}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Highlights section hidden by default, sliding on hover */}
                  <div className="pt-2 text-left space-y-1">
                    <p className="text-[9px] uppercase tracking-wider font-bold text-slate-500">Field Metrics:</p>
                    <ul className="space-y-1">
                      {project.highlights.slice(0, 2).map((highlight, hIdx) => (
                        <li key={hIdx} className="text-[10.5px] text-slate-450 flex items-start space-x-1.5 leading-tight">
                          <span className="text-teal-500 font-bold">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {limit && filteredProjects.length > limit && (
          <div className="text-center pt-8">
            <Link to="/projects" className="inline-flex items-center px-6 py-3 bg-white/5 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-widest border border-white/10 transition-colors">
              <span>View All Projects</span>
              <ChevronRight className="w-4 h-4 ml-2 text-teal-500" />
            </Link>
          </div>
        )}

        {/* Counter Trust Metrics Banner block */}
        <hr className="border-white/10" />
        
        <div id="trust-indicator-banner" className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="font-sans text-[9px] tracking-widest font-bold text-slate-500 uppercase">
              CLIENT TRUST
            </span>
            <h4 className="font-sans font-bold text-xl text-[#f1f5f9] tracking-tight">
              A Reputed Home Design Partner
            </h4>
          </div>

          {/* Stats count up blocks */}
          <div id="stats-grid" className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((stat, statIdx) => (
              <motion.div
                key={stat.id}
                id={stat.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: statIdx * 0.1 }}
                className="bg-[#041212]/70 border border-white/5 p-6 rounded-none text-center space-y-3 hover:border-white/15 transition-all"
              >
                <p className="font-sans font-black text-3xl sm:text-4xl text-white">
                  {stat.value}
                </p>
                <div className="w-8 h-[2px] bg-teal-500 mx-auto" />
                <p className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#94a3b8] leading-normal pt-1">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Client Logos ticker / grid */}
          <div className="pt-8 text-center space-y-6">
            <p className="font-sans text-[9px] tracking-widest font-bold text-slate-500 uppercase">
              TRUSTED BY FAMILIES & BUILDERS ISLAND-WIDE
            </p>

            <div
              id="partner-logos-grid"
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center justify-center max-w-5xl mx-auto"
            >
              {CLIENT_LOGOS.map((logo, logoIdx) => (
                <div
                  key={logoIdx}
                  id={`logo-${logoIdx}`}
                  className="bg-transparent hover:bg-[#041212] border border-white/5 hover:border-white/15 rounded-none p-3.5 py-4 flex items-center justify-center text-center group transition-all"
                  title={logo.name}
                >
                  <span className="text-xs font-mono font-bold tracking-widest uppercase text-slate-500 group-hover:text-teal-500 transition-colors select-none">
                    {logo.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
