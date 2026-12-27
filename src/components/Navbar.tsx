import { MouseEvent, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { path: '/projects', sectionId: 'projects', label: 'Projects' },
  { path: '/skills', sectionId: 'credentials', label: 'Skills' },
  { path: '/process', sectionId: 'process', label: 'Process' },
  { path: '/github', sectionId: 'open-source', label: 'GitHub' },
  { path: '/contact', sectionId: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigateTo = (
    e: MouseEvent<HTMLAnchorElement>,
    path: string,
    sectionId: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    if (window.location.pathname !== path) {
      window.history.pushState(null, '', path);
    }
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#080808]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
        {/* Zone 1: Brand logo mark and single-line wordmark */}
        <a
          href="/"
          onClick={(e) => navigateTo(e, '/', 'top')}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
        >
          <img
            src="/src/assets/images/mg_logo_transparent.png"
            alt="MG spiderweb emblem"
            referrerPolicy="no-referrer"
            className="h-8 w-8 object-contain"
          />
          <span className="allo-sharp text-xl font-black tracking-[0.04em] text-[#f5f3ef] transition-colors hover:text-[#df252b]">
            MARC GIAN
          </span>
        </a>

        {/* Zone 2: 5 single-line nav links with clean hash-free paths */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.path}
              onClick={(e) => navigateTo(e, link.path, link.sectionId)}
              className="allo-round text-xs font-medium tracking-[0.06em] uppercase text-[#a1a1aa] whitespace-nowrap shrink-0 transition-colors hover:text-[#f5f3ef] underline-offset-4 hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="allo-round hidden sm:inline-flex items-center justify-center rounded-sm border border-[#c81e24]/80 bg-[#c81e24]/10 px-4 py-2 text-xs font-semibold tracking-[0.06em] uppercase text-[#f5f3ef] whitespace-nowrap shrink-0 transition-colors hover:bg-[#c81e24] hover:border-[#c81e24]"
          >
            GitHub Profile
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/10 text-[#f5f3ef] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/[0.08] bg-[#0b0b0b] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.path}
                onClick={(e) => navigateTo(e, link.path, link.sectionId)}
                className="allo-round flex min-h-[44px] items-center border-b border-white/[0.05] text-sm font-medium tracking-[0.06em] uppercase text-[#d4d4d8] transition-colors hover:text-[#df252b]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="allo-round mt-3 inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#c81e24] px-4 py-2 text-xs font-semibold tracking-[0.06em] uppercase text-white"
            >
              GitHub Profile
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
