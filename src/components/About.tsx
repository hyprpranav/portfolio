import React from 'react';
import { Cpu, Wifi, Lightbulb, Users, GraduationCap, MapPin, Calendar, Award, FileText, CheckCircle2, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';
import { profileData } from '../data/profile';
import { educationData } from '../data/education';
import { encodeAssetPath } from '../utils/assetPaths';

interface AboutProps {
  onOpenResume: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenResume }) => {
  const focusIcons = [
    <Cpu key="0" className="w-5 h-5 text-[#c4f83e]" />,
    <Wifi key="1" className="w-5 h-5 text-emerald-400" />,
    <Lightbulb key="2" className="w-5 h-5 text-[#c4f83e]" />,
    <Users key="3" className="w-5 h-5 text-emerald-400" />,
  ];

  return (
    <section id="about" className="relative py-28 overflow-hidden">
      {/* Brighter Sunlit Forest Clearing Lighting */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% 15%, rgba(196, 248, 62, 0.08) 0%, rgba(16, 185, 129, 0.06) 40%, rgba(4, 11, 6, 0.55) 100%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#c4f83e]/15"
        >
          <div>
            <span className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-[0.22em] text-[#c4f83e] font-semibold mb-2">
              <Leaf className="w-3.5 h-3.5" />
              <span>02 // Sunlit Forest Clearing &middot; About Me</span>
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Bridging Hardware &amp;{' '}
              <span className="text-[#c4f83e] italic">Living Systems</span>
            </h2>
          </div>
          <p className="mt-3 md:mt-0 text-xs font-mono text-[#9fc1a9]">
            {profileData.institution} &middot; {profileData.duration}
          </p>
        </motion.div>

        {/* Main Editorial Split: Organic Arch Portrait + Narrative & Education */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          {/* Left: Distinct Editorial Portrait Composition */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="relative mx-auto max-w-md">
              {/* Botanical Glow Aura */}
              <div
                className="absolute -inset-4 rounded-[40px] blur-2xl opacity-35 pointer-events-none"
                style={{ background: 'radial-gradient(circle, #c4f83e 0%, #10b981 45%, transparent 75%)' }}
              />

              {/* Arch-Topped Editorial Frame */}
              <div className="relative rounded-t-[140px] rounded-b-3xl overflow-hidden border border-[#c4f83e]/35 bg-[#07180d] shadow-forest-card">
                <div className="aspect-[4/4.3] w-full overflow-hidden">
                  <img
                    src={encodeAssetPath(profileData.images.primary)}
                    alt="Harish Pranav S at M. Kumarasamy College of Engineering"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#040b06] via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl forest-glass flex items-center justify-between">
                  <div>
                    <div className="font-display font-bold text-base text-white">
                      {profileData.name}
                    </div>
                    <div className="text-[11px] font-mono text-[#c4f83e]">
                      {profileData.location}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-[#c4f83e] text-[#040b06] font-mono text-xs font-bold hover:bg-[#d9f99d] transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>CV</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Languages & Spoken Fluency */}
            <div className="forest-glass rounded-2xl p-5 flex items-center justify-between gap-4">
              <span className="text-xs font-mono uppercase tracking-wider text-[#9fc1a9]">
                Languages
              </span>
              <div className="flex flex-wrap gap-2">
                {profileData.languages.map((lang) => (
                  <span
                    key={lang.language}
                    className="px-3 py-1 rounded-full bg-[#0e2818] border border-[#c4f83e]/25 text-xs font-mono text-white"
                  >
                    {lang.language} <span className="text-[#c4f83e]">({lang.proficiency})</span>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Journey, Education & Focus Areas */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Personal Journey & Goals */}
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                Personal Journey &amp; Engineering Goals
              </span>
              <p className="text-base sm:text-lg text-[#e2efe5]/95 leading-relaxed">
                {profileData.aboutText}
              </p>
            </div>

            {/* Educational Foundation Banner */}
            <div className="forest-glass-bright rounded-3xl p-6 sm:p-7 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#c4f83e]/15 border border-[#c4f83e]/40 flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-6 h-6 text-[#c4f83e]" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                      {educationData.institution}
                    </h3>
                    <p className="text-xs sm:text-sm font-mono text-[#c4f83e] mt-0.5">
                      {educationData.degree}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#9fc1a9] mt-2">
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{educationData.duration}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <MapPin className="w-3.5 h-3.5 text-[#c4f83e]" />
                        <span>{educationData.location}</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-4 py-3 rounded-2xl bg-[#040b06]/75 border border-[#c4f83e]/30 text-left sm:text-center self-start sm:self-auto">
                  <div className="flex items-center space-x-1 text-[10px] font-mono text-[#c4f83e] uppercase">
                    <Award className="w-3 h-3" />
                    <span>CGPA</span>
                  </div>
                  <div className="font-display text-2xl font-bold text-white mt-0.5">
                    {educationData.cgpa}
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                {educationData.highlights.map((item) => (
                  <div key={item} className="flex items-start space-x-2.5 text-xs sm:text-sm text-[#e2efe5]/85">
                    <CheckCircle2 className="w-4 h-4 text-[#c4f83e] flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4 Core Focus Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {profileData.focusAreas.map((area, idx) => (
                <div
                  key={area.title}
                  className="forest-glass forest-glass-hover rounded-2xl p-5 space-y-2.5"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-xl bg-[#0e2818] border border-[#c4f83e]/25 flex items-center justify-center">
                      {focusIcons[idx % focusIcons.length]}
                    </div>
                    <h4 className="font-display font-bold text-base text-white">
                      {area.title}
                    </h4>
                  </div>
                  <p className="text-xs text-[#c5dccb]/80 leading-relaxed">
                    {area.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Technical Interests & Professional Strengths Ribbon */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="forest-glass rounded-2xl p-6">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#c4f83e] font-semibold mb-4">
              Technical Interests
            </h4>
            <div className="flex flex-wrap gap-2">
              {profileData.areasOfInterest.map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1.5 rounded-full bg-[#0a2213]/85 border border-emerald-500/25 text-xs font-mono text-[#e2efe5] hover:border-[#c4f83e]/60 transition-colors"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          <div className="forest-glass rounded-2xl p-6">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-400 font-semibold mb-4">
              Professional Strengths
            </h4>
            <div className="flex flex-wrap gap-2">
              {profileData.professionalStrengths.map((strength) => (
                <span
                  key={strength}
                  className="px-3 py-1.5 rounded-full bg-[#07160d]/90 border border-white/15 text-xs font-medium text-[#f4f9f5]"
                >
                  {strength}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
