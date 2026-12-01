import React, { useState } from 'react';
import { Award, Calendar, X, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { certificatesData, certificateCategories, Certificate, CertificateCategory } from '../data/certificates';
import { SafeImage } from './SafeImage';

export const Certificates: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CertificateCategory | 'All'>('All');
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  const filteredCerts = certificatesData.filter((c) => {
    if (activeCategory === 'All') return true;
    return c.category === activeCategory;
  });

  return (
    <section id="certificates" className="relative py-24 bg-[#090d14] border-b border-slate-800/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-slate-800/80 pb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-400 font-semibold block mb-2">
              07 // Credentials &amp; Recognition
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Certifications &amp; Training
            </h2>
          </div>
          <p className="mt-3 md:mt-0 font-mono text-xs text-slate-400 max-w-sm">
            Verified records of hackathons, technical bootcamps, and collegiate workshops.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-10">
          <button
            type="button"
            onClick={() => setActiveCategory('All')}
            className={`px-4 py-2 rounded-xl text-xs font-mono transition-all border ${
              activeCategory === 'All'
                ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold shadow-glow-sm'
                : 'bg-slate-900/70 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            All Certifications ({certificatesData.length})
          </button>

          {certificateCategories.map((cat) => {
            const count = certificatesData.filter((c) => c.category === cat).length;
            if (count === 0) return null;
            const isActive = activeCategory === cat;

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-mono transition-all border ${
                  isActive
                    ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold shadow-glow-sm'
                    : 'bg-slate-900/70 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCerts.map((cert) => (
            <div
              key={cert.id}
              onClick={() => setSelectedCert(cert)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedCert(cert);
                }
              }}
              className="group cursor-pointer rounded-2xl glass-panel glass-panel-hover overflow-hidden flex flex-col justify-between hover:-translate-y-1 transition-all duration-200"
            >
              {/* Image Preview Banner */}
              <div className="relative aspect-[4/3] w-full bg-[#07090e] border-b border-slate-800/80 overflow-hidden">
                <SafeImage
                  src={cert.imagePath}
                  alt={cert.title}
                  aspectRatioClass="aspect-[4/3]"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  fallback={
                    <div className="w-full h-full p-6 flex flex-col items-center justify-center text-center select-none relative">
                      <div className="absolute inset-0 bg-tech-grid-pattern opacity-40" />
                      <div className="relative z-10 w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-3 group-hover:border-emerald-400/60 transition-colors">
                        <Award className="w-7 h-7 text-emerald-400" />
                      </div>
                      <span className="relative z-10 text-[10px] font-mono text-emerald-400/90 uppercase tracking-widest">
                        CREDENTIAL // {cert.category}
                      </span>
                      <p className="relative z-10 text-xs font-mono text-slate-300 font-semibold mt-1.5 max-w-[220px] truncate">
                        {cert.issuer}
                      </p>
                    </div>
                  }
                />

                <div className="absolute top-3 left-3 z-10 pointer-events-none">
                  <span className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-semibold bg-[#07090e]/85 text-emerald-300 backdrop-blur-md border border-emerald-500/30">
                    {cert.category}
                  </span>
                </div>

                <div className="absolute bottom-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500 text-slate-950 text-[11px] font-mono font-bold flex items-center space-x-1 shadow-md">
                    <Eye className="w-3.5 h-3.5" />
                    <span>Preview</span>
                  </span>
                </div>
              </div>

              {/* Certificate Details */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-1.5">
                    <span className="truncate pr-2">{cert.issuer}</span>
                    {cert.year && (
                      <span className="flex items-center space-x-1 flex-shrink-0 text-cyan-300">
                        <Calendar className="w-3 h-3" />
                        <span>{cert.year}</span>
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-white group-hover:text-emerald-300 transition-colors leading-snug">
                    {cert.title}
                  </h3>
                  {cert.description && (
                    <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                      {cert.description}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-800/80 text-[11px] font-mono text-emerald-400 font-semibold flex items-center justify-between">
                  <span>INSPECT CREDENTIAL</span>
                  <Award className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullsize Certificate Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
          >
            <div
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
              onClick={() => setSelectedCert(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-[#0b0f17] rounded-3xl max-w-3xl w-full p-6 z-10 border border-slate-700/70 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                    {selectedCert.category}
                  </span>
                  <h3 className="font-display font-bold text-white text-lg">
                    {selectedCert.title}
                  </h3>
                  <p className="text-xs text-slate-400 font-mono">
                    {selectedCert.issuer} {selectedCert.year ? `• ${selectedCert.year}` : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-800 aspect-[4/3] bg-[#07090e] max-h-[500px]">
                <SafeImage
                  src={selectedCert.imagePath}
                  alt={selectedCert.title}
                  aspectRatioClass="aspect-[4/3]"
                  className="w-full h-full object-contain"
                  fallback={
                    <div className="w-full h-full p-8 flex flex-col items-center justify-center text-center">
                      <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-3">
                        <Award className="w-8 h-8 text-emerald-400" />
                      </div>
                      <h4 className="font-display font-bold text-lg text-white">
                        {selectedCert.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-md">
                        {selectedCert.description}
                      </p>
                      <p className="text-[11px] font-mono text-emerald-300 mt-4 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg">
                        Asset path: {selectedCert.imagePath}
                      </p>
                    </div>
                  }
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
