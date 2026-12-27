import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { CornerAccentMark } from './EditorialMarks';

export default function ContactFooter() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="relative overflow-hidden bg-[#060606] pt-16 pb-10">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left headline and CTA */}
          <div className="lg:col-span-4">
            <div className="flex items-start gap-2.5">
              <h2
                className="allo-sharp font-black uppercase leading-[0.9] tracking-[-0.025em] text-[#f5f3ef]"
                style={{ fontSize: 'clamp(2.4rem, 4.4vw, 3.6rem)' }}
              >
                LET&apos;S WORK
                <br />
                TOGETHER
              </h2>
              <CornerAccentMark className="mt-1.5 h-5 w-5 shrink-0 text-[#df252b]" />
            </div>

            <p className="allo-body mt-4 max-w-xs text-sm leading-relaxed text-[#a1a1aa]">
              I&apos;m currently open to software engineering internships, freelance builds, and
              collaborative conversations around offline-first apps and computer vision.
            </p>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="allo-round group mt-7 inline-flex items-center gap-3 text-xs font-semibold tracking-[0.08em] uppercase text-[#df252b] transition-colors hover:text-[#f5f3ef]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c81e24]/60 text-[#df252b] transition-colors group-hover:border-[#df252b] group-hover:bg-[#c81e24] group-hover:text-white">
                {copiedEmail ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                )}
              </span>
              {copiedEmail ? 'Email copied to clipboard' : 'Open for Freelance & Internships'}
            </button>
          </div>

          {/* Center circular contact list */}
          <div className="allo-soft space-y-4 lg:col-span-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="group flex items-center gap-4 border-b border-white/[0.06] pb-3.5 text-sm text-[#d4d4d8] transition-colors hover:text-white"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#101010] text-[#d4d4d8] transition-colors group-hover:border-[#df252b] group-hover:text-[#df252b]">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="truncate">{PROFILE.email}</span>
            </a>

            <a
              href={PROFILE.website}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 border-b border-white/[0.06] pb-3.5 text-sm text-[#d4d4d8] transition-colors hover:text-white"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#101010] text-[#d4d4d8] transition-colors group-hover:border-[#df252b] group-hover:text-[#df252b]">
                <Globe className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="truncate">{PROFILE.websiteLabel}</span>
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 border-b border-white/[0.06] pb-3.5 text-sm text-[#d4d4d8] transition-colors hover:text-white"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#101010] text-[#d4d4d8] transition-colors group-hover:border-[#df252b] group-hover:text-[#df252b]">
                <Github className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="truncate">{PROFILE.githubLabel}</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 border-b border-white/[0.06] pb-3.5 text-sm text-[#d4d4d8] transition-colors hover:text-white"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#101010] text-[#d4d4d8] transition-colors group-hover:border-[#df252b] group-hover:text-[#df252b]">
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="truncate">{PROFILE.linkedinLabel}</span>
            </a>

            <div className="flex items-center gap-4 text-sm text-[#a1a1aa]">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#101010] text-[#df252b]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>{PROFILE.location}</span>
            </div>
          </div>

          {/* Right black-and-white editorial quote card */}
          <div className="lg:col-span-4">
            <figure className="flex flex-col justify-between rounded-[3px] border border-white/15 bg-[#f5f3ef] p-7 text-[#080808] sm:p-9">
              <blockquote className="allo-sharp text-2xl font-extrabold leading-[1.12] tracking-[-0.025em] sm:text-[1.75rem]">
                &ldquo;It&rsquo;s not about ideas.
                <br />
                It&rsquo;s about making
                <br />
                ideas happen.&rdquo;
              </blockquote>

              <figcaption className="mt-8 flex flex-col items-end text-right">
                <span className="allo-editorial border-b-2 border-[#080808] pb-0.5 text-sm font-bold tracking-[0.01em]">
                  Scott Belsky
                </span>
                <span className="allo-body mt-1 text-[11px] font-medium text-[#27272a]">
                  Author &amp; Entrepreneur
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Quiet bottom legal and social links */}
        <div className="allo-round mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-[#71717a] sm:flex-row sm:items-center">
          <p>&copy; 2026 {PROFILE.fullName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#f5f3ef]"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#f5f3ef]"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#f5f3ef]"
            >
              Facebook
            </a>
            <a
              href={PROFILE.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#f5f3ef]"
            >
              TikTok
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
