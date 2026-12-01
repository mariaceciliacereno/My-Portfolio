import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Briefcase,
  CheckCircle2,
  Cpu,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  User,
} from 'lucide-react';
import { COMBINATION_RESUME, CAREER_PROFILES } from '../data/portfolioData';
import { ViewId } from '../types/navigation';
import { soundEngine } from '../utils/soundEngine';

interface ResumeSectionProps {
  onNavigate: (view: ViewId) => void;
}

export function ResumeSection({ onNavigate }: ResumeSectionProps) {
  const r = COMBINATION_RESUME;
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section className="relative z-10 mx-auto max-w-5xl px-6 py-8">
      <div>
        <h2 className="font-display text-3xl font-bold tracking-wide text-slate-50 sm:text-4xl">
          My Resume
        </h2>
        <p className="mt-1.5 text-sm text-slate-300">
          Professional summary, capstone system, OJT experience, educational background, and
          technical skills.
        </p>
      </div>

      {/* Dark-Magi Resume Document */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="mt-7 rounded-2xl border border-[#d4af37]/30 bg-[#0b0716]/95 p-6 sm:p-10"
      >
        {/* Document Header with 2x2 ID Portrait */}
        <div className="flex flex-col gap-6 border-b border-[#d4af37]/25 pb-6 sm:flex-row sm:items-center">
          <div className="h-32 w-32 shrink-0 overflow-hidden rounded-xl border-2 border-[#d4af37]/50 bg-[#140d26] shadow-md sm:h-36 sm:w-36">
            {photoFailed ? (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#190e33] to-[#0a0614] p-2 text-center">
                <User className="h-8 w-8 text-[#e4c15a]" aria-hidden="true" />
                <span className="mt-1 text-[11px] font-semibold text-purple-200">
                  Maria Cecilia Cereno
                </span>
              </div>
            ) : (
              <img
                src={r.photoUrl}
                alt={`${r.fullName} 2x2 resume portrait`}
                referrerPolicy="no-referrer"
                onError={() => setPhotoFailed(true)}
                className="h-full w-full object-cover object-top"
              />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="font-display text-3xl font-bold tracking-wide text-white sm:text-4xl">
              {r.fullName}
            </h3>
            <p className="mt-1 text-sm font-medium text-purple-200">
              Bachelor of Science in Computer Science · ACLC College of Iriga, Inc.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-2.5 text-xs text-slate-200 md:grid-cols-3 md:text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e4c15a]" aria-hidden="true" />
                <span>{r.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#e4c15a]" aria-hidden="true" />
                <span className="font-mono-tabular">Contact: {r.contactNumber}</span>
              </div>
              <div className="flex items-center gap-2 min-w-0">
                <Mail className="h-4 w-4 shrink-0 text-[#e4c15a]" aria-hidden="true" />
                <a
                  href={`mailto:${r.email}`}
                  className="truncate text-purple-200 hover:text-[#e4c15a] hover:underline"
                >
                  {r.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Row 1: Professional Summary & Core Competencies */}
        <div className="mt-7 grid grid-cols-1 gap-7 border-b border-white/10 pb-7 lg:grid-cols-12">
          <div className="lg:col-span-6 lg:border-r lg:border-[#d4af37]/20 lg:pr-7">
            <h4 className="font-display flex items-center gap-2 text-base font-bold tracking-wider text-[#e4c15a] uppercase">
              <User className="h-4 w-4" aria-hidden="true" />
              <span>Professional Summary</span>
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-slate-200">{r.professionalSummary}</p>
          </div>

          <div className="lg:col-span-6">
            <h4 className="font-display flex items-center gap-2 text-base font-bold tracking-wider text-[#e4c15a] uppercase">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Core Competencies</span>
            </h4>
            <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-slate-200 sm:grid-cols-2 lg:grid-cols-1">
              {r.coreCompetencies.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#d4af37]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Row 2: Capstone Project & Practical Experience */}
        <div className="mt-7 grid grid-cols-1 gap-7 border-b border-white/10 pb-7 lg:grid-cols-12">
          <div className="lg:col-span-6 lg:border-r lg:border-[#d4af37]/20 lg:pr-7">
            <h4 className="font-display flex items-center gap-2 text-base font-bold tracking-wider text-[#e4c15a] uppercase">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>Capstone Project</span>
            </h4>
            <p className="mt-3 text-sm font-semibold leading-snug text-white">
              {r.capstoneProject.title}
            </p>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
              {r.capstoneProject.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#d4af37]" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <h4 className="font-display flex items-center gap-2 text-base font-bold tracking-wider text-[#e4c15a] uppercase">
              <Briefcase className="h-4 w-4" aria-hidden="true" />
              <span>Practical Experience</span>
            </h4>
            <div className="mt-3 space-y-4">
              {r.practicalExperience.map((exp) => (
                <div key={exp.id}>
                  <p className="text-sm font-semibold text-white">{exp.role}</p>
                  <p className="mt-0.5 text-xs font-medium text-purple-200">
                    {exp.organization} · {exp.location}
                  </p>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {exp.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#d4af37]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Row 3: Educational Background (4-Column Grid matching PDF) */}
        <div className="mt-7 border-b border-white/10 pb-7">
          <h4 className="font-display flex items-center gap-2 text-base font-bold tracking-wider text-[#e4c15a] uppercase">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>Educational Background</span>
          </h4>
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {r.educationalBackground.map((edu) => (
              <div
                key={`${edu.level}-${edu.yearLabel}`}
                className="rounded-xl border border-purple-400/20 bg-white/[0.02] p-4"
              >
                <p className="text-sm font-semibold text-white">{edu.level}</p>
                <p className="mt-1 text-xs text-purple-200">{edu.institution}</p>
                {edu.location ? (
                  <p className="mt-0.5 text-xs text-slate-400">{edu.location}</p>
                ) : null}
                <p className="font-mono-tabular mt-2 text-xs font-medium text-[#e4c15a]">
                  {edu.yearLabel}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Row 4: Technical Skills & Career Profiles / Next Actions */}
        <div className="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-12">
          <div className="lg:col-span-6 lg:border-r lg:border-[#d4af37]/20 lg:pr-7">
            <h4 className="font-display flex items-center gap-2 text-base font-bold tracking-wider text-[#e4c15a] uppercase">
              <Cpu className="h-4 w-4" aria-hidden="true" />
              <span>Technical Skills</span>
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-200">
              {r.technicalSkills.map((skill) => (
                <li key={skill} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#d4af37]" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <h4 className="font-display text-base font-bold tracking-wider text-[#e4c15a] uppercase">
                Verified Career Profiles
              </h4>
              <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {CAREER_PROFILES.map((p) => `${p.platform} (${p.verificationNote})`).join(' · ')}
              </p>
              <p className="mt-3 text-xs text-slate-400">
                Character and workplace references available upon request.
              </p>
            </div>

            <div className="no-print mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playSfx('click');
                  onNavigate('contact');
                }}
                className="btn-antique-gold inline-flex min-h-[40px] items-center rounded-lg px-4 py-2 text-xs font-bold"
              >
                Contact Maria Cecilia Cereno
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playSfx('click');
                  onNavigate('about');
                }}
                className="inline-flex min-h-[40px] items-center rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-[#d4af37]"
              >
                View 6 Career Profiles
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
