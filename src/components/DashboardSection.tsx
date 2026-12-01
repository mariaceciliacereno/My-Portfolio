import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Code2, ExternalLink, Layers, X } from 'lucide-react';
import {
  ACADEMIC_PROJECTS,
  AcademicProject,
  DeploymentHost,
  ProjectCategory,
  TECHNICAL_SKILLS,
  TechnicalSkill,
} from '../data/portfolioData';
import { ViewId } from '../types/navigation';
import { soundEngine } from '../utils/soundEngine';

interface DashboardSectionProps {
  mode: 'projects' | 'skills';
  onNavigate: (view: ViewId) => void;
}

type CategoryFilter = 'All' | ProjectCategory;
type HostFilter = 'All Hosts' | DeploymentHost;
type SortMode = 'featured' | 'complexity' | 'newest';
type SkillFilter = 'All Skills' | TechnicalSkill['category'];

const PROJECT_CATEGORIES: CategoryFilter[] = [
  'All',
  'Web Apps',
  'Algorithms & AI',
  'Systems & Security',
];
const HOST_FILTERS: HostFilter[] = ['All Hosts', 'Vercel', 'Netlify'];
const SKILL_CATEGORIES: SkillFilter[] = [
  'All Skills',
  'Frontend & UI',
  'Backend & Cloud',
  'CS Core & Algorithms',
];

export function DashboardSection({ mode, onNavigate }: DashboardSectionProps) {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('All');
  const [hostFilter, setHostFilter] = useState<HostFilter>('All Hosts');
  const [sortMode, setSortMode] = useState<SortMode>('featured');
  const [selectedProject, setSelectedProject] = useState<AcademicProject | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const [skillFilter, setSkillFilter] = useState<SkillFilter>('All Skills');
  const [activeSkill, setActiveSkill] = useState<TechnicalSkill>(TECHNICAL_SKILLS[0]);

  const filteredProjects = useMemo(() => {
    const base = ACADEMIC_PROJECTS.filter((project) => {
      const catOk = categoryFilter === 'All' || project.category === categoryFilter;
      const hostOk = hostFilter === 'All Hosts' || project.host === hostFilter;
      return catOk && hostOk;
    });

    if (sortMode === 'complexity') {
      return [...base].sort((a, b) => b.complexity - a.complexity);
    }
    if (sortMode === 'newest') {
      return [...base].sort((a, b) => Number(b.year) - Number(a.year));
    }
    return base;
  }, [categoryFilter, hostFilter, sortMode]);

  const filteredSkills = useMemo(() => {
    if (skillFilter === 'All Skills') return TECHNICAL_SKILLS;
    return TECHNICAL_SKILLS.filter((skill) => skill.category === skillFilter);
  }, [skillFilter]);

  const matchingProjectsForSkill = useMemo(() => {
    const tokens = activeSkill.name
      .toLowerCase()
      .split(/[\s,&/+]+/)
      .filter((t) => t.length >= 3);
    return ACADEMIC_PROJECTS.filter((p) =>
      tokens.some(
        (token) =>
          p.stack.some((item) => item.toLowerCase().includes(token)) ||
          p.title.toLowerCase().includes(token) ||
          p.summary.toLowerCase().includes(token)
      )
    ).slice(0, 3);
  }, [activeSkill]);

  const openProjectModal = (project: AcademicProject) => {
    soundEngine.playSfx('katana');
    setSelectedProject(project);
  };

  return (
    <section className="relative z-10 mx-auto max-w-6xl px-6 py-8">
      {/* Quick View Switcher between My Projects and My Skills */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#d4af37]/20 pb-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.playSfx('click');
              onNavigate('projects');
            }}
            className={`min-h-[38px] whitespace-nowrap shrink-0 rounded-xl border px-4 py-1.5 text-xs font-bold transition-colors ${
              mode === 'projects'
                ? 'btn-antique-gold border-transparent'
                : 'border-purple-400/25 bg-[#0d0919] text-slate-300 hover:border-[#d4af37]/50 hover:text-white'
            }`}
          >
            My Projects
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playSfx('click');
              onNavigate('skills');
            }}
            className={`min-h-[38px] whitespace-nowrap shrink-0 rounded-xl border px-4 py-1.5 text-xs font-bold transition-colors ${
              mode === 'skills'
                ? 'btn-antique-gold border-transparent'
                : 'border-purple-400/25 bg-[#0d0919] text-slate-300 hover:border-[#d4af37]/50 hover:text-white'
            }`}
          >
            My Skills
          </button>
        </div>

        <p className="font-mono-tabular text-xs text-[#e4c15a]">
          {mode === 'projects'
            ? `${filteredProjects.length} of ${ACADEMIC_PROJECTS.length} Builds`
            : `${filteredSkills.length} Tracked Competencies`}
        </p>
      </div>

      {mode === 'projects' ? (
        <div>
          <div>
            <p className="text-xs font-medium tracking-widest text-[#e4c15a] uppercase">
              Academic &amp; Web Portfolio
            </p>
            <h2 className="font-display mt-1.5 text-balance text-3xl font-bold tracking-wide text-slate-50 sm:text-4xl">
              My Projects
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
              Filter coursework builds and web applications by discipline or edge hosting platform.
              Click any card to inspect system architecture and measured outcomes.
            </p>
          </div>

          {/* Filter & Sort Controls */}
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-[#d4af37]/20 bg-[#0c0817]/90 p-4 backdrop-blur-sm lg:flex-row lg:items-center">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1.5"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const active = categoryFilter === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => {
                      soundEngine.playSfx('click');
                      setCategoryFilter(category);
                    }}
                    className={`min-h-[38px] whitespace-nowrap shrink-0 rounded-xl px-4 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] ${
                      active
                        ? 'btn-antique-gold'
                        : 'bg-white/5 text-slate-300 hover:bg-purple-500/15 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 rounded-xl bg-white/5 p-1">
                {HOST_FILTERS.map((host) => {
                  const active = hostFilter === host;
                  return (
                    <button
                      key={host}
                      type="button"
                      onClick={() => {
                        soundEngine.playSfx('click');
                        setHostFilter(host);
                      }}
                      className={`min-h-[34px] whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                        active
                          ? 'bg-[#211240] text-[#f5dfa0]'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {host}
                    </button>
                  );
                })}
              </div>

              <label className="sr-only" htmlFor="project-sort">
                Sort projects
              </label>
              <select
                id="project-sort"
                value={sortMode}
                onChange={(e) => {
                  soundEngine.playSfx('click');
                  setSortMode(e.target.value as SortMode);
                }}
                className="min-h-[38px] rounded-xl border border-[#d4af37]/25 bg-[#120c22] px-3 py-2 text-xs font-medium text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
              >
                <option value="featured">Sort: Featured</option>
                <option value="complexity">Sort: Technical Depth</option>
                <option value="newest">Sort: Most Recent</option>
              </select>
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-[#d4af37]/20 bg-[#0d0919] p-10 text-center">
              <p className="text-base font-medium text-slate-200">
                No academic projects match this filter combination.
              </p>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playSfx('click');
                  setCategoryFilter('All');
                  setHostFilter('All Hosts');
                }}
                className="btn-antique-gold mt-4 inline-flex min-h-[40px] items-center rounded-lg px-4 py-2 text-xs font-bold"
              >
                Reset Project Filters
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project, index) => {
                const imgFailed = failedImages[project.id];

                return (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-purple-400/20 bg-[#0d081a]/95 transition-all duration-200 hover:-translate-y-1 hover:border-[#d4af37]/65 hover:shadow-[0_14px_34px_rgba(139,92,246,0.22)]"
                  >
                    <button
                      type="button"
                      onClick={() => openProjectModal(project)}
                      className="relative block w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
                    >
                      {!imgFailed ? (
                        <img
                          src={project.image}
                          alt={`${project.title} interface preview`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                          }
                          className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="flex h-44 w-full items-center justify-center bg-gradient-to-br from-[#1b1133] to-[#261433] p-6">
                          <Code2 className="h-10 w-10 text-[#e4c15a]" aria-hidden="true" />
                        </div>
                      )}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d081a] via-transparent to-transparent" />
                    </button>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                          <span className="text-[#e4c15a]">{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-tabular text-purple-200">{project.host}</span>
                        </div>

                        <h3 className="font-display mt-2 text-xl font-bold tracking-wide text-slate-50">
                          <button
                            type="button"
                            onClick={() => openProjectModal(project)}
                            className="text-left transition-colors hover:text-[#f5dfa0] focus-visible:outline-none focus-visible:underline"
                          >
                            {project.title}
                          </button>
                        </h3>

                        <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-purple-400/15 pt-3.5">
                        <p className="font-mono-tabular text-xs text-slate-400">
                          {project.stack.join(' · ')}
                        </p>

                        <div className="mt-3 flex items-center justify-between gap-4">
                          <button
                            type="button"
                            onClick={() => openProjectModal(project)}
                            className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap shrink-0 text-xs font-semibold text-[#e4c15a] transition-colors hover:text-[#f5dfa0]"
                          >
                            <span>Inspect Architecture</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>

                          <span className="font-mono-tabular text-xs text-slate-400">
                            {project.year}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        /* My Skills Progress Bar View */
        <div>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-medium tracking-widest text-[#e4c15a] uppercase">
                Technical Mastery Matrix
              </p>
              <h2 className="font-display mt-1.5 text-balance text-3xl font-bold tracking-wide text-slate-50 sm:text-4xl">
                My Skills
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
                Select a discipline or click any skill row to inspect applied coursework and
                matching projects.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {SKILL_CATEGORIES.map((cat) => {
                const active = skillFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      soundEngine.playSfx('click');
                      setSkillFilter(cat);
                    }}
                    className={`min-h-[38px] whitespace-nowrap shrink-0 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors duration-150 ${
                      active
                        ? 'btn-antique-gold border-transparent'
                        : 'border-purple-400/20 bg-[#0d0919] text-slate-300 hover:border-[#d4af37]/50 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-3.5 lg:col-span-7">
              {filteredSkills.map((skill, idx) => {
                const isSelected = activeSkill.id === skill.id;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playSfx('click');
                      setActiveSkill(skill);
                    }}
                    className={`w-full rounded-xl border p-4 text-left transition-colors duration-150 ${
                      isSelected
                        ? 'border-[#d4af37]/70 bg-[#160e2a]'
                        : 'border-purple-400/20 bg-[#0d0919]/90 hover:border-[#d4af37]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-slate-100">{skill.name}</p>
                        <p className="mt-0.5 text-xs text-slate-400">
                          {skill.category}
                          <span className="mx-2 text-slate-600" aria-hidden="true">
                            ·
                          </span>
                          {skill.experience}
                        </p>
                      </div>
                      <span className="font-mono-tabular text-sm font-semibold text-[#e4c15a]">
                        {skill.proficiency}%
                      </span>
                    </div>

                    <div
                      className="mt-3 h-2 w-full overflow-hidden rounded-full bg-purple-950/70"
                      role="progressbar"
                      aria-valuenow={skill.proficiency}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${skill.name} proficiency ${skill.proficiency} percent`}
                    >
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: skill.proficiency / 100 }}
                        transition={{
                          duration: 0.65,
                          delay: idx * 0.04,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        style={{ transformOrigin: 'left center' }}
                        className="h-full w-full rounded-full bg-gradient-to-r from-[#7e22ce] via-[#a855f7] to-[#e4c15a]"
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#d4af37]/25 bg-[#0d0919]/90 p-6 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-purple-400/15 pb-4">
                  <div>
                    <p className="text-xs font-medium text-[#e4c15a]">Selected Competency</p>
                    <h3 className="font-display mt-1 text-2xl font-bold text-white">
                      {activeSkill.name}
                    </h3>
                  </div>
                  <span className="font-mono-tabular text-2xl font-semibold text-[#e4c15a]">
                    {activeSkill.proficiency}%
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">{activeSkill.detail}</p>

                <div className="mt-6 grid grid-cols-2 gap-4 border-y border-purple-400/15 py-4">
                  <div>
                    <span className="text-xs text-slate-400">Experience Span</span>
                    <p className="mt-1 text-sm font-semibold text-slate-100">
                      {activeSkill.experience}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400">Applied Projects</span>
                    <p className="font-mono-tabular mt-1 text-sm font-semibold text-slate-100">
                      {activeSkill.projectsUsed} Builds
                    </p>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="flex items-center gap-2 text-xs font-medium text-slate-400">
                    <Layers className="h-3.5 w-3.5 text-[#e4c15a]" aria-hidden="true" />
                    <span>Related Academic Projects</span>
                  </p>

                  <div className="mt-3 space-y-2.5">
                    {matchingProjectsForSkill.length > 0 ? (
                      matchingProjectsForSkill.map((proj) => (
                        <button
                          key={proj.id}
                          type="button"
                          onClick={() => openProjectModal(proj)}
                          className="flex w-full items-center justify-between rounded-lg border border-purple-400/20 bg-white/[0.03] px-3.5 py-2.5 text-left text-xs transition-colors hover:border-[#d4af37]/50 hover:bg-purple-500/10"
                        >
                          <span className="font-medium text-slate-100">{proj.title}</span>
                          <span className="font-mono-tabular text-[#e4c15a]">{proj.host}</span>
                        </button>
                      ))
                    ) : (
                      <p className="text-xs text-slate-400">
                        Applied across core Computer Science coursework and laboratory benchmarks.
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-purple-400/15 pt-4 text-xs text-slate-400">
                Hosting proficiency verified across Vercel and Netlify CI/CD pipelines.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Project Architecture Detail Modal */}
      {selectedProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#d4af37]/40 bg-[#0d0819] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#e4c15a]">
                  {selectedProject.category} · {selectedProject.course} · Deployed on{' '}
                  {selectedProject.host}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display mt-1.5 text-3xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close project details"
                onClick={() => {
                  soundEngine.playSfx('click');
                  setSelectedProject(null);
                }}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 hover:border-[#d4af37] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {!failedImages[selectedProject.id] ? (
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                referrerPolicy="no-referrer"
                className="mt-5 h-56 w-full rounded-xl border border-[#d4af37]/25 object-cover sm:h-64"
              />
            ) : null}

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-300">
              <div>
                <h4 className="font-semibold text-white">Overview</h4>
                <p className="mt-1.5">{selectedProject.summary}</p>
              </div>

              <div>
                <h4 className="font-semibold text-white">System Architecture</h4>
                <p className="mt-1.5">{selectedProject.architecture}</p>
              </div>

              <div>
                <h4 className="font-semibold text-white">Measured Outcomes</h4>
                <ul className="mt-2 space-y-1.5 text-slate-300">
                  {selectedProject.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#d4af37]" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-white/10 pt-4">
                <p className="font-mono-tabular text-xs text-purple-200">
                  Stack: {selectedProject.stack.join(' · ')}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => soundEngine.playSfx('katana')}
                className="btn-antique-gold inline-flex min-h-[42px] items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-bold"
              >
                <span>Open {selectedProject.host} Platform</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => soundEngine.playSfx('click')}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-[#d4af37] hover:text-white"
              >
                <span>View Source on GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
