import { ArrowRight } from 'lucide-react';
import { ProjectCategory, ProjectItem } from '../data/portfolio';
import ProjectCard from './ProjectCard';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  activeFilter: ProjectCategory;
  onFilterChange: (filter: ProjectCategory) => void;
  showAll: boolean;
  onToggleShowAll: () => void;
  activeSkill: string | null;
  onClearSkill: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'systems', label: 'Systems & CV' },
  { id: 'web', label: 'Web & PWA' },
  { id: 'clients', label: 'Client Sites' },
];

export default function ProjectsSection({
  projects,
  activeFilter,
  onFilterChange,
  showAll,
  onToggleShowAll,
  activeSkill,
  onClearSkill,
  onSelectProject,
}: ProjectsSectionProps) {
  const filtered = projects.filter((p) => {
    const matchesCategory = activeFilter === 'all' || p.category === activeFilter;
    if (!matchesCategory) return false;
    if (!activeSkill) return true;
    const token = activeSkill.toLowerCase().split('/')[0].trim();
    return (
      p.stack.some((s) => s.toLowerCase().includes(token)) ||
      p.primaryLanguage.toLowerCase().includes(token) ||
      p.summary.toLowerCase().includes(token)
    );
  });

  const isFeaturedLayout = activeFilter === 'all' && !showAll && !activeSkill;
  const visibleProjects = isFeaturedLayout
    ? filtered.filter((p) => p.featured)
    : filtered;

  return (
    <section
      id="projects"
      className="border-b border-white/[0.08] bg-[#080808] py-14 sm:py-18"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-baseline gap-4">
            <h2 className="allo-sharp text-3xl font-black uppercase tracking-[-0.02em] text-[#f5f3ef] sm:text-4xl">
              Selected Projects
            </h2>
            <span className="allo-round allo-tabular text-xs font-medium text-[#71717a]">
              {visibleProjects.length} of {filtered.length}{' '}
              {filtered.length === 1 ? 'project' : 'projects'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div
              role="tablist"
              aria-label="Filter projects"
              className="flex flex-wrap items-center gap-1 rounded-sm bg-[#121212] p-1"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onFilterChange(tab.id)}
                    className={`allo-round min-h-[34px] rounded-[2px] px-3 py-1.5 text-[11px] font-semibold tracking-[0.04em] uppercase whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? 'bg-[#c81e24] text-white'
                        : 'text-[#a1a1aa] hover:text-[#f5f3ef]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {activeFilter === 'all' && !activeSkill && (
              <button
                type="button"
                onClick={onToggleShowAll}
                className="allo-round group inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.08em] uppercase text-[#d4d4d8] whitespace-nowrap shrink-0 transition-colors hover:text-[#df252b]"
              >
                {showAll ? 'Show Highlights' : 'View All Projects'}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            )}
          </div>
        </div>

        {activeSkill && (
          <div className="allo-body mt-4 flex items-center justify-between gap-4 border-b border-white/[0.06] pb-3 text-xs text-[#a1a1aa]">
            <span>
              Filtered by skill: <span className="allo-round font-semibold text-[#f5f3ef]">{activeSkill}</span>
            </span>
            <button
              type="button"
              onClick={onClearSkill}
              className="allo-round font-semibold tracking-[0.06em] uppercase text-[#df252b] hover:underline"
            >
              Clear filter
            </button>
          </div>
        )}

        {visibleProjects.length > 0 ? (
          <div
            className={`mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 ${
              isFeaturedLayout && visibleProjects.length === 5
                ? 'lg:grid-cols-6'
                : 'lg:grid-cols-3'
            }`}
          >
            {visibleProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
                className={
                  isFeaturedLayout && visibleProjects.length === 5
                    ? idx < 3
                      ? 'lg:col-span-2'
                      : 'lg:col-span-3'
                    : ''
                }
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-sm border border-white/[0.08] bg-[#101010] p-10 text-center">
            <p className="allo-body text-sm text-[#b4b4bd]">
              No projects match this skill filter yet.
            </p>
            <button
              type="button"
              onClick={() => {
                onClearSkill();
                onFilterChange('all');
              }}
              className="allo-round mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.06em] uppercase text-[#df252b] hover:underline"
            >
              Reset all filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
