import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { currentLearningTopics } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function Learning() {
  return (
    <section
      id="learning"
      className="relative border-t border-[#292B38]/70 bg-[#10121B] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="CONTINUOUS PRACTICE"
          title="CURRENTLY EXPLORING"
          subtitle="Areas I am actively studying and practicing right now — kept clearly distinct from completed expertise."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {currentLearningTopics.map((topic, index) => (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group relative rounded-2xl border border-[#292B38] bg-[#151722] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#35D6E8]/45"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono-label text-[11px] font-semibold uppercase tracking-wider text-[#35D6E8]">
                  {topic.focusArea}
                </span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#292B38] bg-[#10121B] text-[#35D6E8] transition-colors group-hover:border-[#35D6E8]/40">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <h3 className="mt-4 font-display text-lg font-bold text-[#F5F7FA]">
                {topic.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#A4A7B5]">
                {topic.description}
              </p>

              <div className="mt-4 inline-flex items-center gap-2 text-[11px] font-medium text-[#A4A7B5]/85">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" aria-hidden="true" />
                <span>In active study</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
