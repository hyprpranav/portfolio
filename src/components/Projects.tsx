import React, { useState, useRef } from 'react';
import { Search, ChevronLeft, ChevronRight, Sparkles, Compass } from 'lucide-react';
import { motion } from 'framer-motion';
import { projectsData, Project } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { ProjectDetails } from './ProjectDetails';

interface LabEnvironment {
  id: string;
  name: string;
  subtitle: string;
  matchCategories: string[];
  accentGlow: string;
}

const labEnvironments: LabEnvironment[] = [
  {
    id: 'all',
    name: 'All Forest Labs',
    subtitle: 'Complete interdisciplinary archive of embedded hardware, IoT, simulation & web builds.',
    matchCategories: [],
    accentGlow: 'rgba(196, 248, 62, 0.08)',
  },
  {
    id: 'iot',
    name: 'IoT Solutions',
    subtitle: 'Connected telemetry nodes, agricultural biogas sensing, and smart facility access monitors.',
    matchCategories: ['IoT'],
    accentGlow: 'rgba(34, 197, 94, 0.09)',
  },
  {
    id: 'embedded',
    name: 'Embedded Systems',
    subtitle: 'Microcontroller firmware, analog op-amp wearables, and assistive edge sensing.',
    matchCategories: ['Embedded Systems'],
    accentGlow: 'rgba(16, 185, 129, 0.09)',
  },
  {
    id: 'vlsi-sim',
    name: 'Simulation & VLSI/RF',
    subtitle: 'ANSYS HFSS 5.8 GHz RF patch antennas, MATLAB/Simulink EV models, and algorithmic studies.',
    matchCategories: ['Engineering Simulation'],
    accentGlow: 'rgba(163, 230, 53, 0.08)',
  },
  {
    id: 'hardware',
    name: 'Hardware Research',
    subtitle: 'Neonatal healthcare devices, colorimetric H₂S dosimetry, and solid-state EV battery isolation.',
    matchCategories: ['Healthcare Technology', 'EV Technology'],
    accentGlow: 'rgba(52, 211, 153, 0.09)',
  },
  {
    id: 'software',
    name: 'Software Development',
    subtitle: 'Responsive web dashboards, occupational safety portals, and digital management systems.',
    matchCategories: ['Web Development'],
    accentGlow: 'rgba(196, 248, 62, 0.07)',
  },
  {
    id: 'sustainability',
    name: 'Sustainability & Safety',
    subtitle: 'Biogas monitoring, grid conductor failure detection, electric fence safety, and hazard telemetry.',
    matchCategories: ['Safety Systems', 'EV Technology'],
    accentGlow: 'rgba(132, 204, 22, 0.1)',
  },
];

export const Projects: React.FC = () => {
  const [activeLabId, setActiveLabId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const sliderRef = useRef<HTMLDivElement>(null);

  const activeLab = labEnvironments.find((l) => l.id === activeLabId) || labEnvironments[0];
  const featuredProjects = projectsData.filter((p) => p.featured);

  const filteredProjects = projectsData.filter((project) => {
    const matchesLab =
      activeLab.id === 'all' ||
      activeLab.matchCategories.some((cat) =>
        project.category.toLowerCase().includes(cat.toLowerCase())
      ) ||
      (activeLab.id === 'sustainability' && project.id === 'gobardhan');

    const matchesSearch =
      searchQuery.trim() === '' ||
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.technologies.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesLab && matchesSearch;
  });

  const scrollSlider = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const scrollAmount = sliderRef.current.clientWidth * 0.8;
      sliderRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="projects" className="relative py-28 overflow-hidden">
      {/* Dynamic Lab Environment Atmospheric Glow */}
      <div
        className="absolute inset-0 transition-all duration-700 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 75% 50% at 50% 25%, ${activeLab.accentGlow} 0%, transparent 75%)`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-6 border-b border-[#c4f83e]/15"
        >
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#c4f83e] font-semibold block mb-2">
              04 // Technology Laboratories
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Project <span className="text-[#c4f83e] italic">Exploration</span>
            </h2>
            <p className="mt-2 text-[#c5dccb]/85 text-sm sm:text-base max-w-xl">
              Step into specialized engineering laboratories across IoT, Embedded Systems, Hardware Research, RF Simulation, and Sustainability.
            </p>
          </div>
          <div className="mt-4 md:mt-0 font-mono text-xs text-[#c4f83e] bg-[#0a2213]/85 border border-[#c4f83e]/30 px-4 py-2 rounded-full self-start md:self-auto">
            {projectsData.length} DOCUMENTED BUILDS
          </div>
        </motion.div>

        {/* 1. Featured Prototypes Discovery Track */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2.5">
              <Sparkles className="w-4 h-4 text-[#c4f83e]" />
              <h3 className="text-xs sm:text-sm font-mono uppercase tracking-widest text-white font-bold">
                Flagship Prototypes
              </h3>
            </div>

            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => scrollSlider('left')}
                className="p-2.5 rounded-xl forest-glass text-[#e2efe5] hover:text-[#c4f83e] hover:border-[#c4f83e]/50 transition-colors"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollSlider('right')}
                className="p-2.5 rounded-xl forest-glass text-[#e2efe5] hover:text-[#c4f83e] hover:border-[#c4f83e]/50 transition-colors"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={sliderRef}
            className="flex space-x-6 overflow-x-auto pb-4 no-scrollbar snap-x snap-mandatory scroll-smooth"
            tabIndex={0}
            role="region"
            aria-label="Featured projects carousel"
          >
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="w-[300px] sm:w-[390px] md:w-[440px] flex-shrink-0 snap-start"
              >
                <ProjectCard
                  project={project}
                  onSelect={setSelectedProject}
                  featured={true}
                />
              </div>
            ))}
          </div>
        </div>

        {/* 2. Laboratory Environment Selector & Archive */}
        <div className="pt-10 border-t border-white/10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            <div className="flex items-center space-x-2.5">
              <Compass className="w-5 h-5 text-[#c4f83e]" />
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  {activeLab.name} ({filteredProjects.length})
                </h3>
                <p className="text-xs text-[#9fc1a9]">{activeLab.subtitle}</p>
              </div>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9fc1a9]" />
              <input
                type="text"
                placeholder="Search projects, ESP32, ANSYS..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs font-mono bg-[#07160d]/90 border border-[#c4f83e]/20 text-white placeholder:text-[#749e82] focus:border-[#c4f83e] focus:outline-none"
              />
            </div>
          </div>

          {/* Lab Environment Tabs */}
          <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label="Laboratory environment filters">
            {labEnvironments.map((lab) => {
              const isActive = activeLabId === lab.id;
              return (
                <button
                  key={lab.id}
                  type="button"
                  onClick={() => setActiveLabId(lab.id)}
                  className={`px-4 py-2 rounded-full text-xs font-mono transition-all border ${
                    isActive
                      ? 'bg-[#c4f83e] text-[#040b06] border-[#c4f83e] font-bold shadow-lime-glow'
                      : 'bg-[#0a1d11]/80 text-[#c5dccb] border-white/10 hover:border-[#c4f83e]/40 hover:text-white'
                  }`}
                >
                  {lab.name}
                </button>
              );
            })}
          </div>

          {/* Filtered Lab Grid */}
          {filteredProjects.length === 0 ? (
            <div className="text-center py-16 forest-glass rounded-3xl border-dashed border-[#c4f83e]/25">
              <p className="text-sm font-mono text-[#c5dccb]">
                No projects matched your search query in this laboratory.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveLabId('all');
                  setSearchQuery('');
                }}
                className="mt-3 text-xs font-mono text-[#c4f83e] hover:underline underline-offset-4"
              >
                Return to All Forest Labs
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                  featured={false}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Project Detail Modal */}
      <ProjectDetails
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
