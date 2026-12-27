import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Lightbulb,
  Search,
  Send,
  ShieldCheck,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION_ITEMS,
  PROFILE,
  SKILLS,
  WORK_PROCESS,
} from '../data/portfolio';

interface EditorialTriptychProps {
  activeSkill: string | null;
  onSelectSkill: (skill: string) => void;
}

const PROCESS_ICONS = {
  search: Search,
  lightbulb: Lightbulb,
  code: Code2,
  shield: ShieldCheck,
  send: Send,
};

export default function EditorialTriptych({
  activeSkill,
  onSelectSkill,
}: EditorialTriptychProps) {
  const [copiedCitation, setCopiedCitation] = useState(false);

  const handleCopyCitation = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.thesisCitation);
      setCopiedCitation(true);
      setTimeout(() => setCopiedCitation(false), 2200);
    } catch {
      setCopiedCitation(false);
    }
  };

  return (
    <section
      id="credentials"
      className="border-b border-white/[0.08] bg-[#0a0a0a]"
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 lg:grid-cols-12">
        {/* Column 1: Education, Certifications, and Interactive Skills Matrix */}
        <div className="border-b border-white/[0.08] px-5 py-12 sm:px-8 lg:col-span-5 lg:border-b-0 lg:border-r lg:px-10 lg:py-16">
          <h2 className="allo-sharp text-3xl font-black uppercase tracking-[-0.02em] text-[#f5f3ef]">
            Education &amp; Skills
          </h2>

          {/* Education and Honors */}
          <div className="mt-8">
            <h3 className="allo-round text-[11px] font-bold tracking-[0.1em] uppercase text-[#df252b]">
              Education &amp; Wins
            </h3>
            <div className="mt-4 space-y-5">
              {EDUCATION_ITEMS.map((item) => (
                <div key={item.title} className="border-b border-white/[0.06] pb-4 last:border-b-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="allo-editorial text-sm font-bold text-[#f5f3ef]">{item.title}</p>
                    <span className="allo-tabular text-[11px] font-semibold text-[#df252b]">
                      {item.period}
                    </span>
                  </div>
                  <p className="allo-body mt-0.5 text-xs text-[#b4b4bd]">{item.org}</p>
                  <p className="allo-body mt-1 text-xs leading-relaxed text-[#71717a]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="mt-8 border-t border-white/[0.08] pt-6">
            <div className="flex items-center justify-between gap-3">
              <h3 className="allo-round text-[11px] font-bold tracking-[0.1em] uppercase text-[#df252b]">
                Certifications
              </h3>
              <a
                href={PROFILE.certificatesDrive}
                target="_blank"
                rel="noopener noreferrer"
                className="allo-round inline-flex items-center gap-1 text-[11px] font-medium text-[#a1a1aa] transition-colors hover:text-[#f5f3ef]"
              >
                View certificates
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
            <div className="mt-3 space-y-2.5">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.name}
                  className="flex flex-wrap items-baseline justify-between gap-2 text-xs"
                >
                  <div className="allo-body min-w-0">
                    <span className="font-semibold text-[#e4e4e7]">{cert.name}: </span>
                    <span className="text-[#8a8a93]">{cert.detail}</span>
                  </div>
                  <span className="allo-tabular text-[10px] font-medium text-[#71717a]">
                    {cert.date}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Skills Grid */}
          <div className="mt-8 border-t border-white/[0.08] pt-6">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="allo-round text-[11px] font-bold tracking-[0.1em] uppercase text-[#df252b]">
                Skills Matrix
              </h3>
              <span className="allo-body text-[10px] text-[#71717a]">Select a skill to filter work</span>
            </div>
            <div className="mt-3.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {SKILLS.map((skill) => {
                const isActive = activeSkill === skill.label;
                return (
                  <button
                    key={skill.label}
                    type="button"
                    onClick={() => onSelectSkill(skill.label)}
                    className={`allo-round min-h-[36px] rounded-[2px] border px-2 py-1.5 text-center text-[10px] font-semibold tracking-[0.04em] uppercase transition-colors ${
                      isActive
                        ? 'border-[#df252b] bg-[#c81e24] text-white'
                        : 'border-white/[0.12] bg-[#121212] text-[#d4d4d8] hover:border-[#df252b]/70 hover:text-white'
                    }`}
                  >
                    {skill.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Column 2: Work Process Vertical Timeline */}
        <div
          id="process"
          className="scroll-mt-16 border-b border-white/[0.08] px-5 py-12 sm:px-8 lg:col-span-4 lg:border-b-0 lg:border-r lg:px-10 lg:py-16"
        >
          <h2 className="allo-sharp text-3xl font-black uppercase tracking-[-0.02em] text-[#f5f3ef]">
            Work Process
          </h2>

          <ol className="relative mt-8 space-y-7">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-[48px] top-5 bottom-5 w-px bg-white/[0.12]"
            />

            {WORK_PROCESS.map((item) => {
              const Icon = PROCESS_ICONS[item.icon];
              return (
                <li key={item.step} className="relative flex items-start gap-4">
                  <span className="allo-sharp allo-tabular mt-2 w-5 shrink-0 text-xl font-black leading-none text-[#df252b]">
                    {item.step}.
                  </span>

                  <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#c81e24]/55 bg-[#0f0f0f] text-[#f5f3ef]">
                    <Icon className="h-4 w-4 text-[#e4e4e7]" aria-hidden="true" />
                  </span>

                  <div className="min-w-0 pt-0.5">
                    <h3 className="allo-round text-xs font-bold tracking-[0.08em] uppercase text-[#df252b]">
                      {item.title}
                    </h3>
                    <p className="allo-body mt-1 text-xs leading-relaxed text-[#b4b4bd]">
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Column 3: Deep Crimson Manifesto and Published Research Card */}
        <div className="crimson-card-surface flex flex-col justify-between px-6 py-12 sm:px-8 lg:col-span-3 lg:px-9 lg:py-16">
          <div>
            <span
              aria-hidden="true"
              className="allo-sharp block text-7xl font-black leading-[0.65] text-[#df252b]"
            >
              &ldquo;
            </span>

            <blockquote className="mt-4 space-y-3 text-base font-medium italic leading-snug text-[#f5f3ef] sm:text-lg">
              <p>
                I&rsquo;m a Computer Science student and aspiring technology entrepreneur focused
                on building practical software that turns ideas into working products.
              </p>
              <p className="text-[#f5f3ef]/90">
                I want to understand people and systems, compete at a high level, figure out what
                makes performance better, and eventually turn that knowledge into products,
                businesses, or systems that create value.
              </p>
            </blockquote>

            <img
              src="/src/assets/images/marc_signature.png"
              alt="Marc Gian Reantaso handwritten signature"
              referrerPolicy="no-referrer"
              className="mt-7 h-14 w-auto object-contain object-left opacity-95"
            />
          </div>

          <div className="mt-10 border-t border-white/15 pt-6">
            <p className="allo-round text-[10px] font-bold tracking-[0.1em] uppercase text-[#fca5a5]">
              Published Thesis, Zenodo 2026
            </p>
            <p className="allo-body mt-1.5 text-xs leading-relaxed text-[#f5f3ef]/85">
              Translating Pseudocode to Python: An Algorithmic Approach to Automated Code
              Generation.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.thesisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="allo-round inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.08em] uppercase text-white underline-offset-4 hover:underline"
              >
                Read Paper
                <ArrowUpRight className="h-3.5 w-3.5 text-[#fca5a5]" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyCitation}
                className="allo-round inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.06em] uppercase text-[#f5f3ef]/80 transition-colors hover:text-white"
              >
                {copiedCitation ? (
                  <>
                    <Check className="h-3 w-3 text-[#fca5a5]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    Cite
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
