import React from 'react';
import { GraduationCap, Calendar, MapPin, Award, CheckCircle2 } from 'lucide-react';
import { educationData } from '../data/education';

export const Education: React.FC = () => {
  return (
    <section id="education" className="relative py-24 bg-[#07090e] border-b border-slate-800/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-slate-800/80 pb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-400 font-semibold block mb-2">
              06 // Academic Record
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Education
            </h2>
          </div>
          <div className="mt-3 md:mt-0 font-mono text-xs text-slate-400 bg-slate-900/80 border border-slate-800 px-3.5 py-1.5 rounded-lg self-start md:self-auto">
            UNDERGRADUATE CURRICULUM
          </div>
        </div>

        {/* Education Highlight Card */}
        <div className="max-w-4xl mx-auto glass-panel rounded-3xl p-7 sm:p-9 relative overflow-hidden">
          <div
            className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-15 pointer-events-none"
            style={{ background: 'radial-gradient(circle, #10b981 0%, transparent 70%)' }}
          />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-7 border-b border-slate-800/80">
            <div className="flex items-start space-x-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/10 border border-emerald-500/35 text-emerald-300 flex items-center justify-center flex-shrink-0 shadow-glow-sm">
                <GraduationCap className="w-7 h-7" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  {educationData.institution}
                </h3>
                <p className="text-sm font-semibold text-emerald-400 font-mono">
                  {educationData.degree}
                </p>
                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 pt-1">
                  <span className="flex items-center space-x-1.5">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{educationData.duration}</span>
                  </span>
                  <span className="flex items-center space-x-1.5">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{educationData.location}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* CGPA Metric Badge */}
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-left sm:text-center self-start sm:self-auto flex-shrink-0">
              <div className="flex items-center space-x-1.5 text-[10px] font-mono text-emerald-300 font-semibold uppercase sm:justify-center">
                <Award className="w-3.5 h-3.5" />
                <span>Cumulative GPA</span>
              </div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                {educationData.cgpa}
              </div>
            </div>
          </div>

          {/* Highlights */}
          <div className="relative z-10 pt-7">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold mb-4">
              Academic &amp; Applied Highlights
            </h4>
            <div className="space-y-3">
              {educationData.highlights.map((highlight) => (
                <div
                  key={highlight}
                  className="flex items-start space-x-3 text-xs sm:text-sm text-slate-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
