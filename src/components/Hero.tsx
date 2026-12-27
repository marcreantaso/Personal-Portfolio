import { useState } from 'react';
import { Globe } from 'lucide-react';
import { HERO_STATS, PROFILE } from '../data/portfolio';
import { CompassMark, RegistrationMark } from './EditorialMarks';

interface HeroProps {
  repoCount: number;
  contributionsCount: number;
}

export default function Hero({ repoCount, contributionsCount }: HeroProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);

  const stats = [
    {
      value: `${contributionsCount}+`,
      label: HERO_STATS[0].label,
      sublabel: HERO_STATS[0].sublabel,
    },
    {
      value: String(repoCount || 7),
      label: HERO_STATS[1].label,
      sublabel: HERO_STATS[1].sublabel,
    },
    {
      value: HERO_STATS[2].value,
      label: HERO_STATS[2].label,
      sublabel: HERO_STATS[2].sublabel,
    },
  ];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#080808]"
    >
      {/* Ambient crimson studio rim glow behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 52% 40%, rgba(200, 30, 36, 0.24) 0%, rgba(120, 14, 18, 0.14) 30%, rgba(8, 8, 8, 0) 64%)',
        }}
      />

      <div className="relative mx-auto max-w-[1360px] px-5 pt-6 pb-0 sm:px-8 sm:pt-8 lg:px-10">
        {/* Editorial top micro-line */}
        <div className="allo-round mb-4 flex flex-wrap items-center justify-between gap-3 text-[11px] tracking-[0.1em] uppercase sm:mb-6">
          <div className="flex flex-col leading-snug">
            <span className="font-semibold text-[#df252b]">{PROFILE.heroKickerLeft}</span>
            <span className="text-[#a1a1aa]">{PROFILE.heroKickerSub}</span>
          </div>
          <div className="flex items-center gap-2 text-[#d4d4d8]">
            <span>{PROFILE.heroKickerRight}</span>
            <CompassMark className="h-4 w-4 text-[#df252b]" />
          </div>
        </div>

        {/* Monumental cover poster stage */}
        <div className="relative pt-2 sm:pt-4">
          {/* Sharp Allo Black masthead */}
          <div
            aria-hidden="true"
            className="allo-sharp pointer-events-none select-none text-center font-black uppercase leading-[0.88] tracking-[-0.035em] masthead-crimson whitespace-nowrap"
            style={{
              fontSize: 'clamp(2.2rem, 8.9vw, 8.4rem)',
            }}
          >
            COMPUTER SCIENCE
          </div>

          {/* Foreground 3-column composition overlapping the bottom edge of the masthead */}
          <div className="relative z-10 mt-2 grid grid-cols-1 items-end gap-8 sm:-mt-4 md:-mt-8 lg:-mt-14 lg:grid-cols-12 lg:gap-4">
            {/* Left identity block */}
            <div className="order-2 pb-10 lg:order-1 lg:col-span-4 lg:pb-12">
              <p className="mb-1 text-xl font-medium italic text-[#f5f3ef]/90 sm:text-2xl">
                Hello, I&apos;m
              </p>
              <h1
                className="allo-editorial font-black uppercase leading-[0.9] tracking-[-0.025em] text-[#f5f3ef]"
                style={{ fontSize: 'clamp(2.65rem, 4.8vw, 4.1rem)' }}
              >
                {PROFILE.displayFirst}
                <br />
                {PROFILE.displayLast}
              </h1>
              <p className="allo-round mt-3 text-base font-bold uppercase tracking-[0.04em] text-[#df252b] sm:text-lg">
                {PROFILE.tagline}
              </p>
              <p className="allo-body mt-3 max-w-sm text-sm leading-relaxed text-[#b4b4bd]">
                {PROFILE.bio}
              </p>

              <div className="allo-round mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-medium tracking-[0.08em] uppercase text-[#a1a1aa]">
                <span className="inline-flex items-center gap-1.5 text-[#f5f3ef]">
                  <Globe className="h-3.5 w-3.5 text-[#df252b]" aria-hidden="true" />
                  {PROFILE.location}
                </span>
                <span className="border-l border-white/15 pl-4">{PROFILE.availability}</span>
              </div>
            </div>

            {/* Center portrait cutout from GitHub avatar */}
            <div className="order-1 flex justify-center lg:order-2 lg:col-span-5">
              <div className="relative flex w-full max-w-[340px] items-end justify-center sm:max-w-[390px] lg:max-w-[440px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-6 h-[72%] w-[82%] rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(223, 37, 43, 0.32) 0%, rgba(120, 14, 18, 0.14) 55%, transparent 78%)',
                    filter: 'blur(24px)',
                  }}
                />
                {!portraitFailed ? (
                  <img
                    src={PROFILE.portraitPath}
                    alt="Portrait of Marc Gian Reantaso wearing a black suit and tie"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="portrait-mask relative z-10 h-auto w-full object-contain object-bottom drop-shadow-[0_18px_40px_rgba(0,0,0,0.85)]"
                    style={{
                      filter: 'contrast(1.06) brightness(0.92) saturate(0.88)',
                    }}
                  />
                ) : (
                  <div className="relative z-10 flex aspect-[4/5] w-full flex-col items-center justify-center rounded-sm border border-white/10 bg-[#121212] p-8 text-center">
                    <span className="allo-sharp text-7xl font-black text-[#c81e24]">MG</span>
                    <span className="allo-round mt-2 text-xs tracking-[0.12em] uppercase text-[#a1a1aa]">
                      {PROFILE.fullName}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Right editorial pull note and 3 vertical crimson stats */}
            <div className="order-3 flex flex-col justify-between gap-8 pb-10 lg:col-span-3 lg:items-end lg:pb-12">
              <div className="flex items-center gap-3.5 lg:mb-10">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/40 text-[#df252b]">
                  <RegistrationMark className="h-4 w-4" />
                </span>
                <p className="allo-body max-w-[180px] text-xs italic leading-relaxed text-[#d4d4d8]">
                  {PROFILE.pullNote}
                </p>
              </div>

              <div className="grid w-full grid-cols-3 gap-4 border-t border-white/10 pt-5 lg:max-w-[220px] lg:grid-cols-1 lg:gap-4 lg:border-t-0 lg:pt-0">
                {stats.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={`flex flex-col lg:flex-row lg:items-center lg:gap-3 ${
                      idx > 0 ? 'lg:border-t lg:border-white/[0.08] lg:pt-3.5' : ''
                    }`}
                  >
                    <span className="allo-sharp allo-tabular text-3xl font-black leading-none text-[#df252b] sm:text-4xl">
                      {stat.value}
                    </span>
                    <div className="allo-round mt-1 flex flex-col text-[10px] font-medium leading-tight tracking-[0.08em] uppercase text-[#b4b4bd] lg:mt-0">
                      <span>{stat.label}</span>
                      <span className="text-[#71717a]">{stat.sublabel}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
