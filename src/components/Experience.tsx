import React from 'react';
import { Calendar, Globe, Users, Code, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { experienceData } from '../data/experience';

export const Experience: React.FC = () => {
  const eventCoordination = experienceData.filter(
    (e) => e.type === 'Technical Event & Web Development'
  );
  const leadership = experienceData.filter((e) => e.type === 'Student Leadership');

  return (
    <section id="experience" className="relative py-28 overflow-hidden">
      {/* Warm Canopy Twilight Lighting */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 25% 40%, rgba(16, 185, 129, 0.07) 0%, transparent 70%)',
        }}
      />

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
              05 // Technical Journey &amp; Leadership
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Experience &amp; <span className="text-[#c4f83e] italic">Coordination</span>
            </h2>
          </div>
          <p className="mt-3 md:mt-0 text-xs sm:text-sm text-[#9fc1a9] max-w-md">
            Leading student innovation initiatives, organizing collegiate hackathons, and engineering dedicated event web platforms.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Cinematic Winding Forest Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center space-x-2.5 pb-3 border-b border-white/10">
              <Code className="w-4 h-4 text-[#c4f83e]" />
              <h3 className="font-mono text-xs sm:text-sm font-bold uppercase tracking-widest text-white">
                Technical Events &amp; Web Platforms
              </h3>
            </div>

            <div className="relative pl-7 space-y-5 before:content-[''] before:absolute before:left-[8px] before:top-3 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-[#c4f83e] before:via-emerald-500/50 before:to-transparent">
              {eventCoordination.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="relative forest-glass forest-glass-hover rounded-2xl p-5 sm:p-6"
                >
                  {/* Glowing Lime Node */}
                  <span className="absolute -left-[25px] top-6 w-3.5 h-3.5 rounded-full bg-[#c4f83e] border-2 border-[#040b06] shadow-[0_0_12px_#c4f83e]" />

                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div>
                      <h4 className="font-display text-lg sm:text-xl font-bold text-white">
                        {item.eventName}
                      </h4>
                      <p className="text-xs font-mono text-[#c4f83e] font-semibold mt-0.5">
                        {item.role}
                      </p>
                    </div>

                    {item.year && (
                      <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[11px] font-mono bg-[#0a2213] border border-[#c4f83e]/25 text-[#e2efe5]">
                        <Calendar className="w-3 h-3 text-[#c4f83e]" />
                        <span>{item.year}</span>
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-[#c5dccb]/85 leading-relaxed mt-2">
                    {item.contribution}
                  </p>

                  {item.websiteUrl && (
                    <div className="mt-3 pt-2">
                      <a
                        href={item.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1.5 text-xs font-mono text-[#c4f83e] hover:underline"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span>Visit Event Portal</span>
                      </a>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Student Club Office-Bearer Roles */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center space-x-2.5 pb-3 border-b border-white/10">
              <Users className="w-4 h-4 text-emerald-400" />
              <h3 className="font-mono text-xs sm:text-sm font-bold uppercase tracking-widest text-white">
                Student Leadership &amp; Clubs
              </h3>
            </div>

            <div className="space-y-4">
              {leadership.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="forest-glass forest-glass-hover rounded-2xl p-6"
                >
                  <span className="inline-block px-3 py-1 rounded-full text-[10px] font-mono bg-[#c4f83e]/15 text-[#c4f83e] border border-[#c4f83e]/35 font-bold uppercase mb-3">
                    {item.role}
                  </span>

                  <h4 className="font-display text-xl font-bold text-white mb-2">
                    {item.eventName}
                  </h4>

                  <p className="text-xs sm:text-sm text-[#c5dccb]/85 leading-relaxed">
                    {item.contribution}
                  </p>
                </motion.div>
              ))}

              {/* Philosophy Card */}
              <div className="forest-glass-bright rounded-3xl p-6 sm:p-7 space-y-3 border-[#c4f83e]/30">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#c4f83e] font-bold block">
                  Build &middot; Solve &middot; Innovate &middot; Sustain
                </span>
                <p className="text-xs sm:text-sm leading-relaxed text-[#e2efe5]/90">
                  Combining hands-on electronics engineering with community peer mentorship and technical event coordination to empower student builders.
                </p>
                <div className="flex items-center space-x-2 text-xs font-mono text-[#c4f83e] pt-1">
                  <span>Student Innovation Ecosystem</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
