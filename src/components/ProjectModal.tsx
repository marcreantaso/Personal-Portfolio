import { useEffect, useState } from 'react';
import { ArrowUpRight, BookOpen, GitFork, Github, Star, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-sm border border-white/[0.12] bg-[#0f0f0f] text-[#f5f3ef] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/[0.08] bg-[#0f0f0f]/95 px-6 py-4 backdrop-blur-md">
          <div className="flex min-w-0 items-baseline gap-2.5 text-xs tracking-[0.08em] uppercase text-[#a1a1aa]">
            <span className="allo-sharp allo-tabular text-base font-black leading-none text-[#df252b]">
              {project.index}.
            </span>
            <span className="allo-round truncate">{project.subtitle}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-white/15 text-[#d4d4d8] transition-colors hover:border-[#df252b] hover:bg-[#c81e24] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Media header */}
        {project.image && !imgFailed && (
          <div
            className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08]"
            style={{ backgroundColor: project.imageBg || '#080808' }}
          >
            <img
              src={project.image}
              alt={project.imageAlt || project.title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className={`h-full w-full ${
                project.imageFit === 'contain' ? 'object-contain' : 'object-cover'
              }`}
            />
            {project.imageFit !== 'contain' && (
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-transparent to-transparent" />
            )}
          </div>
        )}

        {/* Body */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2
              id="case-study-title"
              className="allo-sharp text-3xl font-black uppercase leading-none tracking-[-0.02em] text-[#f5f3ef] sm:text-4xl"
            >
              {project.title}
            </h2>

            <div className="allo-tabular flex items-center gap-4 text-xs text-[#a1a1aa]">
              {project.year && <span>{project.year}</span>}
              {typeof project.stars === 'number' && (
                <span className="inline-flex items-center gap-1 border-l border-white/15 pl-4">
                  <Star className="h-3.5 w-3.5 text-[#df252b]" aria-hidden="true" />
                  {project.stars}
                </span>
              )}
              {typeof project.forks === 'number' && (
                <span className="inline-flex items-center gap-1 border-l border-white/15 pl-4">
                  <GitFork className="h-3.5 w-3.5 text-[#a1a1aa]" aria-hidden="true" />
                  {project.forks}
                </span>
              )}
            </div>
          </div>

          {(project.role || project.award) && (
            <div className="allo-round mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#a1a1aa]">
              {project.role && <span>Role: {project.role}</span>}
              {project.award && (
                <span className="border-l border-white/15 pl-4 text-[#df252b]">{project.award}</span>
              )}
            </div>
          )}

          <p className="allo-body mt-5 text-sm leading-relaxed text-[#d4d4d8]">{project.summary}</p>

          <div className="mt-7 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
            <div>
              <h3 className="allo-round text-xs font-bold tracking-[0.08em] uppercase text-[#df252b]">
                Problem
              </h3>
              <p className="allo-body mt-2 text-sm leading-relaxed text-[#b4b4bd]">
                {project.problem}
              </p>
            </div>
            <div>
              <h3 className="allo-round text-xs font-bold tracking-[0.08em] uppercase text-[#df252b]">
                Solution
              </h3>
              <p className="allo-body mt-2 text-sm leading-relaxed text-[#b4b4bd]">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="mt-7 border-t border-white/[0.08] pt-6">
            <h3 className="allo-round text-xs font-bold tracking-[0.08em] uppercase text-[#f5f3ef]">
              Key Engineering Decisions
            </h3>
            <ul className="mt-3 space-y-2.5">
              {project.decisions.map((decision, idx) => (
                <li key={idx} className="allo-body flex items-start gap-3 text-sm text-[#b4b4bd]">
                  <span className="allo-sharp allo-tabular mt-0.5 text-xs font-bold text-[#df252b]">
                    {idx + 1}.
                  </span>
                  <span className="leading-relaxed">{decision}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 border-t border-white/[0.08] pt-6">
            <h3 className="allo-round text-xs font-bold tracking-[0.08em] uppercase text-[#a1a1aa]">
              Tech Stack
            </h3>
            <p className="allo-soft mt-2 text-xs leading-relaxed text-[#f5f3ef]">
              {project.stack.join(', ')}
            </p>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="allo-round inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-[#c81e24] px-5 py-2.5 text-xs font-semibold tracking-[0.06em] uppercase text-white transition-colors hover:bg-[#df252b]"
              >
                Live Site
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="allo-round inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-white/20 bg-white/[0.03] px-5 py-2.5 text-xs font-semibold tracking-[0.06em] uppercase text-[#f5f3ef] transition-colors hover:border-white/40 hover:bg-white/[0.08]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                Source Code
              </a>
            )}
            {project.paperUrl && (
              <a
                href={project.paperUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="allo-round inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-[#c81e24]/50 px-5 py-2.5 text-xs font-semibold tracking-[0.06em] uppercase text-[#f5f3ef] transition-colors hover:border-[#df252b] hover:bg-[#c81e24]/15"
              >
                <BookOpen className="h-3.5 w-3.5 text-[#df252b]" aria-hidden="true" />
                Read Paper
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
