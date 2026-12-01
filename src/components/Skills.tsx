import React, { useState } from 'react';
import { Cpu, Wifi, Layers, Wrench, Code2, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillCategories } from '../data/skills';

interface TechDomain {
  id: string;
  label: string;
  shortLabel: string;
  tagline: string;
  description: string;
  icon: React.ReactNode;
  skillNames: string[];
  protocols: string[];
}

export const Skills: React.FC = () => {
  const allSkills = skillCategories.flatMap((c) => c.skills);
  const findSkill = (name: string) =>
    allSkills.find((s) => s.name.toLowerCase() === name.toLowerCase());

  const domains: TechDomain[] = [
    {
      id: 'electronics',
      label: 'Electronics',
      shortLabel: 'ELEC',
      tagline: 'Analog Conditioning & Sensor Front-Ends',
      description:
        'Circuit analysis, IC 741 operational amplifier signal conditioning, precision voltage dividers, ADC sampling, and sensor interfacing.',
      icon: <Sparkles className="w-5 h-5" />,
      skillNames: ['Sensor Interfacing', 'Data Acquisition', 'ANSYS', 'Arduino'],
      protocols: ['Analog Signal Conditioning', 'Op-Amp Filters', '5.8 GHz Microstrip RF'],
    },
    {
      id: 'iot',
      label: 'IoT',
      shortLabel: 'IoT',
      tagline: 'Connected Edge Telemetry & Cloud Dashboards',
      description:
        'End-to-end Internet of Things architectures connecting field sensors and ESP32 nodes to Firebase and live web monitoring dashboards.',
      icon: <Wifi className="w-5 h-5" />,
      skillNames: ['ESP32', 'IoT Systems', 'UART', 'I²C', 'SPI', 'RS-485'],
      protocols: ['Wi-Fi / BLE', 'MQTT / HTTP', 'Firebase Realtime Telemetry'],
    },
    {
      id: 'vlsi',
      label: 'VLSI',
      shortLabel: 'VLSI',
      tagline: 'Digital Hardware Description & FPGA Synthesis',
      description:
        'Digital circuit modeling, synthesis workflows, and electromagnetic / computational verification tools.',
      icon: <Layers className="w-5 h-5" />,
      skillNames: ['Vivado', 'ANSYS', 'MATLAB'],
      protocols: ['FPGA Synthesis', 'Hardware Description', 'S-Parameter Modeling'],
    },
    {
      id: 'hardware',
      label: 'Hardware Development',
      shortLabel: 'HW',
      tagline: 'Rapid Prototyping, CAD Enclosures & Industrial Buses',
      description:
        'Translating schematics into functional hardware prototypes with mechanical 3D enclosures and industrial communication buses.',
      icon: <Wrench className="w-5 h-5" />,
      skillNames: ['ESP32', 'Arduino', 'SolidWorks', 'Blender', 'RS-485', 'Arduino IDE'],
      protocols: ['Rapid Prototyping', '3D Enclosure CAD', 'MOSFET Isolation Switching'],
    },
    {
      id: 'software',
      label: 'Software Development',
      shortLabel: 'SW',
      tagline: 'Responsive Event Platforms & Engineering UIs',
      description:
        'Designing and shipping responsive web applications, competition portals, and interactive dashboards with clean version control.',
      icon: <Code2 className="w-5 h-5" />,
      skillNames: ['HTML', 'CSS', 'JavaScript', 'Java', 'Git', 'GitHub', 'Visual Studio Code', 'Canva'],
      protocols: ['Responsive Frontend UI', 'Git Workflows', 'Interactive Dashboards'],
    },
    {
      id: 'ai-embedded',
      label: 'AI & Embedded Systems',
      shortLabel: 'AI+EMB',
      tagline: 'Firmware Intelligence & Algorithmic Simulation',
      description:
        'Low-level C / Embedded C firmware paired with Python data analysis, colorimetric image evaluation, and MATLAB modeling.',
      icon: <Cpu className="w-5 h-5" />,
      skillNames: ['C', 'Embedded C', 'Python', 'MATLAB', 'Google Colab', 'ESP32'],
      protocols: ['Register-Level Firmware', 'Colorimetric Image Analysis', 'EV Drive-Cycle Sim'],
    },
  ];

  const [activeId, setActiveId] = useState<string>(domains[0].id);
  const activeDomain = domains.find((d) => d.id === activeId) || domains[0];

  return (
    <section id="skills" className="relative py-28 overflow-hidden">
      {/* Subtle Canopy Circuit Grid */}
      <div className="absolute inset-0 bg-canopy-grid opacity-70 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#c4f83e]/15"
        >
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#c4f83e] font-semibold block mb-2">
              03 // Technical Expertise Explorer
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Interactive <span className="text-[#c4f83e] italic">Tech Canopy</span>
            </h2>
          </div>
          <p className="mt-3 md:mt-0 text-xs sm:text-sm text-[#9fc1a9] max-w-md">
            Select any engineering discipline node to inspect the verified microcontrollers, buses, simulation suites, and software stack behind my builds.
          </p>
        </motion.div>

        {/* Interactive Exploration Split: Orbital Ring + Active Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Interactive Orbital Botanical Circuit Selector */}
          <div className="lg:col-span-5 flex flex-col items-center">
            {/* Desktop / Tablet Circular Constellation */}
            <div className="relative w-[310px] h-[310px] sm:w-[370px] sm:h-[370px] flex items-center justify-center">
              {/* Outer Concentric Rings */}
              <div className="absolute inset-4 rounded-full border border-dashed border-[#c4f83e]/25 animate-[spin_45s_linear_infinite]" />
              <div className="absolute inset-12 rounded-full border border-emerald-500/20" />
              <div
                className="absolute inset-16 rounded-full blur-2xl opacity-25 pointer-events-none"
                style={{ background: 'radial-gradient(circle, #c4f83e 0%, transparent 70%)' }}
              />

              {/* Central Core Hub */}
              <div className="relative z-10 w-32 h-32 sm:w-36 sm:h-36 rounded-full forest-glass-bright flex flex-col items-center justify-center text-center p-3 shadow-lime-glow">
                <span className="text-[#c4f83e] mb-1">{activeDomain.icon}</span>
                <span className="font-display font-bold text-xs sm:text-sm text-white leading-tight">
                  {activeDomain.label}
                </span>
                <span className="text-[10px] font-mono text-emerald-300 mt-1">
                  {activeDomain.skillNames.length} TOOLS
                </span>
              </div>

              {/* 6 Orbital Domain Nodes */}
              {domains.map((domain, idx) => {
                const angle = (idx / domains.length) * Math.PI * 2 - Math.PI / 2;
                const radiusPct = 43;
                const left = 50 + Math.cos(angle) * radiusPct;
                const top = 50 + Math.sin(angle) * radiusPct;
                const isActive = domain.id === activeId;

                return (
                  <button
                    key={domain.id}
                    type="button"
                    onClick={() => setActiveId(domain.id)}
                    style={{ left: `${left}%`, top: `${top}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center justify-center rounded-2xl transition-all duration-300 ${
                      isActive
                        ? 'w-20 h-20 sm:w-22 sm:h-22 bg-[#c4f83e] text-[#040b06] font-bold shadow-lime-glow scale-110'
                        : 'w-16 h-16 sm:w-18 sm:h-18 forest-glass text-[#e2efe5] hover:border-[#c4f83e]/60 hover:scale-105'
                    }`}
                    aria-pressed={isActive}
                  >
                    <div className={isActive ? 'text-[#040b06]' : 'text-[#c4f83e]'}>
                      {domain.icon}
                    </div>
                    <span className="text-[10px] font-mono mt-1 tracking-tight">
                      {domain.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Quick Linear Pill Strip for Keyboard / Rapid Tap */}
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {domains.map((d) => {
                const isActive = d.id === activeId;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setActiveId(d.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all border ${
                      isActive
                        ? 'bg-[#c4f83e] text-[#040b06] border-[#c4f83e] font-bold'
                        : 'bg-[#0a1d11]/80 text-[#c5dccb] border-white/10 hover:border-[#c4f83e]/40'
                    }`}
                  >
                    {d.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Live Domain Specification Console */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDomain.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.25 }}
                className="forest-glass-bright rounded-3xl p-6 sm:p-8 space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-white/10">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-widest text-[#c4f83e]">
                      {activeDomain.tagline}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                      {activeDomain.label}
                    </h3>
                  </div>
                  <div className="px-3 py-1.5 rounded-full bg-[#c4f83e]/15 border border-[#c4f83e]/35 text-[11px] font-mono text-[#c4f83e] self-start sm:self-auto">
                    VERIFIED CAPABILITY
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#e2efe5]/90 leading-relaxed">
                  {activeDomain.description}
                </p>

                {/* Applied Tools Grid */}
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#9fc1a9] block mb-3">
                    Verified Stack &amp; Tooling
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeDomain.skillNames.map((name) => {
                      const info = findSkill(name);
                      return (
                        <div
                          key={name}
                          className="p-3.5 rounded-2xl bg-[#040b06]/70 border border-white/10 hover:border-[#c4f83e]/40 transition-colors flex items-start space-x-3"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#c4f83e] flex-shrink-0 mt-0.5" />
                          <div>
                            <div className="font-mono font-bold text-sm text-white flex items-center gap-2">
                              <span>{name}</span>
                              {info?.highlight && (
                                <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#c4f83e]/15 text-[#c4f83e] border border-[#c4f83e]/30">
                                  CORE
                                </span>
                              )}
                            </div>
                            {info?.description && (
                              <p className="text-xs text-[#9fc1a9] mt-0.5 leading-snug">
                                {info.description}
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Key Applied Domains */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {activeDomain.protocols.map((proto) => (
                      <span
                        key={proto}
                        className="px-2.5 py-1 rounded-lg bg-[#0e2818] border border-emerald-500/25 text-[11px] font-mono text-emerald-300"
                      >
                        {proto}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#projects"
                    className="inline-flex items-center space-x-1.5 text-xs font-mono text-[#c4f83e] hover:underline"
                  >
                    <span>Explore Applied Projects</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
