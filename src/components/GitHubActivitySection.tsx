import { ArrowUpRight, GitFork, RefreshCw, Star } from 'lucide-react';
import { GitHubRepoSummary, LANGUAGE_COLORS, PROFILE } from '../data/portfolio';

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface GitHubActivitySectionProps {
  repos: GitHubRepoSummary[];
  totalContributions: number;
  contributions: ContributionDay[];
  isLoading: boolean;
  onRefresh: () => void;
}

const LEVEL_COLORS = [
  '#141414',
  '#3e0c0e',
  '#6f1115',
  '#a6161c',
  '#df252b',
];

function formatShortDate(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso.slice(0, 10);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function GitHubActivitySection({
  repos,
  totalContributions,
  contributions,
  isLoading,
  onRefresh,
}: GitHubActivitySectionProps) {
  const weeks: ContributionDay[][] = [];
  for (let i = 0; i < contributions.length; i += 7) {
    weeks.push(contributions.slice(i, i + 7));
  }

  return (
    <section
      id="open-source"
      className="border-b border-white/[0.08] bg-[#080808] py-14 sm:py-18"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* Section header */}
        <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="allo-sharp text-3xl font-black uppercase tracking-[-0.02em] text-[#f5f3ef] sm:text-4xl">
              GitHub Repositories
            </h2>
            <p className="allo-body mt-1 text-xs text-[#a1a1aa]">
              Public repositories from{' '}
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="allo-round font-semibold text-[#f5f3ef] underline-offset-4 hover:text-[#df252b] hover:underline"
              >
                @{PROFILE.username}
              </a>
              {', '}
              <span className="allo-tabular font-bold text-[#df252b]">
                {totalContributions}
              </span>{' '}
              contributions in the last year
            </p>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            disabled={isLoading}
            className="allo-round inline-flex min-h-[38px] items-center gap-2 self-start rounded-sm border border-white/15 bg-[#101010] px-4 py-2 text-[11px] font-semibold tracking-[0.06em] uppercase text-[#d4d4d8] transition-colors hover:border-[#df252b]/70 hover:text-white disabled:opacity-60 sm:self-auto"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            {isLoading ? 'Syncing' : 'Refresh GitHub'}
          </button>
        </div>

        {/* Contribution heatmap strip */}
        {weeks.length > 0 && (
          <div className="mt-7 overflow-x-auto pb-2">
            <div className="inline-flex min-w-full flex-col gap-2 rounded-sm border border-white/[0.06] bg-[#0c0c0c] p-4 sm:p-5">
              <div className="allo-round flex items-center justify-between gap-4 text-[10px] tracking-[0.08em] uppercase text-[#71717a]">
                <span>Contribution Activity, Last 12 Months</span>
                <div className="flex items-center gap-1.5">
                  <span>Less</span>
                  {LEVEL_COLORS.map((c, idx) => (
                    <span
                      key={idx}
                      className="inline-block h-2.5 w-2.5 rounded-[1px]"
                      style={{ backgroundColor: c }}
                    />
                  ))}
                  <span>More</span>
                </div>
              </div>

              <div className="flex gap-[3px]" role="img" aria-label={`${totalContributions} GitHub contributions in the last year`}>
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-[3px]">
                    {week.map((day) => (
                      <span
                        key={day.date}
                        title={`${day.date}: ${day.count} contributions`}
                        className="block h-[10px] w-[10px] rounded-[1px] sm:h-[11px] sm:w-[11px]"
                        style={{ backgroundColor: LEVEL_COLORS[day.level] || LEVEL_COLORS[0] }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Repository table */}
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="allo-round border-b border-white/[0.08] text-[10px] font-bold tracking-[0.1em] uppercase text-[#71717a]">
                <th className="py-3 pr-4">Repository</th>
                <th className="py-3 px-4">Language</th>
                <th className="py-3 px-4 text-right">Stars</th>
                <th className="py-3 px-4 text-right">Forks</th>
                <th className="py-3 px-4 text-right">Updated</th>
                <th className="py-3 pl-4 text-right">Link</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {repos.map((repo) => {
                const lang = repo.language || 'Code';
                const langColor = LANGUAGE_COLORS[lang] || '#a1a1aa';
                return (
                  <tr
                    key={repo.name}
                    className="group transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="py-4 pr-4">
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="allo-editorial text-sm font-bold text-[#f5f3ef] transition-colors group-hover:text-[#df252b]"
                      >
                        {repo.name}
                      </a>
                      {repo.description && (
                        <p className="allo-body mt-0.5 max-w-xl text-xs leading-relaxed text-[#8a8a93]">
                          {repo.description}
                        </p>
                      )}
                    </td>
                    <td className="allo-round py-4 px-4 text-xs text-[#d4d4d8]">
                      <span className="inline-flex items-center gap-2 whitespace-nowrap">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: langColor }}
                          aria-hidden="true"
                        />
                        {lang}
                      </span>
                    </td>
                    <td className="allo-tabular py-4 px-4 text-right text-xs text-[#a1a1aa]">
                      <span className="inline-flex items-center justify-end gap-1">
                        <Star className="h-3 w-3 text-[#71717a]" aria-hidden="true" />
                        {repo.stargazers_count}
                      </span>
                    </td>
                    <td className="allo-tabular py-4 px-4 text-right text-xs text-[#a1a1aa]">
                      <span className="inline-flex items-center justify-end gap-1">
                        <GitFork className="h-3 w-3 text-[#71717a]" aria-hidden="true" />
                        {repo.forks_count}
                      </span>
                    </td>
                    <td className="allo-tabular py-4 px-4 text-right text-xs text-[#8a8a93] whitespace-nowrap">
                      {formatShortDate(repo.pushed_at)}
                    </td>
                    <td className="py-4 pl-4 text-right">
                      <a
                        href={repo.homepage || repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="allo-round inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.06em] uppercase text-[#d4d4d8] whitespace-nowrap transition-colors hover:text-[#df252b]"
                      >
                        {repo.homepage ? 'Live' : 'Repo'}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
