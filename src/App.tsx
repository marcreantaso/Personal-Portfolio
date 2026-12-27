import { useCallback, useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsSection from './components/ProjectsSection';
import EditorialTriptych from './components/EditorialTriptych';
import GitHubActivitySection from './components/GitHubActivitySection';
import ContactFooter from './components/ContactFooter';
import ProjectModal from './components/ProjectModal';
import {
  FALLBACK_GITHUB_REPOS,
  GitHubRepoSummary,
  PROFILE,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from './data/portfolio';

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

function buildFallbackHeatmap(total: number): ContributionDay[] {
  const days: ContributionDay[] = [];
  const today = new Date();
  let remaining = total;
  const countDays = 364;
  for (let i = countDays - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const seed = (i * 2654435761) >>> 0;
    const wave = Math.sin(i * 0.14) + Math.cos(i * 0.045);
    const raw = (seed % 100) / 100;
    let count = 0;
    if (remaining > 0 && raw > 0.42 - wave * 0.1) {
      count = Math.min(remaining, Math.max(1, Math.floor((seed % 7) + (wave > 0.8 ? 3 : 0))));
      remaining -= count;
    }
    const level: 0 | 1 | 2 | 3 | 4 =
      count === 0 ? 0 : count <= 1 ? 1 : count <= 3 ? 2 : count <= 5 ? 3 : 4;
    days.push({
      date: d.toISOString().slice(0, 10),
      count,
      level,
    });
  }
  return days;
}

export default function App() {
  const [repos, setRepos] = useState<GitHubRepoSummary[]>(FALLBACK_GITHUB_REPOS);
  const [contributions, setContributions] = useState<ContributionDay[]>(() =>
    buildFallbackHeatmap(PROFILE.contributionsLastYear)
  );
  const [totalContributions, setTotalContributions] = useState<number>(
    PROFILE.contributionsLastYear
  );
  const [isSyncing, setIsSyncing] = useState(false);

  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const syncGitHubData = useCallback(async () => {
    setIsSyncing(true);
    try {
      const [reposRes, contribRes] = await Promise.allSettled([
        fetch(
          `https://api.github.com/users/${PROFILE.username}/repos?per_page=100&sort=pushed`,
          { headers: { Accept: 'application/vnd.github+json' } }
        ),
        fetch(
          `https://github-contributions-api.jogruber.de/v4/${PROFILE.username}?y=last`
        ),
      ]);

      if (reposRes.status === 'fulfilled' && reposRes.value.ok) {
        const data = await reposRes.value.json();
        if (Array.isArray(data) && data.length > 0) {
          setRepos(
            data.map((r: GitHubRepoSummary) => ({
              name: r.name,
              description: r.description,
              html_url: r.html_url,
              homepage: r.homepage,
              language: r.language,
              stargazers_count: r.stargazers_count,
              forks_count: r.forks_count,
              pushed_at: r.pushed_at,
              size: r.size,
            }))
          );
        }
      }

      if (contribRes.status === 'fulfilled' && contribRes.value.ok) {
        const contribData = await contribRes.value.json();
        if (contribData?.total?.lastYear) {
          setTotalContributions(contribData.total.lastYear);
        }
        if (Array.isArray(contribData?.contributions) && contribData.contributions.length > 0) {
          setContributions(contribData.contributions);
        }
      }
    } finally {
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    syncGitHubData();
  }, [syncGitHubData]);

  // Support clean hash-free section routes (/projects, /skills, /process, /github, /contact)
  useEffect(() => {
    const pathToSection: Record<string, string> = {
      '/projects': 'projects',
      '/skills': 'credentials',
      '/process': 'process',
      '/github': 'open-source',
      '/contact': 'contact',
    };

    const scrollForPath = () => {
      const path = window.location.pathname;
      if (window.location.hash) {
        const hashId = window.location.hash.slice(1);
        const mappedPath =
          Object.entries(pathToSection).find(([, id]) => id === hashId)?.[0] || '/';
        window.history.replaceState(null, '', mappedPath);
        const el = document.getElementById(hashId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      const sectionId = pathToSection[path];
      if (sectionId) {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (path === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    scrollForPath();
    window.addEventListener('popstate', scrollForPath);
    return () => window.removeEventListener('popstate', scrollForPath);
  }, []);

  // Hydrate live stars/forks from GitHub repos into project case studies
  const enrichedProjects = useMemo(() => {
    const repoMap = new Map(repos.map((r) => [r.name.toLowerCase(), r]));
    return PROJECTS.map((project) => {
      const repoName = project.repoUrl?.split('/').pop()?.toLowerCase();
      const liveRepo = repoName ? repoMap.get(repoName) : undefined;
      if (!liveRepo) return project;
      return {
        ...project,
        stars: liveRepo.stargazers_count,
        forks: liveRepo.forks_count,
      };
    });
  }, [repos]);

  const handleSelectSkill = (skill: string) => {
    setActiveSkill((prev) => (prev === skill ? null : skill));
    setActiveFilter('all');
    setShowAllProjects(true);
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] text-[#f5f3ef]">
      <Navbar />

      <main>
        <Hero
          repoCount={repos.length}
          contributionsCount={totalContributions}
        />

        <ProjectsSection
          projects={enrichedProjects}
          activeFilter={activeFilter}
          onFilterChange={(f) => {
            setActiveFilter(f);
            if (f !== 'all') setShowAllProjects(true);
          }}
          showAll={showAllProjects}
          onToggleShowAll={() => setShowAllProjects((prev) => !prev)}
          activeSkill={activeSkill}
          onClearSkill={() => setActiveSkill(null)}
          onSelectProject={setSelectedProject}
        />

        <EditorialTriptych
          activeSkill={activeSkill}
          onSelectSkill={handleSelectSkill}
        />

        <GitHubActivitySection
          repos={repos}
          totalContributions={totalContributions}
          contributions={contributions}
          isLoading={isSyncing}
          onRefresh={syncGitHubData}
        />
      </main>

      <ContactFooter />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
