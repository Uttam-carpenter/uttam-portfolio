import { motion } from 'framer-motion';
import { Briefcase, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { journeyEntries } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function Journey() {
  return (
    <section
      id="journey"
      className="relative border-t border-[#292B38]/70 bg-[#090A10] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="EDUCATION & EXPERIENCE"
          title="MY JOURNEY SO FAR"
          subtitle="Academic foundation and hands-on training shaping my path in Data Science."
        />

        <div className="relative mt-14 pl-8 sm:pl-10">
          {/* Vertical Timeline Spine */}
          <div
            className="absolute top-2 bottom-2 left-3 w-[1px] bg-gradient-to-b from-[#35D6E8]/70 via-[#8B5CF6]/45 to-[#292B38] sm:left-4"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {journeyEntries.map((entry, index) => {
              const isExperience = entry.type === 'experience';
              const Icon = isExperience ? Briefcase : GraduationCap;

              return (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="relative"
                >
                  {/* Timeline Node */}
                  <div
                    className={`absolute -left-8 top-6 flex h-6 w-6 items-center justify-center rounded-full border sm:-left-10 ${
                      isExperience
                        ? 'border-[#8B5CF6]/60 bg-[#151722] text-[#A78BFA] shadow-[0_0_16px_rgba(139,92,246,0.3)]'
                        : 'border-[#35D6E8]/60 bg-[#151722] text-[#35D6E8] shadow-[0_0_16px_rgba(53,214,232,0.28)]'
                    }`}
                    aria-hidden="true"
                  >
                    <Icon className="h-3 w-3" />
                  </div>

                  {/* Timeline Card */}
                  <div className="rounded-2xl border border-[#292B38] bg-[#151722] p-6 transition-colors duration-200 hover:border-[#35D6E8]/40">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono-label text-[10px] font-semibold uppercase tracking-wider ${
                          isExperience
                            ? 'border-[#8B5CF6]/35 bg-[#8B5CF6]/10 text-[#A78BFA]'
                            : 'border-[#35D6E8]/30 bg-[#35D6E8]/10 text-[#35D6E8]'
                        }`}
                      >
                        {isExperience ? 'Experience' : 'Education'}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1.5 text-xs ${
                          entry.isPeriodPlaceholder
                            ? 'rounded-md border border-dashed border-[#292B38] px-2.5 py-1 text-[#A4A7B5]'
                            : 'text-[#A4A7B5]'
                        }`}
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#35D6E8]" aria-hidden="true" />
                        {entry.period}
                      </span>
                    </div>

                    <h3 className="mt-3.5 font-display text-lg font-bold text-[#F5F7FA] sm:text-xl">
                      {entry.title}
                    </h3>

                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                      <span className="font-medium text-[#35D6E8]">{entry.organization}</span>
                      <span className="inline-flex items-center gap-1 text-xs text-[#A4A7B5]">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {entry.location}
                      </span>
                    </div>

                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        entry.isDescriptionPlaceholder
                          ? 'rounded-lg border border-dashed border-[#292B38] bg-[#10121B]/70 px-3.5 py-2.5 text-[#A4A7B5]/90'
                          : 'text-[#A4A7B5]'
                      }`}
                    >
                      {entry.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
