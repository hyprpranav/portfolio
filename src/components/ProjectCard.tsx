import React from 'react';
import { ArrowUpRight, Cpu } from 'lucide-react';
import { Project } from '../data/projects';
import { SafeImage } from './SafeImage';
import { ProjectBlueprintVisual } from './ProjectBlueprintVisual';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  featured?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onSelect,
  featured = false,
}) => {
  const primaryImage = project.imagePaths && project.imagePaths.length > 0 ? project.imagePaths[0] : '';

  return (
    <div
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      className={`group cursor-pointer rounded-3xl flex flex-col overflow-hidden forest-glass forest-glass-hover hover:-translate-y-1.5 ${
        featured ? 'border-[#c4f83e]/25' : ''
      }`}
    >
      {/* Visual Header */}
      <div
        className={`relative w-full overflow-hidden border-b border-white/10 bg-[#051009] ${
          featured ? 'aspect-[16/10]' : 'aspect-video'
        }`}
      >
        <SafeImage
          src={primaryImage}
          alt={project.title}
          aspectRatioClass={featured ? 'aspect-[16/10]' : 'aspect-video'}
          className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
          fallback={
            <ProjectBlueprintVisual
              projectId={project.id}
              category={project.category}
              title={project.title}
            />
          }
        />

        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#040b06]/85 to-transparent pointer-events-none" />

        {/* Lab Category & Status Badges */}
        <div className="absolute top-3 left-3 z-10 pointer-events-none">
          <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold uppercase tracking-wider bg-[#040b06]/85 text-[#c4f83e] backdrop-blur-md border border-[#c4f83e]/35">
            {project.category}
          </span>
        </div>

        <div className="absolute top-3 right-3 z-10 pointer-events-none">
          <span className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-[#040b06]/85 text-[#e2efe5] backdrop-blur-md border border-white/15">
            {project.status}
          </span>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <h3
              className={`font-display font-bold text-white group-hover:text-[#c4f83e] transition-colors leading-snug ${
                featured ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'
              }`}
            >
              {project.title}
            </h3>
            <div className="p-1.5 rounded-xl bg-[#0e2818] border border-white/10 text-[#9fc1a9] group-hover:text-[#040b06] group-hover:bg-[#c4f83e] group-hover:border-[#c4f83e] transition-colors flex-shrink-0">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#c5dccb]/85 line-clamp-3 leading-relaxed">
            {project.shortDescription}
          </p>
        </div>

        <div className="pt-5 mt-5 border-t border-white/10 flex flex-col gap-3.5">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, featured ? 4 : 3).map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-[#0a2213] text-[#e2efe5] text-[11px] font-mono border border-emerald-500/20"
              >
                <Cpu className="w-3 h-3 text-[#c4f83e]" />
                <span>{tech}</span>
              </span>
            ))}
            {project.technologies.length > (featured ? 4 : 3) && (
              <span className="px-2 py-0.5 rounded-full bg-[#07160d] text-[#9fc1a9] text-[10px] font-mono border border-white/10">
                +{project.technologies.length - (featured ? 4 : 3)}
              </span>
            )}
          </div>

          <div className="w-full py-2.5 px-3 rounded-xl text-xs font-mono font-bold text-[#e2efe5] bg-[#0a2213]/85 group-hover:bg-[#c4f83e] group-hover:text-[#040b06] transition-colors text-center border border-[#c4f83e]/20 group-hover:border-[#c4f83e]">
            Enter Lab Specification
          </div>
        </div>
      </div>
    </div>
  );
};
