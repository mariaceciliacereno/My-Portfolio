import { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, ShieldCheck, X } from 'lucide-react';
import { CAREER_PROFILES, CareerProfile, OWNER_PROFILE } from '../data/portfolioData';
import { ViewId } from '../types/navigation';
import { soundEngine } from '../utils/soundEngine';

interface AboutSectionProps {
  onNavigate: (view: ViewId) => void;
}

export function AboutSection({ onNavigate }: AboutSectionProps) {
  const [selectedProfile, setSelectedProfile] = useState<CareerProfile | null>(null);
  const [imgError, setImgError] = useState(false);

  const handleOpenProfile = (profile: CareerProfile) => {
    soundEngine.playSfx('katana');
    setSelectedProfile(profile);
  };

  return (
    <section className="relative z-10 mx-auto max-w-6xl px-6 py-8">
      {/* Top Split: About Bio + Portrait */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12"
      >
        <div className="flex flex-col justify-between rounded-2xl border border-[#d4af37]/25 bg-[#0c0718]/90 p-6 sm:p-8 lg:col-span-8">
          <div>
            <p className="text-xs font-medium tracking-widest text-[#e4c15a] uppercase">
              About Me
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-slate-50 sm:text-4xl">
              {OWNER_PROFILE.fullName}
            </h2>
            <p className="mt-1.5 text-sm font-medium text-purple-200">
              {OWNER_PROFILE.degree} Student · {OWNER_PROFILE.location}
            </p>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              {OWNER_PROFILE.bioParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#d4af37]/15 pt-5">
            <button
              type="button"
              onClick={() => {
                soundEngine.playSfx('katana');
                onNavigate('education');
              }}
              className="btn-antique-gold inline-flex min-h-[42px] items-center rounded-xl px-5 py-2 text-xs font-bold"
            >
              View My Education
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playSfx('click');
                onNavigate('projects');
              }}
              className="inline-flex min-h-[42px] items-center rounded-xl border border-[#d4af37]/35 bg-[#150e28] px-5 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-[#e4c15a]"
            >
              Inspect My Projects
            </button>
          </div>
        </div>

        <div className="flex flex-col overflow-hidden rounded-2xl border border-[#d4af37]/25 bg-[#0c0718]/90 lg:col-span-4">
          {!imgError ? (
            <img
              src={OWNER_PROFILE.portraitImage}
              alt="Shinobu Kocho Demon Slayer portrait for Maria Cecilia Cereno"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-72 w-full object-cover object-top lg:h-full"
            />
          ) : (
            <div className="flex h-72 w-full items-center justify-center bg-[#150e28] lg:h-full">
              <span className="font-display text-2xl font-bold text-[#e4c15a]">MCC</span>
            </div>
          )}
        </div>
      </motion.div>

      {/* Six Professional Career Profiles */}
      <div className="mt-10">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-widest text-[#e4c15a] uppercase">
              Professional Presence
            </p>
            <h3 className="font-display mt-1 text-2xl font-bold text-slate-50 sm:text-3xl">
              Six Verified Career &amp; Freelance Profiles
            </h3>
          </div>
          <p className="text-xs text-slate-400">
            Web Portfolio Deployments: <span className="text-[#e4c15a]">Vercel</span> ·{' '}
            <span className="text-purple-300">Netlify</span>
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CAREER_PROFILES.map((profile, idx) => {
            const hasValidId = profile.verificationNote.toLowerCase().includes('valid id');
            return (
              <motion.article
                key={profile.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between rounded-2xl border border-purple-400/20 bg-[#0d0919]/90 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d4af37]/55"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono-tabular text-slate-400">
                      0{idx + 1}. {profile.platform}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-medium ${
                        hasValidId ? 'text-[#e4c15a]' : 'text-purple-300'
                      }`}
                    >
                      {hasValidId ? (
                        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : null}
                      <span>{profile.verificationNote}</span>
                    </span>
                  </div>

                  <h4 className="font-display mt-2.5 text-xl font-bold text-white">
                    {profile.platform}
                  </h4>
                  <p className="mt-1 text-xs font-medium text-purple-200">{profile.headline}</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">{profile.focus}</p>
                </div>

                <div className="mt-5 border-t border-purple-400/15 pt-3.5">
                  <p className="font-mono-tabular truncate text-xs text-slate-400">
                    {profile.handle}
                  </p>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleOpenProfile(profile)}
                      className="text-xs font-semibold text-slate-200 transition-colors hover:text-[#e4c15a]"
                    >
                      Profile Details
                    </button>
                    <a
                      href={profile.url}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => soundEngine.playSfx('click')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e4c15a] transition-colors hover:text-[#f5dfa0]"
                    >
                      <span>Visit</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Profile Modal */}
      {selectedProfile ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="about-profile-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProfile(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[#d4af37]/40 bg-[#0d0819] p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#e4c15a]">
                  {selectedProfile.verificationNote}
                </p>
                <h3
                  id="about-profile-title"
                  className="font-display mt-1 text-3xl font-bold text-white"
                >
                  {selectedProfile.platform}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close profile details"
                onClick={() => {
                  soundEngine.playSfx('click');
                  setSelectedProfile(null);
                }}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 hover:border-[#d4af37] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-sm font-medium text-purple-200">{selectedProfile.headline}</p>
            <p className="font-mono-tabular mt-1 text-xs text-slate-400">
              {selectedProfile.handle}
            </p>

            <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm text-slate-300">
              {selectedProfile.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#d4af37]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center justify-end gap-3 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playSfx('click');
                  setSelectedProfile(null);
                }}
                className="min-h-[40px] rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
              >
                Close
              </button>
              <a
                href={selectedProfile.url}
                target="_blank"
                rel="noreferrer"
                onClick={() => soundEngine.playSfx('katana')}
                className="btn-antique-gold inline-flex min-h-[40px] items-center gap-2 rounded-lg px-5 py-2 text-xs font-bold"
              >
                <span>Open {selectedProfile.platform}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
