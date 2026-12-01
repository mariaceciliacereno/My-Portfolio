import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { EDUCATION_RECORDS } from '../data/portfolioData';
import { ViewId } from '../types/navigation';
import { soundEngine } from '../utils/soundEngine';

interface EducationSectionProps {
  onNavigate: (view: ViewId) => void;
}

export function EducationSection({ onNavigate }: EducationSectionProps) {
  return (
    <section className="relative z-10 mx-auto max-w-6xl px-6 py-8">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-medium tracking-widest text-[#e4c15a] uppercase">
            Academic Foundation
          </p>
          <h2 className="font-display mt-2 text-balance text-3xl font-bold tracking-wide text-slate-50 sm:text-4xl">
            My Education
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
            Academic progression from primary and secondary schooling through Bachelor of Science
            in Computer Science at ACLC College of Iriga, Inc., focused on programming, web
            development fundamentals, database concepts, and practical office OJT training.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.playSfx('click');
              onNavigate('skills');
            }}
            className="btn-antique-gold inline-flex min-h-[42px] items-center rounded-xl px-5 py-2 text-xs font-bold"
          >
            Explore My Skills
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {EDUCATION_RECORDS.map((edu, idx) => (
          <motion.article
            key={edu.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-[#d4af37]/25 bg-[#0c0718]/90 p-6 transition-colors hover:border-[#d4af37]/55 sm:p-8"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#d4af37]/35 bg-[#160e2a] text-[#e4c15a]">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono-tabular text-xs text-[#e4c15a]">{edu.period}</p>
                    <p className="text-xs text-slate-400">{edu.institution}</p>
                  </div>
                </div>
              </div>

              <h3 className="font-display mt-5 text-2xl font-bold text-white">{edu.degree}</h3>

              <p className="mt-2 text-sm font-medium text-purple-200">{edu.standing}</p>
              <p className="mt-1.5 text-xs text-slate-400">Specialization: {edu.focus}</p>

              <div className="mt-6 border-t border-purple-400/15 pt-5">
                <p className="text-xs font-semibold tracking-wide text-slate-200 uppercase">
                  Core Coursework &amp; Applied Modules
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
                  {edu.coursework.map((course) => (
                    <li key={course} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#d4af37]" />
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 border-t border-purple-400/15 pt-4 text-xs text-slate-400">
              Verified academic progression · Bachelor of Science in Computer Science
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
