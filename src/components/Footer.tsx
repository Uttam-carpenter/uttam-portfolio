import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profileData } from '../data/portfolio';

export function Footer() {
  const { socials } = profileData;
  const currentYear = new Date().getFullYear();
  const hasLinkedIn = Boolean(socials.linkedin.trim());
  const hasEmail = Boolean(socials.email.trim());

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#292B38] bg-[#090A10] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="font-display text-base font-extrabold tracking-wide text-[#F5F7FA]">
              UTTAM CARPENTER<span className="text-[#35D6E8]">.</span>
            </p>
            <p className="mt-1 text-xs text-[#A4A7B5]">
              Aspiring Data Scientist | Python | AI/ML
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#292B38] bg-[#151722] text-[#A4A7B5] transition-colors hover:border-[#35D6E8]/60 hover:text-[#35D6E8]"
            >
              <Github className="h-4 w-4" />
            </a>

            {hasLinkedIn ? (
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#292B38] bg-[#151722] text-[#A4A7B5] transition-colors hover:border-[#35D6E8]/60 hover:text-[#35D6E8]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            ) : (
              <a
                href="#contact"
                aria-label="LinkedIn placeholder"
                title="LinkedIn URL placeholder"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-dashed border-[#292B38] bg-[#151722]/60 text-[#A4A7B5]/70 transition-colors hover:border-[#35D6E8]/50 hover:text-[#35D6E8]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            )}

            <a
              href={hasEmail ? `mailto:${socials.email}` : '#contact'}
              aria-label="Email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#292B38] bg-[#151722] text-[#A4A7B5] transition-colors hover:border-[#35D6E8]/60 hover:text-[#35D6E8]"
            >
              <Mail className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 inline-flex items-center gap-1.5 rounded-lg border border-[#292B38] bg-[#151722] px-3 py-2 text-xs font-medium text-[#A4A7B5] transition-colors hover:border-[#35D6E8]/60 hover:text-[#35D6E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35D6E8]"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              Top
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-[#292B38]/60 pt-6 text-center text-xs text-[#A4A7B5]/80">
          &copy; {currentYear} Uttam Carpenter. Built with React, TypeScript &amp; Tailwind CSS.
        </div>
      </div>
    </footer>
  );
}
