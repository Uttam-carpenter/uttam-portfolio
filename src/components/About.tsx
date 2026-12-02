import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Sparkles, User } from 'lucide-react';
import { profileData } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function About() {
  const { about, fullName, locationFull, profileImageSrc } = profileData;
  const hasProfileImage = Boolean(profileImageSrc.trim());

  return (
    <section
      id="about"
      className="relative border-t border-[#292B38]/70 bg-[#10121B] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={about.eyebrow} title={about.heading} />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Profile Photo Placeholder & Location Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm">
              <div
                className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-br from-[#35D6E8]/15 via-transparent to-[#8B5CF6]/15 blur-xl"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-2xl border border-[#292B38] bg-[#151722] p-5 shadow-[0_18px_48px_rgba(0,0,0,0.45)]">
                <div className="relative flex aspect-[4/4.3] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-[#292B38] bg-[#090A10] bg-data-grid">
                  {hasProfileImage ? (
                    <img
                      src={profileImageSrc}
                      alt={`${fullName} portrait`}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center px-6 text-center">
                      <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#35D6E8]/30 bg-[#151722] text-[#35D6E8] shadow-[0_0_24px_rgba(53,214,232,0.12)]">
                        <User className="h-9 w-9" aria-hidden="true" />
                      </div>
                      <span className="mt-4 font-display text-xl font-bold tracking-tight text-[#F5F7FA]">
                        {fullName}
                      </span>
                      <span className="mt-1 font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#35D6E8]">
                        Profile Photo Placeholder
                      </span>
                      <p className="mt-2 max-w-[230px] text-xs leading-relaxed text-[#A4A7B5]">
                        Add your portrait in <code className="text-[#F5F7FA]">public/images/</code> and set{' '}
                        <code className="text-[#F5F7FA]">profileImageSrc</code> in{' '}
                        <code className="text-[#F5F7FA]">portfolio.ts</code>.
                      </p>
                    </div>
                  )}
                </div>

                {/* Location Label */}
                <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-[#292B38] bg-[#10121B] px-4 py-3">
                  <div className="flex items-center gap-2.5 text-sm text-[#F5F7FA]">
                    <MapPin className="h-4 w-4 shrink-0 text-[#35D6E8]" aria-hidden="true" />
                    <span className="font-medium">{locationFull}</span>
                  </div>
                  <span className="rounded-full border border-[#35D6E8]/25 bg-[#35D6E8]/10 px-2.5 py-0.5 font-mono-label text-[10px] font-semibold uppercase tracking-wider text-[#35D6E8]">
                    MCA
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Authentic Narrative & Education Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-[#A4A7B5] sm:text-[17px]">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Focus Areas */}
            <div className="mt-7">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F7FA] font-mono-label">
                <Sparkles className="h-3.5 w-3.5 text-[#35D6E8]" aria-hidden="true" />
                <span>Core Interests</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {about.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-lg border border-[#292B38] bg-[#151722] px-3 py-1.5 text-xs font-medium text-[#F5F7FA] transition-colors hover:border-[#35D6E8]/45"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            {/* Compact Education Summary */}
            <div className="mt-8 grid gap-3.5 sm:grid-cols-2">
              {about.educationSummary.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-xl border border-[#292B38] bg-[#151722] p-4 transition-colors hover:border-[#35D6E8]/40"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#35D6E8]/25 bg-[#35D6E8]/10 text-[#35D6E8]">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#F5F7FA]">{edu.degree}</h3>
                      <p className="mt-1 text-xs font-medium text-[#35D6E8]">{edu.institution}</p>
                      <p className="mt-1 text-[11px] text-[#A4A7B5]">{edu.status}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
