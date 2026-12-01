import React from 'react';
import { ArrowRight, PlayCircle, Cpu, Layers, Code2, Wrench, Leaf, GraduationCap, Rocket, Trophy, Award, Mouse } from 'lucide-react';
import { motion } from 'framer-motion';
import { projectsData } from '../data/projects';
import { achievementsData } from '../data/achievements';
import { profileData } from '../data/profile';
import { HERO_PC_BG, HERO_PHONE_BG, HERO_CUTOUT_IMAGE, encodeAssetPath } from '../utils/assetPaths';
import { ProfilePhoto } from './ProfilePhoto';

export const Hero: React.FC = () => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const awardCount = achievementsData.filter((a) => a.category === 'Award').length;

  const domainTags = [
    { label: 'IoT', icon: <Cpu className="w-3.5 h-3.5 text-[#c4f83e]" />, target: 'projects' },
    { label: 'VLSI', icon: <Layers className="w-3.5 h-3.5 text-[#c4f83e]" />, target: 'skills' },
    { label: 'Software', icon: <Code2 className="w-3.5 h-3.5 text-[#c4f83e]" />, target: 'projects' },
    { label: 'Hardware', icon: <Wrench className="w-3.5 h-3.5 text-[#c4f83e]" />, target: 'projects' },
    { label: 'Sustainability', icon: <Leaf className="w-3.5 h-3.5 text-[#c4f83e]" />, target: 'projects' },
  ];

  const stats = [
    {
      icon: <GraduationCap className="w-5 h-5 text-[#c4f83e]" />,
      value: 'MKCE',
      label: "ECE '28",
    },
    {
      icon: <Rocket className="w-5 h-5 text-[#c4f83e]" />,
      value: `${projectsData.length}+`,
      label: 'Projects',
    },
    {
      icon: <Trophy className="w-5 h-5 text-[#c4f83e]" />,
      value: `${awardCount}+`,
      label: 'Competition Wins',
    },
    {
      icon: <Award className="w-5 h-5 text-[#c4f83e]" />,
      value: profileData.cgpa.split(' ')[0],
      label: 'CGPA / 10',
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden flex flex-col justify-center"
    >
      {/* Desktop Forest Canopy Background */}
      <div
        className="hidden lg:block absolute inset-0 bg-cover bg-center bg-no-repeat scale-[1.02] pointer-events-none"
        style={{ backgroundImage: `url("${encodeAssetPath(HERO_PC_BG)}")` }}
      />
      {/* Mobile Forest Canopy Background */}
      <div
        className="lg:hidden absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{ backgroundImage: `url("${encodeAssetPath(HERO_PHONE_BG)}")` }}
      />

      {/* Atmospheric Readability Scrim & Seamless Bottom Transition into 3D Forest */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#040b06]/88 via-[#040b06]/50 to-[#040b06]/35 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#040b06] via-[#040b06]/70 to-transparent pointer-events-none" />

      {/* ==================== DESKTOP LAYOUT ==================== */}
      <div className="hidden lg:block relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid grid-cols-12 gap-8 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-6 xl:col-span-6 space-y-6"
          >
            {/* Role Tagline */}
            <div className="inline-flex items-center space-x-2 text-sm text-[#e2efe5]/90 font-medium tracking-wide">
              <Leaf className="w-4 h-4 text-[#c4f83e]" />
              <span>ECE Engineer &middot; Innovator &middot; Problem Solver</span>
            </div>

            {/* Bold Italic Name Display + Handwritten Signature */}
            <div className="relative">
              <h1 className="font-display italic font-black uppercase tracking-tight leading-[0.95] text-5xl xl:text-[3.9rem]">
                <span className="block text-white drop-shadow-[0_6px_20px_rgba(0,0,0,0.6)]">
                  HARISH
                </span>
                <span className="block text-[#c4f83e] drop-shadow-[0_6px_24px_rgba(196,248,62,0.25)]">
                  PRANAV S.
                </span>
              </h1>

              {/* Handwritten "Pranav" signature with lime underline swoosh */}
              <div className="mt-1 ml-28 xl:ml-36 inline-flex flex-col items-center">
                <span className="font-script text-3xl xl:text-4xl text-white/95 -rotate-2 leading-none">
                  Pranav
                </span>
                <svg className="w-28 h-3 -mt-0.5" viewBox="0 0 120 14" fill="none">
                  <path
                    d="M4 10 C38 3, 82 2, 116 6"
                    stroke="#c4f83e"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            {/* Left Lime-Barred Bio */}
            <div className="pl-4 border-l-[3px] border-[#c4f83e] max-w-lg">
              <p className="text-sm xl:text-[15px] text-[#e2efe5]/90 leading-relaxed">
                ECE Undergraduate at <span className="text-white font-semibold">M. Kumarasamy College of Engineering (2028)</span>.
                Passionate about building real-world technology solutions using Electronics, IoT and AI.
              </p>
            </div>

            {/* Domain Chips */}
            <div className="flex flex-wrap gap-2 pt-1">
              {domainTags.map((tag) => (
                <button
                  key={tag.label}
                  type="button"
                  onClick={() => scrollToSection(tag.target)}
                  className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-[#0a2213]/85 border border-[#c4f83e]/25 text-xs font-medium text-[#f4f9f5] hover:border-[#c4f83e] hover:bg-[#10331d] transition-all"
                >
                  {tag.icon}
                  <span>{tag.label}</span>
                </button>
              ))}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex items-center space-x-2.5 px-7 py-3.5 rounded-xl bg-[#c4f83e] text-[#040b06] font-bold text-sm hover:bg-[#d9f99d] transition-all shadow-lime-glow active:scale-95"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="inline-flex items-center space-x-2.5 px-6 py-3.5 rounded-xl bg-[#07160d]/75 border border-white/25 text-white font-semibold text-sm hover:border-[#c4f83e]/60 hover:text-[#c4f83e] transition-all backdrop-blur-md active:scale-95"
              >
                <PlayCircle className="w-4 h-4 text-[#c4f83e]" />
                <span>My Story</span>
              </button>
            </div>

            {/* Verified Metrics Strip */}
            <div className="pt-4 grid grid-cols-4 gap-4 max-w-xl">
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-center space-x-2.5">
                  <div className="flex-shrink-0">{stat.icon}</div>
                  <div>
                    <div className="font-display font-bold text-base text-white leading-tight">
                      {stat.value}
                    </div>
                    <div className="text-[11px] text-[#c5dccb]/75 leading-tight">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Portrait Showcase + Handwritten Motto */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-6 xl:col-span-6 flex items-center justify-end relative"
          >
            <div className="flex items-center gap-4 xl:gap-6">
              <ProfilePhoto imagePath={HERO_CUTOUT_IMAGE} />

              {/* Handwritten Motto: Build. Solve. Innovate. Sustain. */}
              <div className="hidden xl:flex flex-col items-start select-none -mt-12">
                <span className="font-script text-3xl text-white/95 leading-[1.08] -rotate-3">
                  Build
                </span>
                <span className="font-script text-3xl text-white/95 leading-[1.08] -rotate-2 ml-3">
                  Solve
                </span>
                <span className="font-script text-3xl text-white/95 leading-[1.08] -rotate-2">
                  Innovate
                </span>
                <span className="font-script text-3xl text-[#c4f83e] leading-[1.08] -rotate-3 ml-2">
                  Sustain
                </span>
                <svg className="w-24 h-3 mt-1" viewBox="0 0 100 12" fill="none">
                  <path
                    d="M4 9 C32 3, 68 2, 96 5"
                    stroke="#c4f83e"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Right Scroll Cue */}
        <button
          type="button"
          onClick={() => scrollToSection('about')}
          className="absolute bottom-6 right-8 flex flex-col items-center space-y-1.5 text-white/75 hover:text-[#c4f83e] transition-colors group"
          aria-label="Scroll to Explore"
        >
          <Mouse className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
          <span className="text-[11px] font-mono tracking-wider">Scroll to Explore</span>
          <span className="text-[#c4f83e] text-xs animate-bounce">&darr;</span>
        </button>
      </div>

      {/* ==================== MOBILE LAYOUT ==================== */}
      <div className="lg:hidden relative z-10 w-full max-w-md mx-auto px-5 pt-20 pb-10 flex flex-col items-center text-center">
        {/* Top Role Pill */}
        <div className="inline-flex items-center space-x-1.5 text-xs text-[#e2efe5]/90 font-medium mb-2">
          <Leaf className="w-3.5 h-3.5 text-[#c4f83e]" />
          <span>ECE Engineer &middot; Innovator &middot; Problem Solver</span>
        </div>

        {/* Display Name */}
        <h1 className="font-display italic font-black uppercase tracking-tight leading-[0.94] text-[2.45rem] sm:text-5xl">
          <span className="block text-white">HARISH</span>
          <span className="block text-[#c4f83e]">PRANAV S.</span>
        </h1>

        <div className="ml-24 -mt-1 flex flex-col items-center">
          <span className="font-script text-2xl text-white -rotate-2 leading-none">Pranav</span>
          <svg className="w-20 h-2.5" viewBox="0 0 100 12" fill="none">
            <path d="M4 9 C34 3, 70 2, 96 6" stroke="#c4f83e" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </div>

        {/* Portrait + Side Motto Row */}
        <div className="w-full flex items-center justify-center gap-2 mt-1 mb-4">
          <ProfilePhoto imagePath={HERO_CUTOUT_IMAGE} compact />

          <div className="flex flex-col items-start text-left select-none -ml-2">
            <span className="font-script text-xl text-white leading-[1.05] -rotate-3">Build</span>
            <span className="font-script text-xl text-white leading-[1.05] -rotate-2 ml-2">Solve</span>
            <span className="font-script text-xl text-white leading-[1.05] -rotate-2">Innovate</span>
            <span className="font-script text-xl text-[#c4f83e] leading-[1.05] -rotate-3 ml-1">Sustain</span>
            <svg className="w-16 h-2 mt-0.5" viewBox="0 0 80 10" fill="none">
              <path d="M2 7 C25 2, 55 2, 78 5" stroke="#c4f83e" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Bio with Left Lime Bar */}
        <div className="w-full text-left pl-3.5 border-l-2 border-[#c4f83e] mb-4">
          <p className="text-xs sm:text-sm text-[#e2efe5]/90 leading-relaxed">
            ECE Undergraduate at MKCE (2028). Passionate about building real-world technology solutions using Electronics, IoT and AI.
          </p>
        </div>

        {/* Wrapped Domain Chips */}
        <div className="flex flex-wrap justify-center gap-2 mb-5">
          {domainTags.map((tag) => (
            <button
              key={tag.label}
              type="button"
              onClick={() => scrollToSection(tag.target)}
              className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#0a2213]/85 border border-[#c4f83e]/25 text-[11px] font-medium text-[#f4f9f5]"
            >
              {tag.icon}
              <span>{tag.label}</span>
            </button>
          ))}
        </div>

        {/* Touch-Friendly CTAs */}
        <div className="w-full grid grid-cols-2 gap-3 mb-5">
          <button
            type="button"
            onClick={() => scrollToSection('projects')}
            className="flex items-center justify-center space-x-1.5 py-3 px-3 rounded-xl bg-[#c4f83e] text-[#040b06] font-bold text-xs shadow-lime-glow active:scale-95"
          >
            <span>View My Work</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('about')}
            className="flex items-center justify-center space-x-1.5 py-3 px-3 rounded-xl bg-[#07160d]/80 border border-white/25 text-white font-semibold text-xs backdrop-blur-md active:scale-95"
          >
            <PlayCircle className="w-3.5 h-3.5 text-[#c4f83e]" />
            <span>My Story</span>
          </button>
        </div>

        {/* Compact 4-Column Stats */}
        <div className="w-full grid grid-cols-4 gap-2 pt-2 pb-4 border-b border-[#c4f83e]/30">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <div className="mb-1">{stat.icon}</div>
              <div className="font-display font-bold text-xs text-white">{stat.value}</div>
              <div className="text-[10px] text-[#c5dccb]/75 leading-tight">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Mobile Scroll Cue */}
        <button
          type="button"
          onClick={() => scrollToSection('about')}
          className="mt-4 flex flex-col items-center space-y-1 text-white/80"
          aria-label="Scroll to Explore"
        >
          <Mouse className="w-4 h-4 text-[#c4f83e]" />
          <span className="text-[10px] font-mono">Scroll to Explore</span>
        </button>
      </div>
    </section>
  );
};
