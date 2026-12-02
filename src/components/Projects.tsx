import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Clock3,
  Database,
  ExternalLink,
  FolderGit2,
  Github,
  HeartPulse,
  ImageIcon,
  Info,
  Layers,
  Sparkles,
  Table,
  TrafficCone,
  X,
} from 'lucide-react';
import { projectsData, type ProjectItem } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const projectIconMap = {
  analytics: BarChart3,
  traffic: TrafficCone,
  hospital: HeartPulse,
};

const iconBadgeStyleMap = {
  cyan: 'border-[#35D6E8]/35 bg-[#35D6E8]/15 text-[#35D6E8]',
  violet: 'border-[#8B5CF6]/35 bg-[#8B5CF6]/15 text-[#A78BFA]',
  teal: 'border-teal-400/35 bg-teal-400/15 text-teal-300',
};

function DataCanvasStudioPreview() {
  const studioNav = [
    { label: 'Overview', active: true, icon: Layers },
    { label: 'Datasets', active: false, icon: Database },
    { label: 'Data Explorer', active: false, icon: Table },
    { label: 'Data Cleaning', active: false, icon: Sparkles },
    { label: 'Chart Builder', active: false, icon: BarChart3 },
  ];

  const barHeights = [42, 68, 54, 86, 62, 94, 74];

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0b0f17] p-4 sm:p-5 select-none"
      aria-label="Schematic preview of the DataCanvas Analytics Studio user interface"
    >
      {/* Subtle studio ambient glow */}
      <div
        className="pointer-events-none absolute -top-12 right-0 h-44 w-44 rounded-full bg-[#35D6E8]/12 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-12 left-12 h-40 w-40 rounded-full bg-[#8B5CF6]/12 blur-3xl"
        aria-hidden="true"
      />

      {/* Simulated Studio Window */}
      <div className="relative flex flex-1 overflow-hidden rounded-xl border border-[#292B38] bg-[#090A10]/95 shadow-[0_14px_40px_rgba(0,0,0,0.55)]">
        {/* Left Studio Sidebar (modeled on DataCanvas Sidebar.jsx) */}
        <div className="hidden w-40 shrink-0 flex-col border-r border-[#292B38]/90 bg-[#0f172a]/90 p-3 sm:flex">
          <div className="flex items-center gap-2 border-b border-[#292B38]/80 pb-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-tr from-[#35D6E8] to-sky-500 text-[11px] font-extrabold text-[#090A10]">
              DC
            </span>
            <div className="leading-tight">
              <div className="text-xs font-bold text-[#F5F7FA]">DataCanvas</div>
              <div className="text-[9px] font-medium uppercase tracking-wider text-[#35D6E8]">
                Analytics Studio
              </div>
            </div>
          </div>

          <div className="mt-3 space-y-1">
            {studioNav.map((item) => {
              const NavIcon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[10px] font-medium ${
                    item.active
                      ? 'border border-[#35D6E8]/30 bg-[#35D6E8]/15 text-[#35D6E8]'
                      : 'text-[#A4A7B5]/80'
                  }`}
                >
                  <NavIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Main Workspace Panel */}
        <div className="flex min-w-0 flex-1 flex-col justify-between p-3.5 sm:p-4">
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-2 border-b border-[#292B38]/80 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-tr from-[#35D6E8] to-sky-500 text-[10px] font-extrabold text-[#090A10] sm:hidden">
                DC
              </span>
              <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#A4A7B5]">
                CSV Pipeline &rarr; Studio
              </span>
            </div>
            <span className="shrink-0 whitespace-nowrap rounded-full border border-[#35D6E8]/30 bg-[#35D6E8]/10 px-2 py-0.5 font-mono-label text-[9px] font-semibold uppercase tracking-wider text-[#35D6E8]">
              Interface Preview
            </span>
          </div>

          {/* Workflow Modules */}
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[
              { label: 'Profile', sub: 'Types & Nulls' },
              { label: 'Clean', sub: 'Impute & Audit' },
              { label: 'Visualize', sub: '6 Chart Types' },
            ].map((mod) => (
              <div
                key={mod.label}
                className="rounded-lg border border-[#292B38] bg-[#151722]/90 px-2.5 py-2"
              >
                <div className="text-[10px] font-semibold text-[#F5F7FA]">{mod.label}</div>
                <div className="mt-0.5 truncate text-[9px] text-[#A4A7B5]">{mod.sub}</div>
              </div>
            ))}
          </div>

          {/* Abstract Chart Studio Schematic */}
          <div className="mt-3 flex flex-1 flex-col justify-end rounded-lg border border-[#292B38]/90 bg-[#151722]/70 p-3">
            <div className="mb-2 flex items-center justify-between text-[9px] text-[#A4A7B5]">
              <span className="font-mono-label uppercase tracking-wider">
                Chart Builder · Recharts
              </span>
              <span className="font-mono-label text-[#35D6E8]">PNG / PDF Export</span>
            </div>

            <div className="flex h-20 items-end gap-2 sm:h-24">
              {barHeights.map((height, idx) => (
                <div
                  key={idx}
                  className="flex flex-1 flex-col items-center justify-end h-full"
                >
                  <div
                    style={{ height: `${height}%` }}
                    className={`w-full rounded-t-md transition-transform duration-300 group-hover:scale-y-[1.03] origin-bottom ${
                      idx % 3 === 0
                        ? 'bg-gradient-to-t from-[#35D6E8]/40 to-[#35D6E8]'
                        : idx % 3 === 1
                          ? 'bg-gradient-to-t from-[#8B5CF6]/35 to-[#8B5CF6]/85'
                          : 'bg-gradient-to-t from-sky-500/35 to-sky-400/85'
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Explicit non-fabricated caption */}
      <p className="relative mt-2.5 text-center font-mono-label text-[10px] text-[#A4A7B5]/80">
        UI Schematic based on DataCanvas studio layout (no fabricated metrics)
      </p>
    </div>
  );
}

function ProjectPreview({ project }: { project: ProjectItem }) {
  const hasImage = Boolean(project.imageSrc.trim());
  const Icon = projectIconMap[project.iconType];

  if (hasImage) {
    return (
      <img
        src={project.imageSrc}
        alt={project.imageAlt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  }

  if (project.previewType === 'datacanvas') {
    return <DataCanvasStudioPreview />;
  }

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#090A10] bg-tech-lines px-6 text-center transition-transform duration-500 group-hover:scale-[1.02]">
      <div
        className="pointer-events-none absolute -top-10 right-8 h-32 w-32 rounded-full bg-[#35D6E8]/10 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-10 left-8 h-32 w-32 rounded-full bg-[#8B5CF6]/10 blur-2xl"
        aria-hidden="true"
      />

      <div
        className={`relative flex h-14 w-14 items-center justify-center rounded-2xl border shadow-lg ${
          iconBadgeStyleMap[project.accent]
        }`}
      >
        <Icon className="h-7 w-7" aria-hidden="true" />
      </div>

      <div className="relative mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#292B38] bg-[#151722]/90 px-3 py-1 font-mono-label text-[10px] uppercase tracking-wider text-[#A4A7B5]">
        <ImageIcon className="h-3 w-3 text-[#35D6E8]" aria-hidden="true" />
        <span>Preview Placeholder</span>
      </div>

      <p className="relative mt-2 max-w-xs text-xs leading-relaxed text-[#A4A7B5]/85">
        {project.placeholderCaption}
      </p>
    </div>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const featuredProject =
    projectsData.find((p) => p.featured) ??
    (projectsData.length === 1 ? projectsData[0] : undefined);
  const additionalProjects = projectsData.filter((p) => p.id !== featuredProject?.id);

  return (
    <section
      id="projects"
      className="relative border-t border-[#292B38]/70 bg-[#10121B] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FEATURED WORK"
          title="PROJECTS THAT SPEAK THROUGH CODE."
          subtitle="Exploring data, building solutions and turning ideas into practical applications."
        />

        {/* Primary Featured Project Showcase */}
        {featuredProject && (
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="group mt-14 overflow-hidden rounded-3xl border border-[#292B38] bg-[#151722] shadow-[0_20px_56px_rgba(0,0,0,0.45)] transition-all duration-300 hover:border-[#35D6E8]/50"
          >
            <div className="grid lg:grid-cols-12">
              {/* Left: Visual Studio Preview */}
              <div className="relative min-h-[290px] border-b border-[#292B38] sm:min-h-[340px] lg:col-span-6 lg:border-r lg:border-b-0">
                <ProjectPreview project={featuredProject} />
              </div>

              {/* Right: Details & Actions */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-9">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#35D6E8]/30 bg-[#35D6E8]/10 px-3 py-1 font-mono-label text-[10px] font-semibold uppercase tracking-[0.18em] text-[#35D6E8]">
                      <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                      {featuredProject.categoryLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-[#F5F7FA] transition-colors group-hover:text-[#35D6E8] sm:text-3xl">
                    {featuredProject.title}
                  </h3>

                  {featuredProject.subtitle && (
                    <p className="mt-1 text-sm font-medium text-[#35D6E8]/90">
                      {featuredProject.subtitle}
                    </p>
                  )}

                  <p className="mt-4 text-sm leading-relaxed text-[#A4A7B5] sm:text-[15px]">
                    {featuredProject.shortDescription}
                  </p>

                  {featuredProject.highlights && featuredProject.highlights.length > 0 && (
                    <ul className="mt-5 space-y-2">
                      {featuredProject.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#A4A7B5] sm:text-[13px]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#35D6E8]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-6 flex flex-wrap gap-2">
                    {featuredProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#292B38] bg-[#10121B] px-3 py-1 text-xs font-medium text-[#F5F7FA]/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Bar */}
                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#292B38]/80 pt-5">
                  <div className="flex flex-wrap items-center gap-3">
                    {featuredProject.githubUrl.trim() && (
                      <a
                        href={featuredProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#35D6E8] px-5 py-2.5 text-xs font-bold text-[#090A10] transition-all duration-200 hover:bg-[#5ce0ef] hover:shadow-[0_0_22px_rgba(53,214,232,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35D6E8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151722]"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        View on GitHub
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}

                    {featuredProject.liveDemoUrl.trim() && (
                      <a
                        href={featuredProject.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#292B38] bg-[#10121B] px-4 py-2.5 text-xs font-semibold text-[#F5F7FA] transition-colors hover:border-[#35D6E8]/60 hover:text-[#35D6E8]"
                      >
                        Live Demo
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(featuredProject)}
                    className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold text-[#35D6E8] transition-colors hover:text-[#7ee6f2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35D6E8]"
                  >
                    <Info className="h-3.5 w-3.5" aria-hidden="true" />
                    Project Details
                  </button>
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* Optional Grid for Future Added Projects */}
        {additionalProjects.length > 0 && (
          <div className="mt-8 grid gap-7 lg:grid-cols-2">
            {additionalProjects.map((project, index) => {
              const Icon = projectIconMap[project.iconType];
              const hasGithub = Boolean(project.githubUrl.trim());
              const hasLiveDemo = Boolean(project.liveDemoUrl.trim());

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.48, delay: index * 0.08 }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#292B38] bg-[#151722] transition-all duration-300 hover:-translate-y-1 hover:border-[#35D6E8]/50 hover:shadow-[0_18px_48px_rgba(0,0,0,0.48)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#292B38]">
                    <ProjectPreview project={project} />
                    <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border backdrop-blur-md ${
                          iconBadgeStyleMap[project.accent]
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-[#292B38] bg-[#090A10]/85 px-3 py-1 font-mono-label text-[10px] font-medium uppercase tracking-wider text-[#F5F7FA] backdrop-blur-md">
                        {project.categoryLabel}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#F5F7FA] transition-colors group-hover:text-[#35D6E8] sm:text-[1.35rem]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A4A7B5] sm:text-[15px]">
                      {project.shortDescription}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#292B38] bg-[#10121B] px-3 py-1 text-xs font-medium text-[#A4A7B5]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#292B38]/80 pt-5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        {hasGithub ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg border border-[#292B38] bg-[#10121B] px-3.5 py-2 text-xs font-semibold text-[#F5F7FA] transition-colors hover:border-[#35D6E8]/60 hover:text-[#35D6E8]"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            GitHub Repo
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-2 rounded-lg border border-dashed border-[#292B38] bg-[#10121B]/70 px-3.5 py-2 text-xs font-medium text-[#A4A7B5] transition-colors hover:border-[#35D6E8]/50 hover:text-[#35D6E8]"
                          >
                            <FolderGit2 className="h-3.5 w-3.5 text-[#35D6E8]" aria-hidden="true" />
                            Repo URL Placeholder
                          </button>
                        )}

                        {hasLiveDemo && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#35D6E8] px-3.5 py-2 text-xs font-bold text-[#090A10] transition-colors hover:bg-[#5ce0ef]"
                          >
                            Live Demo
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 rounded px-1 py-1 text-xs font-semibold text-[#35D6E8] transition-colors hover:text-[#7ee6f2]"
                      >
                        <Info className="h-3.5 w-3.5" aria-hidden="true" />
                        Project Details
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        {/* Subtle "More projects coming soon" note */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-[#292B38] bg-[#151722]/55 px-6 py-5 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3.5 sm:items-center">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#35D6E8]/25 bg-[#35D6E8]/10 text-[#35D6E8]">
              <Clock3 className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#F5F7FA]">
                More projects coming soon
              </p>
              <p className="mt-0.5 text-xs text-[#A4A7B5]">
                Currently building and refining new Data Science, EDA, and Machine Learning projects to publish on GitHub.
              </p>
            </div>
          </div>

          <a
            href="https://github.com/Uttam-carpenter"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#292B38] bg-[#10121B] px-4 py-2 text-xs font-medium text-[#A4A7B5] transition-colors hover:border-[#35D6E8]/55 hover:text-[#35D6E8]"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            Follow on GitHub
          </a>
        </motion.div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#292B38] bg-[#151722] shadow-[0_24px_72px_rgba(0,0,0,0.65)]"
            >
              <div className="flex items-center justify-between border-b border-[#292B38] px-6 py-4">
                <span className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#35D6E8]">
                  {selectedProject.categoryLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#292B38] bg-[#10121B] text-[#A4A7B5] transition-colors hover:border-[#35D6E8]/50 hover:text-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35D6E8]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="max-h-[78vh] overflow-y-auto p-6">
                <div
                  className={`w-full overflow-hidden rounded-xl border border-[#292B38] ${
                    selectedProject.imageSrc.trim()
                      ? 'aspect-[16/9]'
                      : 'min-h-[290px] sm:aspect-[16/9]'
                  }`}
                >
                  <ProjectPreview project={selectedProject} />
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-5 font-display text-2xl font-bold text-[#F5F7FA]"
                >
                  {selectedProject.title}
                  {selectedProject.subtitle ? ` — ${selectedProject.subtitle}` : ''}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#A4A7B5] sm:text-base">
                  {selectedProject.overview}
                </p>

                {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                  <div className="mt-5">
                    <h4 className="font-mono-label text-[11px] font-semibold uppercase tracking-wider text-[#F5F7FA]">
                      Implemented Capabilities
                    </h4>
                    <ul className="mt-2.5 space-y-2">
                      {selectedProject.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#A4A7B5]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#35D6E8]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-5">
                  <h4 className="font-mono-label text-[11px] font-semibold uppercase tracking-wider text-[#F5F7FA]">
                    Technologies
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#292B38] bg-[#10121B] px-3 py-1 text-xs font-medium text-[#F5F7FA]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#292B38] pt-5">
                  {selectedProject.githubUrl.trim() ? (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#35D6E8] px-4 py-2.5 text-xs font-bold text-[#090A10] transition-colors hover:bg-[#5ce0ef]"
                    >
                      <Github className="h-4 w-4" />
                      Open GitHub Repository
                    </a>
                  ) : (
                    <div className="rounded-lg border border-dashed border-[#292B38] bg-[#10121B] px-4 py-2.5 text-xs text-[#A4A7B5]">
                      GitHub repository URL is currently a placeholder. Update{' '}
                      <code className="text-[#35D6E8]">githubUrl</code> in{' '}
                      <code className="text-[#F5F7FA]">src/data/portfolio.ts</code>.
                    </div>
                  )}

                  {selectedProject.liveDemoUrl.trim() && (
                    <a
                      href={selectedProject.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#292B38] bg-[#10121B] px-4 py-2.5 text-xs font-semibold text-[#F5F7FA] hover:border-[#35D6E8]/60 hover:text-[#35D6E8]"
                    >
                      Live Demo
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
