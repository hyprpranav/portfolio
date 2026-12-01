import React from 'react';
import { ArrowUp, Github, Linkedin, Instagram, Mail, Leaf } from 'lucide-react';
import { profileData } from '../data/profile';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Expertise', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative z-10 bg-[#030805]/95 text-[#c5dccb] border-t border-[#c4f83e]/15 pt-14 pb-10 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-baseline space-x-0.5">
              <span className="font-script text-4xl font-bold text-white">HP</span>
              <span className="w-2 h-2 rounded-full bg-[#c4f83e]" />
            </div>

            <p className="text-xs sm:text-sm text-[#9fc1a9] max-w-sm leading-relaxed">
              HARISH PRANAV S. — ECE Engineer, Embedded Systems &amp; IoT Builder, Technical Innovator.
            </p>

            <div className="flex items-center space-x-2 text-xs font-mono text-[#749e82]">
              <Leaf className="w-3.5 h-3.5 text-[#c4f83e]" />
              <span>{profileData.institution}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <span className="text-xs font-mono uppercase tracking-wider text-[#9fc1a9] font-bold block mb-4">
              Explore Canopy
            </span>
            <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-[#9fc1a9] hover:text-[#c4f83e] transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Socials */}
          <div className="md:col-span-3 space-y-4">
            <span className="text-xs font-mono uppercase tracking-wider text-[#9fc1a9] font-bold block">
              Direct Channels
            </span>

            <div className="flex flex-wrap gap-2">
              <a
                href={profileData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#0a1d11] hover:bg-[#153b23] text-white/80 hover:text-[#c4f83e] transition-colors border border-white/10"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profileData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#0a1d11] hover:bg-[#153b23] text-white/80 hover:text-[#c4f83e] transition-colors border border-white/10"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={profileData.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#0a1d11] hover:bg-[#153b23] text-white/80 hover:text-[#c4f83e] transition-colors border border-white/10"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${profileData.contact.email}`}
                className="p-2.5 rounded-xl bg-[#0a1d11] hover:bg-[#153b23] text-white/80 hover:text-[#c4f83e] transition-colors border border-white/10"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <p className="text-[11px] font-mono text-[#749e82]">
              {profileData.contact.email}
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#749e82]">
          <div>
            &copy; {new Date().getFullYear()} Harish Pranav S. All rights reserved.
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-[#0a1d11] hover:bg-[#153b23] text-white hover:text-[#c4f83e] transition-colors border border-white/10"
            aria-label="Back to top"
          >
            <span>Return to Canopy Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#c4f83e]" />
          </button>
        </div>
      </div>
    </footer>
  );
};
