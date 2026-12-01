import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Instagram, ArrowUpRight, Sparkles, FileText, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { profileData } from '../data/profile';
import { useScrollProgress } from '../hooks/useScrollProgress';

interface NavbarProps {
  onOpenResume: () => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
}

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Expertise', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onOpenResume,
  reducedMotion,
  onToggleReducedMotion,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);

      const sections = navLinks.map((l) => l.href.substring(1));
      const scrollPosition = window.scrollY + 180;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && scrollPosition >= section.offsetTop) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#040b06]/82 backdrop-blur-xl border-b border-[#c4f83e]/15 py-2.5 shadow-[0_12px_36px_-10px_rgba(0,0,0,0.85)]'
            : 'bg-gradient-to-b from-[#040b06]/75 to-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12 sm:h-14">
            {/* Stylized Script Logo HP. */}
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              className="group flex items-baseline space-x-0.5 focus:outline-none select-none"
              aria-label="Harish Pranav S Home"
            >
              <span className="font-script text-3xl sm:text-4xl font-bold text-white tracking-tight group-hover:text-[#c4f83e] transition-colors leading-none">
                HP
              </span>
              <span className="w-2 h-2 rounded-full bg-[#c4f83e] inline-block shadow-[0_0_10px_#c4f83e]" />
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1" aria-label="Main Navigation">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`relative px-3.5 py-2 text-xs font-medium tracking-wide transition-colors ${
                      isActive ? 'text-[#c4f83e]' : 'text-[#e2efe5]/80 hover:text-white'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.span
                        layoutId="forest-nav-underline"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute left-3 right-3 bottom-0.5 h-[2px] rounded-full bg-[#c4f83e] shadow-[0_0_8px_#c4f83e]"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right Controls: Motion toggle, Socials, Let's Connect */}
            <div className="hidden lg:flex items-center space-x-3">
              <button
                type="button"
                onClick={onToggleReducedMotion}
                title={reducedMotion ? 'Enable Full 3D Atmosphere' : 'Reduce 3D Motion'}
                className={`inline-flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-mono border transition-colors ${
                  reducedMotion
                    ? 'bg-[#0a1d11]/80 border-emerald-500/30 text-emerald-300'
                    : 'bg-[#0a1d11]/60 border-white/10 text-white/70 hover:text-[#c4f83e] hover:border-[#c4f83e]/35'
                }`}
              >
                <Sparkles className="w-3 h-3" />
                <span>{reducedMotion ? 'Calm' : '3D'}</span>
              </button>

              <a
                href={profileData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 rounded-lg text-white/75 hover:text-[#c4f83e] hover:bg-white/5 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profileData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-lg text-white/75 hover:text-[#c4f83e] hover:bg-white/5 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={profileData.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2 rounded-lg text-white/75 hover:text-[#c4f83e] hover:bg-white/5 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, '#contact')}
                className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#0a1d11]/80 border border-[#c4f83e]/55 hover:bg-[#c4f83e] hover:text-[#040b06] transition-all shadow-[0_0_20px_-6px_rgba(196,248,62,0.4)]"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Mobile Right Toggle */}
            <div className="flex lg:hidden items-center space-x-2">
              <button
                type="button"
                onClick={onToggleReducedMotion}
                aria-label="Toggle 3D Atmosphere"
                className="p-2 rounded-xl text-white/75 hover:text-[#c4f83e] bg-[#0a1d11]/60 border border-white/10"
              >
                <Sparkles className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-white hover:text-[#c4f83e] bg-[#0a1d11]/60 border border-white/15"
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Depth Progress Bar */}
        {isScrolled && (
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/5">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 via-[#c4f83e] to-emerald-400 origin-left transition-transform duration-75"
              style={{ transform: `scaleX(${scrollProgress})` }}
            />
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div
              className="fixed inset-0 bg-[#040b06]/85 backdrop-blur-md"
              onClick={() => setMobileMenuOpen(false)}
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed inset-y-0 right-0 max-w-xs w-full bg-[#07140c] border-l border-[#c4f83e]/20 shadow-2xl flex flex-col justify-between p-6 z-50"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-white/10">
                  <div className="flex items-baseline space-x-0.5">
                    <span className="font-script text-3xl font-bold text-white">HP</span>
                    <span className="w-2 h-2 rounded-full bg-[#c4f83e]" />
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/5"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-5 flex flex-col space-y-1">
                  {navLinks.map((link) => {
                    const isActive = activeSection === link.href.substring(1);
                    return (
                      <a
                        key={link.name}
                        href={link.href}
                        onClick={(e) => handleLinkClick(e, link.href)}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                          isActive
                            ? 'bg-[#c4f83e]/15 text-[#c4f83e] border border-[#c4f83e]/35'
                            : 'text-[#e2efe5]/80 hover:bg-white/5 hover:text-white border border-transparent'
                        }`}
                      >
                        <span>{link.name}</span>
                        <ChevronRight className="w-4 h-4 opacity-60" />
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-5 border-t border-white/10 space-y-3">
                <div className="flex items-center justify-center space-x-3">
                  <a
                    href={profileData.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white/80 hover:text-[#c4f83e]"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={profileData.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white/80 hover:text-[#c4f83e]"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={profileData.contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white/80 hover:text-[#c4f83e]"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl text-sm font-bold bg-[#c4f83e] text-[#040b06] hover:bg-[#d9f99d] transition-colors shadow-lime-glow"
                >
                  <FileText className="w-4 h-4" />
                  <span>Preview &amp; Download CV</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
