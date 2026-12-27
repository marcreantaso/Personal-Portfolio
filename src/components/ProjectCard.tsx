import { useState } from 'react';
import { ArrowRight, Code2, Cpu, Globe, Layers } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  className?: string;
}

function ArchitecturalPreview({ project }: { project: ProjectItem }) {
  const Icon =
    project.category === 'systems'
      ? Cpu
      : project.category === 'clients'
        ? Globe
        : project.id === 'cadet'
          ? Layers
          : Code2;

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#101010] p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full"
        style={{
          background: `radial-gradient(circle, ${project.visualAccent}44 0%, transparent 72%)`,
        }}
      />

      <div className="allo-round relative flex items-center justify-between text-[11px] font-medium text-[#a1a1aa]">
        <span>{project.primaryLanguage}</span>
        <Icon className="h-4 w-4 text-[#df252b]" aria-hidden="true" />
      </div>

      <div className="relative">
        <p className="allo-sharp text-2xl font-black uppercase leading-[0.95] tracking-[-0.02em] text-[#f5f3ef] transition-colors group-hover:text-white sm:text-3xl">
          {project.title}
        </p>
        <p className="allo-body mt-2 line-clamp-2 text-xs leading-relaxed text-[#a1a1aa]">
          {project.subtitle}
        </p>
      </div>
    </div>
  );
}

export default function ProjectCard({ project, onSelect, className = '' }: ProjectCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(project.image && !imgFailed);
  const isContain = project.imageFit === 'contain';

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      className={`group flex flex-col text-left focus-visible:outline-2 focus-visible:outline-[#df252b] ${className}`}
    >
      <div
        className="relative aspect-[16/10] w-full overflow-hidden rounded-[3px] border border-white/[0.08]"
        style={{ backgroundColor: project.imageBg || '#101010' }}
      >
        {showImage ? (
          <img
            src={project.image}
            alt={project.imageAlt || project.title}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className={`h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
              isContain ? 'object-contain' : 'object-cover'
            }`}
          />
        ) : (
          <ArchitecturalPreview project={project} />
        )}

        {!isContain && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80 transition-opacity duration-200 group-hover:opacity-45"
          />
        )}
      </div>

      {/* Editorial caption row with natural index, title, subtitle, and arrow */}
      <div className="mt-3.5 flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-baseline gap-3">
          <span className="allo-sharp allo-tabular text-xl font-black leading-none text-[#df252b] shrink-0">
            {project.index}.
          </span>
          <div className="min-w-0">
            <h3 className="allo-editorial truncate text-sm font-bold tracking-[0.03em] uppercase text-[#f5f3ef] transition-colors group-hover:text-white">
              {project.title}
            </h3>
            <p className="allo-round mt-0.5 truncate text-[11px] tracking-[0.04em] uppercase text-[#a1a1aa]">
              {project.subtitle}, {project.primaryLanguage}
            </p>
          </div>
        </div>

        <ArrowRight
          className="mt-1 h-4 w-4 shrink-0 text-[#71717a] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#df252b]"
          aria-hidden="true"
        />
      </div>
    </button>
  );
}
