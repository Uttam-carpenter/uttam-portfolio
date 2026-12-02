import { motion } from 'framer-motion';
import { AlertCircle, Download, FileText } from 'lucide-react';
import { profileData } from '../data/portfolio';

export function Resume() {
  const { resume } = profileData;

  return (
    <section
      id="resume"
      className="relative border-t border-[#292B38]/70 bg-[#090A10] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-[#292B38] bg-gradient-to-br from-[#151722] via-[#151722] to-[#10121B] p-8 text-center shadow-[0_24px_64px_rgba(0,0,0,0.45)] sm:p-12 lg:p-14"
        >
          <div
            className="pointer-events-none absolute -top-24 left-1/2 h-56 w-96 -translate-x-1/2 rounded-full bg-[#35D6E8]/10 blur-[90px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 left-1/3 h-48 w-80 rounded-full bg-[#8B5CF6]/10 blur-[90px]"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#35D6E8]/25 bg-[#090A10]/80 px-3.5 py-1 font-mono-label text-[11px] font-semibold uppercase tracking-[0.2em] text-[#35D6E8]">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Curriculum Vitae</span>
            </div>

            <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-[#F5F7FA] sm:text-4xl">
              LET&apos;S TALK ABOUT OPPORTUNITIES.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#A4A7B5] sm:text-[17px]">
              Interested in collaborating, discussing opportunities or exploring how data can
              solve real-world problems? I&apos;d be happy to connect.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={resume.filePath}
                download={resume.downloadName}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#35D6E8] px-7 py-3.5 text-sm font-bold text-[#090A10] transition-all duration-200 hover:bg-[#5ce0ef] hover:shadow-[0_0_24px_rgba(53,214,232,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35D6E8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151722] sm:w-auto"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>

              <a
                href="#contact"
                className="inline-flex w-full items-center justify-center rounded-full border border-[#292B38] bg-[#10121B] px-6 py-3.5 text-sm font-semibold text-[#F5F7FA] transition-colors hover:border-[#35D6E8]/55 hover:text-[#35D6E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35D6E8] sm:w-auto"
              >
                Get in Touch
              </a>
            </div>

            {resume.isPlaceholder && (
              <div className="mx-auto mt-6 inline-flex max-w-xl items-start gap-2 rounded-xl border border-dashed border-[#292B38] bg-[#090A10]/70 px-4 py-2.5 text-left text-xs text-[#A4A7B5]">
                <AlertCircle
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#35D6E8]"
                  aria-hidden="true"
                />
                <span>{resume.placeholderNote}</span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
