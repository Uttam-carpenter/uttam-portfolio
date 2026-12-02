import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Cpu,
  Database,
  Download,
  Eye,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { profileData } from '../data/portfolio';
import { DataNetworkBackground } from './DataNetworkBackground';

const pillarIconMap = {
  database: Database,
  chart: BarChart3,
  cpu: Cpu,
  eye: Eye,
};

export function Hero() {
  const { hero, socials, locationShort, availabilityLabel, resume } = profileData;
  const hasLinkedIn = Boolean(socials.linkedin.trim());
  const hasEmail = Boolean(socials.email.trim());

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[#090A10] pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Subtle atmospheric lighting */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-[#35D6E8]/[0.07] blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 h-[340px] w-[520px] -translate-x-1/2 rounded-full bg-[#8B5CF6]/[0.06] blur-[130px]"
        aria-hidden="true"
      />

      <DataNetworkBackground />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        {/* Availability & Location Badges */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-center justify-center gap-2.5"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#35D6E8]/25 bg-[#151722]/90 px-3.5 py-1.5 text-xs font-medium text-[#F5F7FA]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#35D6E8] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#35D6E8]" />
            </span>
            {availabilityLabel}
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#292B38] bg-[#151722]/80 px-3 py-1.5 text-xs text-[#A4A7B5]">
            <MapPin className="h-3.5 w-3.5 text-[#35D6E8]" aria-hidden="true" />
            {locationShort}
          </span>
        </motion.div>

        {/* Top introductory label */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="mt-7 font-mono-label text-xs font-semibold uppercase tracking-[0.28em] text-[#35D6E8] sm:text-[13px]"
        >
          {hero.eyebrow}
        </motion.p>

        {/* Oversized Uppercase Hero Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14 }}
          className="mt-4 font-display text-4xl font-extrabold uppercase tracking-[-0.03em] text-[#F5F7FA] sm:text-6xl md:text-7xl lg:text-[5rem] lg:leading-[1.03]"
        >
          <span className="block">{hero.headingLine1}</span>
          <span className="mt-1 block bg-gradient-to-r from-[#35D6E8] via-[#5be4f3] to-[#8B5CF6] bg-clip-text text-transparent drop-shadow-[0_0_28px_rgba(53,214,232,0.18)]">
            {hero.headingHighlight}
          </span>
        </motion.h1>

        {/* Supporting introduction */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#A4A7B5] sm:text-lg"
        >
          {hero.description}
        </motion.p>

        {/* Primary CTA Buttons & Social Icons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap"
        >
          <a
            href="#projects"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#35D6E8] px-7 py-3.5 text-sm font-bold text-[#090A10] transition-all duration-200 hover:bg-[#5ce0ef] hover:shadow-[0_0_26px_rgba(53,214,232,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35D6E8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090A10] sm:w-auto"
          >
            Explore Projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={resume.filePath}
            download={resume.downloadName}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#292B38] bg-[#151722] px-6 py-3.5 text-sm font-semibold text-[#F5F7FA] transition-all duration-200 hover:border-[#35D6E8]/60 hover:bg-[#191c2a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35D6E8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090A10] sm:w-auto"
          >
            <Download className="h-4 w-4 text-[#35D6E8]" aria-hidden="true" />
            Download Resume
          </a>

          <div className="flex items-center gap-2.5 sm:ml-1">
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              title="GitHub — Uttam Carpenter"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#292B38] bg-[#151722] text-[#A4A7B5] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#35D6E8]/60 hover:text-[#35D6E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35D6E8]"
            >
              <Github className="h-4 w-4" />
            </a>

            {hasLinkedIn ? (
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#292B38] bg-[#151722] text-[#A4A7B5] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#35D6E8]/60 hover:text-[#35D6E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35D6E8]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            ) : (
              <a
                href="#contact"
                aria-label="LinkedIn profile placeholder — configure in portfolio data"
                title="LinkedIn URL pending — editable in src/data/portfolio.ts"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-dashed border-[#292B38] bg-[#151722]/60 text-[#A4A7B5]/70 transition-all duration-200 hover:border-[#35D6E8]/50 hover:text-[#35D6E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35D6E8]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            )}

            <a
              href={hasEmail ? `mailto:${socials.email}` : '#contact'}
              aria-label={hasEmail ? `Email ${socials.email}` : 'Go to contact section'}
              title={
                hasEmail
                  ? `Email ${socials.email}`
                  : 'Contact section (add email in src/data/portfolio.ts)'
              }
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#292B38] bg-[#151722] text-[#A4A7B5] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#35D6E8]/60 hover:text-[#35D6E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35D6E8]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Core Focus Pillars (inspired by Reference 3) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.38 }}
          className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
        >
          {hero.pillars.map((pillar) => {
            const Icon = pillarIconMap[pillar.icon];
            return (
              <div
                key={pillar.title}
                className="group flex flex-col items-center justify-center gap-2 rounded-xl border border-[#292B38] bg-[#151722]/75 px-3 py-4 transition-all duration-200 hover:border-[#35D6E8]/40 hover:bg-[#151722]"
              >
                <Icon
                  className="h-4 w-4 text-[#35D6E8] transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span className="font-mono-label text-[11px] font-medium uppercase tracking-wider text-[#A4A7B5] group-hover:text-[#F5F7FA]">
                  {pillar.title}
                </span>
              </div>
            );
          })}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-14 flex flex-col items-center gap-2"
          aria-hidden="true"
        >
          <span className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#A4A7B5]/70">
            Scroll to explore
          </span>
          <div className="h-7 w-[1px] bg-gradient-to-b from-[#35D6E8]/70 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
