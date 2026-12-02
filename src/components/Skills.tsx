import { motion } from 'framer-motion';
import {
  Activity,
  BarChart2,
  BookOpen,
  Boxes,
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Layers,
  LineChart,
  PieChart,
  SlidersHorizontal,
  Terminal,
} from 'lucide-react';
import { skillCategories, type SkillItem } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const skillIconMap: Record<SkillItem['iconKey'], typeof Code2> = {
  python: FileCode2,
  java: Braces,
  sql: Database,
  numpy: Boxes,
  pandas: Layers,
  matplotlib: BarChart2,
  seaborn: PieChart,
  sklearn: Cpu,
  preprocessing: SlidersHorizontal,
  evaluation: Activity,
  ml: LineChart,
  jupyter: BookOpen,
  anaconda: Terminal,
  git: GitBranch,
  github: Github,
  vscode: Code2,
};

const categoryBadgeStyles = {
  cyan: 'border-[#35D6E8]/30 bg-[#35D6E8]/10 text-[#35D6E8]',
  violet: 'border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#A78BFA]',
  emerald: 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300',
  amber: 'border-sky-400/25 bg-sky-400/10 text-sky-300',
};

export function Skills() {
  return (
    <section
      id="skills"
      className="relative border-t border-[#292B38]/70 bg-[#090A10] py-20 sm:py-28"
    >
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[360px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8B5CF6]/[0.05] blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="SKILLS & CAPABILITIES"
          title="MY TECHNICAL TOOLKIT"
          subtitle="Technologies and concepts I use while exploring and building data-driven solutions."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {skillCategories.map((group, groupIndex) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: groupIndex * 0.07 }}
              className="group relative flex flex-col rounded-2xl border border-[#292B38] bg-[#151722] p-6 transition-all duration-300 hover:border-[#35D6E8]/45 hover:shadow-[0_12px_36px_rgba(0,0,0,0.4)] sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono-label text-[11px] font-semibold uppercase tracking-wider ${
                      categoryBadgeStyles[group.accentTone]
                    }`}
                  >
                    {group.category}
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-[#A4A7B5]">
                    {group.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {group.items.map((skill) => {
                  const Icon = skillIconMap[skill.iconKey];
                  return (
                    <div
                      key={skill.name}
                      className="flex items-center gap-3 rounded-xl border border-[#292B38]/90 bg-[#10121B]/90 px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#35D6E8]/40 hover:bg-[#10121B]"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#35D6E8]/20 bg-[#35D6E8]/10 text-[#35D6E8]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-medium text-[#F5F7FA]">
                        {skill.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
