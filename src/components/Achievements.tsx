import React, { useState } from 'react';
import { Trophy, CheckCircle, Award, Calendar, Image as ImageIcon, X, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { achievementsData, AchievementType } from '../data/achievements';
import { certificatesData } from '../data/certificates';
import { SafeImage } from './SafeImage';

type FilterTab = 'All' | AchievementType | 'Certifications';

interface PreviewModalData {
  title: string;
  subtitle: string;
  imagePath?: string;
  description?: string;
}

export const Achievements: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<FilterTab>('All');
  const [previewItem, setPreviewItem] = useState<PreviewModalData | null>(null);

  const showAchievements = selectedFilter !== 'Certifications';
  const showCerts = selectedFilter === 'All' || selectedFilter === 'Certifications';

  const filteredAchievements = achievementsData.filter((item) => {
    if (selectedFilter === 'All') return true;
    if (selectedFilter === 'Certifications') return false;
    return item.category === selectedFilter;
  });

  const getBadgeStyle = (category: AchievementType) => {
    switch (category) {
      case 'Award':
        return 'bg-[#c4f83e]/15 text-[#c4f83e] border-[#c4f83e]/40';
      case 'Selection':
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35';
      case 'Participation':
        return 'bg-white/10 text-[#e2efe5] border-white/20';
    }
  };

  const getIcon = (category: AchievementType) => {
    switch (category) {
      case 'Award':
        return <Trophy className="w-4 h-4 text-[#c4f83e]" />;
      case 'Selection':
        return <Award className="w-4 h-4 text-emerald-400" />;
      case 'Participation':
        return <CheckCircle className="w-4 h-4 text-[#9fc1a9]" />;
    }
  };

  const filterTabs: { id: FilterTab; label: string; count: number }[] = [
    { id: 'All', label: 'All Milestones', count: achievementsData.length + certificatesData.length },
    { id: 'Award', label: 'Competition Wins', count: achievementsData.filter((a) => a.category === 'Award').length },
    { id: 'Selection', label: 'Selections', count: achievementsData.filter((a) => a.category === 'Selection').length },
    { id: 'Participation', label: 'Hackathons', count: achievementsData.filter((a) => a.category === 'Participation').length },
    { id: 'Certifications', label: 'Certifications', count: certificatesData.length },
  ];

  return (
    <section id="achievements" className="relative py-28 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#c4f83e]/15"
        >
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#c4f83e] font-semibold block mb-2">
              06 // Competitions &amp; Credentials
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Achievements &amp; <span className="text-[#c4f83e] italic">Recognitions</span>
            </h2>
          </div>
          <p className="mt-3 md:mt-0 text-xs sm:text-sm text-[#9fc1a9] max-w-md">
            Verified hackathon awards, national selections, collegiate workshops, and technical training certifications.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {filterTabs.map((tab) => {
            const isActive = selectedFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-mono transition-all border ${
                  isActive
                    ? 'bg-[#c4f83e] text-[#040b06] border-[#c4f83e] font-bold shadow-lime-glow'
                    : 'bg-[#0a1d11]/80 text-[#c5dccb] border-white/10 hover:border-[#c4f83e]/40 hover:text-white'
                }`}
              >
                <span>{tab.label}</span>
                <span className="ml-1.5 text-[10px] opacity-80">({tab.count})</span>
              </button>
            );
          })}
        </div>

        {/* Hackathon & Competition Cards */}
        {showAchievements && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {filteredAchievements.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                className={`forest-glass forest-glass-hover rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-1 ${
                  item.category === 'Award' ? 'border-[#c4f83e]/35' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-semibold border ${getBadgeStyle(
                        item.category
                      )}`}
                    >
                      {getIcon(item.category)}
                      <span>{item.category.toUpperCase()}</span>
                    </div>

                    {item.year && (
                      <div className="flex items-center space-x-1 text-xs font-mono text-[#9fc1a9]">
                        <Calendar className="w-3.5 h-3.5 text-[#c4f83e]" />
                        <span>{item.year}</span>
                      </div>
                    )}
                  </div>

                  <h3 className="font-display text-lg font-bold text-white mb-1 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs font-mono text-[#c4f83e] mb-3">
                    {item.organization}
                  </p>
                  <p className="text-xs sm:text-sm text-[#c5dccb]/85 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {item.certificateImagePath && (
                  <div className="mt-5 pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewItem({
                          title: item.title,
                          subtitle: item.organization,
                          imagePath: item.certificateImagePath,
                          description: item.description,
                        })
                      }
                      className="inline-flex items-center space-x-1.5 text-xs font-mono text-[#e2efe5] hover:text-[#c4f83e] transition-colors"
                    >
                      <ImageIcon className="w-3.5 h-3.5 text-[#c4f83e]" />
                      <span>Inspect Record</span>
                    </button>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {/* Verified Certifications Gallery */}
        {showCerts && (
          <div className="pt-8 border-t border-white/10">
            <div className="flex items-center space-x-2 mb-6">
              <Award className="w-5 h-5 text-[#c4f83e]" />
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                Verified Certifications ({certificatesData.length})
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {certificatesData.map((cert) => (
                <div
                  key={cert.id}
                  onClick={() =>
                    setPreviewItem({
                      title: cert.title,
                      subtitle: `${cert.issuer}${cert.year ? ` • ${cert.year}` : ''}`,
                      imagePath: cert.imagePath,
                      description: cert.description,
                    })
                  }
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setPreviewItem({
                        title: cert.title,
                        subtitle: `${cert.issuer}${cert.year ? ` • ${cert.year}` : ''}`,
                        imagePath: cert.imagePath,
                        description: cert.description,
                      });
                    }
                  }}
                  className="group cursor-pointer rounded-2xl forest-glass forest-glass-hover overflow-hidden flex flex-col justify-between hover:-translate-y-1"
                >
                  <div className="relative aspect-[4/3] w-full bg-[#051009] border-b border-white/10 overflow-hidden">
                    <SafeImage
                      src={cert.imagePath}
                      alt={cert.title}
                      aspectRatioClass="aspect-[4/3]"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      fallback={
                        <div className="w-full h-full p-6 flex flex-col items-center justify-center text-center select-none relative">
                          <div className="absolute inset-0 bg-canopy-grid opacity-60" />
                          <div className="relative z-10 w-12 h-12 rounded-2xl bg-[#c4f83e]/15 border border-[#c4f83e]/35 flex items-center justify-center mb-2.5">
                            <Award className="w-6 h-6 text-[#c4f83e]" />
                          </div>
                          <span className="relative z-10 text-[10px] font-mono text-[#c4f83e] uppercase tracking-widest">
                            {cert.category}
                          </span>
                          <p className="relative z-10 text-xs font-mono text-[#e2efe5] font-semibold mt-1 max-w-[210px] truncate">
                            {cert.issuer}
                          </p>
                        </div>
                      }
                    />

                    <div className="absolute bottom-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="px-2.5 py-1 rounded-full bg-[#c4f83e] text-[#040b06] text-[11px] font-mono font-bold flex items-center space-x-1">
                        <Eye className="w-3.5 h-3.5" />
                        <span>View</span>
                      </span>
                    </div>
                  </div>

                  <div className="p-5 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#9fc1a9]">
                      <span className="truncate pr-2">{cert.issuer}</span>
                      {cert.year && <span className="text-[#c4f83e]">{cert.year}</span>}
                    </div>
                    <h4 className="font-display text-base font-bold text-white group-hover:text-[#c4f83e] transition-colors leading-snug">
                      {cert.title}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Certificate / Record Preview Modal */}
      <AnimatePresence>
        {previewItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
          >
            <div
              className="fixed inset-0 bg-[#040b06]/85 backdrop-blur-md"
              onClick={() => setPreviewItem(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-[#07140c] rounded-3xl max-w-2xl w-full p-6 z-10 border border-[#c4f83e]/30 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <h3 className="font-display font-bold text-white text-lg">
                    {previewItem.title}
                  </h3>
                  <p className="text-xs text-[#c4f83e] font-mono">
                    {previewItem.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="p-1.5 rounded-lg text-[#9fc1a9] hover:text-white hover:bg-white/10"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="rounded-2xl overflow-hidden border border-white/10 aspect-[4/3] bg-[#040b06]">
                <SafeImage
                  src={previewItem.imagePath}
                  alt={previewItem.title}
                  aspectRatioClass="aspect-[4/3]"
                  className="w-full h-full object-contain"
                  fallback={
                    <div className="w-full h-full p-8 flex flex-col items-center justify-center text-center">
                      <div className="w-16 h-16 rounded-2xl bg-[#c4f83e]/15 border border-[#c4f83e]/35 flex items-center justify-center mb-3">
                        <Award className="w-8 h-8 text-[#c4f83e]" />
                      </div>
                      <h4 className="font-display font-bold text-lg text-white">
                        {previewItem.title}
                      </h4>
                      {previewItem.description && (
                        <p className="text-xs sm:text-sm text-[#c5dccb] mt-2 max-w-md">
                          {previewItem.description}
                        </p>
                      )}
                      {previewItem.imagePath && (
                        <code className="text-[11px] font-mono text-[#c4f83e] mt-4 bg-[#0a2213] border border-[#c4f83e]/25 px-3 py-1.5 rounded-lg">
                          Asset path: {previewItem.imagePath}
                        </code>
                      )}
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
