import React, { useEffect, useState } from 'react';
import { X, ExternalLink, Github, Cpu, Layers, HelpCircle, Lightbulb, Compass, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '../data/projects';
import { SafeImage } from './SafeImage';
import { ProjectBlueprintVisual } from './ProjectBlueprintVisual';

interface ProjectDetailsProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetails: React.FC<ProjectDetailsProps> = ({ project, onClose }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [project]);

  useEffect(() => {
    if (!project) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const images = project?.imagePaths && project.imagePaths.length > 0 ? project.imagePaths : [];
  const currentImage = images[activeImageIndex] || '';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="fixed inset-0 bg-[#040b06]/85 backdrop-blur-md"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-4xl max-h-[90vh] bg-[#07140c] rounded-3xl shadow-2xl border border-[#c4f83e]/30 z-10 flex flex-col overflow-hidden my-auto"
          >
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-white/10 flex items-start justify-between bg-[#040b06]/80">
              <div className="space-y-1.5 pr-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold uppercase bg-[#c4f83e]/15 text-[#c4f83e] border border-[#c4f83e]/35">
                    {project.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#0e2818] text-[#e2efe5] border border-white/10">
                    STATUS: {project.status}
                  </span>
                </div>
                <h2 id="project-modal-title" className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {project.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl text-[#9fc1a9] hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-8 overflow-y-auto space-y-7 flex-1">
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#040b06]">
                <div className="w-full aspect-video sm:aspect-[21/9] max-h-[340px]">
                  <SafeImage
                    src={currentImage}
                    alt={`${project.title} diagram`}
                    aspectRatioClass="aspect-video"
                    className="w-full h-full object-cover"
                    fallback={
                      <ProjectBlueprintVisual
                        projectId={project.id}
                        category={project.category}
                        title={project.title}
                      />
                    }
                  />
                </div>

                {images.length > 1 && (
                  <div className="p-3 bg-[#051009] border-t border-white/10 flex items-center space-x-2 overflow-x-auto">
                    <span className="text-[11px] font-mono text-[#749e82] mr-2">GALLERY:</span>
                    {images.map((img, idx) => (
                      <button
                        key={img}
                        type="button"
                        onClick={() => setActiveImageIndex(idx)}
                        className={`px-3 py-1 text-xs font-mono rounded-lg border transition-colors ${
                          activeImageIndex === idx
                            ? 'bg-[#c4f83e] text-[#040b06] border-[#c4f83e] font-bold'
                            : 'bg-[#0a1d11] text-[#e2efe5] border-white/10 hover:border-[#c4f83e]/40'
                        }`}
                      >
                        View 0{idx + 1}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-[#c4f83e] font-bold">
                  <Layers className="w-4 h-4" />
                  <span>Project Overview</span>
                </div>
                <p className="text-sm sm:text-base text-[#e2efe5]/90 leading-relaxed">
                  {project.fullDescription}
                </p>
              </div>

              {(project.problemStatement || project.solution) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.problemStatement && (
                    <div className="p-5 rounded-2xl bg-rose-950/25 border border-rose-500/25 space-y-2">
                      <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-rose-300 font-bold">
                        <HelpCircle className="w-4 h-4 text-rose-400" />
                        <span>Problem Statement</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#e2efe5]/85 leading-relaxed">
                        {project.problemStatement}
                      </p>
                    </div>
                  )}

                  {project.solution && (
                    <div className="p-5 rounded-2xl bg-[#0e2818]/75 border border-[#c4f83e]/30 space-y-2">
                      <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-[#c4f83e] font-bold">
                        <Lightbulb className="w-4 h-4 text-[#c4f83e]" />
                        <span>Engineering Solution</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#e2efe5]/90 leading-relaxed">
                        {project.solution}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {project.workingPrinciple && (
                <div className="p-5 rounded-2xl forest-glass space-y-2">
                  <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-emerald-300 font-bold">
                    <Compass className="w-4 h-4 text-emerald-400" />
                    <span>Working Principle &amp; Operation</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#e2efe5]/85 leading-relaxed">
                    {project.workingPrinciple}
                  </p>
                </div>
              )}

              {(project.hardwareComponents || project.softwareComponents) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.hardwareComponents && project.hardwareComponents.length > 0 && (
                    <div className="p-5 rounded-2xl forest-glass">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-white font-bold mb-3 flex items-center space-x-2">
                        <Cpu className="w-4 h-4 text-[#c4f83e]" />
                        <span>Hardware Components</span>
                      </h4>
                      <ul className="space-y-2 text-xs text-[#e2efe5]/85 font-mono">
                        {project.hardwareComponents.map((item) => (
                          <li key={item} className="flex items-center space-x-2">
                            <CheckCircle className="w-3.5 h-3.5 text-[#c4f83e] flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.softwareComponents && project.softwareComponents.length > 0 && (
                    <div className="p-5 rounded-2xl forest-glass">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-white font-bold mb-3 flex items-center space-x-2">
                        <Layers className="w-4 h-4 text-emerald-400" />
                        <span>Software &amp; Firmware</span>
                      </h4>
                      <ul className="space-y-2 text-xs text-[#e2efe5]/85 font-mono">
                        {project.softwareComponents.map((item) => (
                          <li key={item} className="flex items-center space-x-2">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              <div className="space-y-2.5">
                <span className="text-xs font-mono uppercase tracking-wider text-[#9fc1a9] font-bold block">
                  Applied Technologies &amp; Tooling
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-[#0a2213] text-[#f4f9f5] text-xs font-mono border border-[#c4f83e]/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {(project.githubUrl || project.demoUrl) && (
                <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#0e2818] text-white text-xs font-mono hover:bg-[#153b23] border border-white/15 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>View Source Repository</span>
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#c4f83e] text-[#040b06] text-xs font-mono font-bold hover:bg-[#d9f99d] transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Project Demo</span>
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-white/10 bg-[#040b06] flex items-center justify-between text-xs font-mono text-[#749e82]">
              <span>LAB_ID: {project.id}</span>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-1.5 rounded-lg bg-[#0e2818] border border-white/15 text-white hover:border-[#c4f83e]/50 font-semibold transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
