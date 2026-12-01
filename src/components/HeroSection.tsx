import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Music,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { BLOG_POSTS, BlogPost, HERO_METRICS, OWNER_PROFILE } from '../data/portfolioData';
import { ViewId } from '../types/navigation';
import { MusicMood, soundEngine } from '../utils/soundEngine';
import { MysticalSigilRing } from './MysticalSigilRing';
import { ScrollSpotlightFrame } from './ScrollSpotlightFrame';

const SHINOBU_VIDEO_URL = '/assets/aistudio/shinobu_7212ae98.mp4';

interface HeroSectionProps {
  onNavigate: (view: ViewId) => void;
  ambientOn: boolean;
  onToggleAmbient: () => void;
  sfxMuted: boolean;
  onToggleSfx: () => void;
  mood: MusicMood;
  onChangeMood: (mood: MusicMood) => void;
  volume: number;
  onVolumeChange: (vol: number) => void;
}

export function HeroSection({
  onNavigate,
  ambientOn,
  onToggleAmbient,
  sfxMuted,
  onToggleSfx,
  mood,
  onChangeMood,
  volume,
  onVolumeChange,
}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);
  const [showVideo, setShowVideo] = useState(true);
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const activeDispatch = BLOG_POSTS[spotlightIndex];

  const cycleSpotlight = (dir: -1 | 1) => {
    soundEngine.playSfx('click');
    setSpotlightIndex((prev) => (prev + dir + BLOG_POSTS.length) % BLOG_POSTS.length);
  };

  return (
    <section className="relative z-10 mx-auto max-w-6xl px-6 pb-8 pt-8 lg:pt-12">
      {/* Hero Top Split */}
      <div className="flex flex-col-reverse items-start justify-between gap-10 lg:flex-row lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl flex-1"
        >
          <p className="text-xs font-medium tracking-widest text-[#e4c15a] uppercase sm:text-sm">
            {OWNER_PROFILE.themeSubtitle}
            <span className="mx-2 text-slate-500" aria-hidden="true">
              ·
            </span>
            <span className="text-purple-200">Shinobu Kocho Theme</span>
          </p>

          <h1 className="font-display mt-3 text-balance text-4xl font-bold leading-[1.08] tracking-wide text-slate-50 sm:text-5xl lg:text-[3.7rem]">
            {OWNER_PROFILE.fullName}
          </h1>

          <p className="mt-3 text-base font-medium text-purple-200 sm:text-lg">
            {OWNER_PROFILE.degree} Student
            <span className="mx-2 text-[#d4af37]" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-300">System Development &amp; Web Fundamentals</span>
          </p>

          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {OWNER_PROFILE.tagline}
          </p>

          {/* Glowing Gold Primary Button + Silver/Purple Secondary Controls */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                soundEngine.playSfx('katana');
                onNavigate('projects');
              }}
              className="btn-antique-gold inline-flex min-h-[44px] items-center whitespace-nowrap shrink-0 rounded-xl px-6 py-2.5 text-sm font-bold tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e4c15a]"
            >
              My Projects
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playSfx('click');
                onNavigate('about');
              }}
              className="inline-flex min-h-[44px] items-center whitespace-nowrap shrink-0 rounded-xl border border-[#d4af37]/40 bg-[#110a24]/85 px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-[#d4af37] hover:bg-[#1a0f36] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
            >
              About Me
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playSfx('click');
                onNavigate('resume');
              }}
              className="inline-flex min-h-[44px] items-center whitespace-nowrap shrink-0 rounded-xl border border-slate-300/25 bg-[#110a24]/70 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors duration-150 hover:border-purple-400/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              My Resume
            </button>
          </div>

          {/* Permanent Infinity Castle & Shinobu Wisteria Audio Console */}
          <div className="mt-6 rounded-xl border border-[#d4af37]/25 bg-[#0c0718]/90 p-3.5 backdrop-blur-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={onToggleAmbient}
                  className={`inline-flex min-h-[38px] items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border px-4 py-1.5 text-xs font-semibold transition-colors ${
                    ambientOn
                      ? 'border-[#e4c15a] bg-[#d4af37]/20 text-[#f5dfa0] shadow-[0_0_16px_rgba(212,175,55,0.3)]'
                      : 'border-[#d4af37]/40 bg-[#150e28] text-slate-100 hover:border-[#e4c15a]'
                  }`}
                >
                  {ambientOn ? (
                    <>
                      <Pause className="h-3.5 w-3.5 text-[#e4c15a]" aria-hidden="true" />
                      <span>
                        {mood === 'infinity' ? 'Pause Infinity Castle' : 'Pause Wisteria'}
                      </span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 text-[#e4c15a]" aria-hidden="true" />
                      <span>
                        {mood === 'infinity' ? 'Play Infinity Castle' : 'Play Shinobu Wisteria'}
                      </span>
                    </>
                  )}
                </button>

                <div className="flex flex-wrap items-center gap-1 rounded-lg bg-white/5 p-1">
                  <button
                    type="button"
                    onClick={() => onChangeMood('infinity')}
                    className={`min-h-[30px] whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      mood === 'infinity'
                        ? 'bg-[#d4af37]/25 text-[#f5dfa0]'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    To The Infinity Castle
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeMood('wisteria')}
                    className={`min-h-[30px] whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      mood === 'wisteria'
                        ? 'bg-purple-600/45 text-purple-100'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Shinobu Wisteria
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onToggleSfx}
                  aria-pressed={!sfxMuted}
                  className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-white/15 bg-[#150e28] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#d4af37]/50"
                >
                  {sfxMuted ? (
                    <>
                      <VolumeX className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      <span>SFX: Off</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5 text-[#e4c15a]" aria-hidden="true" />
                      <span>SFX: On</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex min-w-[130px] items-center gap-2">
                <Music className="h-3.5 w-3.5 shrink-0 text-[#e4c15a]" aria-hidden="true" />
                <label htmlFor="hero-volume" className="sr-only">
                  Audio Volume
                </label>
                <input
                  id="hero-volume"
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={volume}
                  onChange={(e) => onVolumeChange(Number(e.target.value))}
                  className="h-1.5 w-24 cursor-pointer appearance-none rounded-lg bg-purple-950 accent-[#d4af37] sm:w-28"
                />
                <span className="font-mono-tabular w-9 text-right text-xs text-slate-200">
                  {Math.round(volume * 100)}%
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Permanent Shinobu Kocho Demon Slayer Video & Portrait surrounded by Animated Butterfly Sigil Ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative m-6 flex shrink-0 items-center justify-center self-center lg:m-4 lg:self-auto"
        >
          <div
            className="animate-aura-breathe pointer-events-none absolute -inset-6 rounded-full blur-2xl"
            style={{
              background:
                'radial-gradient(circle, rgba(168,85,247,0.48) 0%, rgba(94,234,212,0.2) 48%, rgba(212,175,55,0.22) 70%, transparent 82%)',
            }}
            aria-hidden="true"
          />

          <MysticalSigilRing />

          <div className="relative flex flex-col items-center">
            <div className="relative h-40 w-40 overflow-hidden rounded-full border-2 border-[#d4af37]/80 bg-[#120b22] shadow-[0_0_38px_rgba(168,85,247,0.45)] sm:h-48 sm:w-48 lg:h-52 lg:w-52">
              {showVideo ? (
                <video
                  src={SHINOBU_VIDEO_URL}
                  autoPlay
                  loop
                  muted
                  playsInline
                  poster={OWNER_PROFILE.portraitImage}
                  onError={() => setShowVideo(false)}
                  className="h-full w-full object-cover object-center"
                />
              ) : !imgError ? (
                <img
                  src={OWNER_PROFILE.portraitImage}
                  alt="Shinobu Kocho Demon Slayer portrait for Maria Cecilia Cereno"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-[50%_18%]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#2b174d] to-[#0d0718] p-4 text-center">
                  <span className="font-display text-lg font-bold text-[#e4c15a]">MCC</span>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playSfx('click');
                setShowVideo((prev) => !prev);
              }}
              className="relative z-10 mt-3 min-h-[34px] whitespace-nowrap shrink-0 rounded-lg border border-[#d4af37]/40 bg-[#120b22]/90 px-3 py-1 text-xs font-medium text-purple-100 transition-colors hover:border-[#e4c15a]"
            >
              {showVideo ? 'Show Portrait' : 'Show Shinobu Video'}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Antique Gold Scroll Dispatch Carousel */}
      <div className="mt-8">
        <ScrollSpotlightFrame>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d4af37]/20 pb-3 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display text-sm font-bold tracking-wider text-[#e4c15a]">
                ARCHIVAL DISPATCH
              </span>
              <span className="text-slate-500" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-300">Computer Science Insights</span>
              <span className="text-slate-500" aria-hidden="true">
                ·
              </span>
              <span className="font-mono-tabular text-purple-300">Vol. 2026</span>
            </div>

            <span className="font-mono-tabular text-slate-300">
              Chronicle {spotlightIndex + 1} of {BLOG_POSTS.length}
            </span>
          </div>

          <div className="mt-4 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="hidden h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-[#d4af37]/35 bg-[#140d24] sm:block">
                <img
                  src={activeDispatch.coverImage || '/src/assets/images/blog_moonlight_code_1795417363575.jpg'}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div>
                <p className="text-xs font-medium tracking-wide text-[#e4c15a]">
                  {activeDispatch.category}
                  <span className="mx-2 text-slate-500" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-slate-300">{activeDispatch.publishedAt}</span>
                  <span className="mx-2 text-slate-500" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono-tabular text-purple-200">{activeDispatch.readTime}</span>
                </p>
                <h2 className="font-display mt-1 text-lg font-semibold leading-snug text-white sm:text-xl">
                  {activeDispatch.title}
                </h2>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
              <button
                type="button"
                aria-label="Previous chronicle"
                onClick={() => cycleSpotlight(-1)}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#d4af37]/30 bg-[#140d24] text-[#e4c15a] transition-colors hover:border-[#e4c15a] hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next chronicle"
                onClick={() => cycleSpotlight(1)}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#d4af37]/30 bg-[#140d24] text-[#e4c15a] transition-colors hover:border-[#e4c15a] hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playSfx('katana');
                  setActivePost(activeDispatch);
                }}
                className="btn-antique-gold inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-xs font-bold"
              >
                <span>Read Full Insight</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </ScrollSpotlightFrame>
      </div>

      {/* Full-Width 4-Column Key Metrics Strip */}
      <div className="mt-7 grid grid-cols-1 gap-4 border-t border-[#d4af37]/20 pt-5 sm:grid-cols-2 lg:grid-cols-4">
        {HERO_METRICS.map((metric) => (
          <div key={metric.label} className="flex flex-col justify-between px-2 py-1">
            <span className="text-xs font-medium text-slate-400">{metric.label}</span>
            <span className="font-mono-tabular mt-1 text-xl font-semibold tracking-tight text-[#f5dfa0] sm:text-2xl">
              {metric.value}
            </span>
            <span className="mt-0.5 text-xs text-slate-300">{metric.note}</span>
          </div>
        ))}
      </div>

      {/* Archival Dispatch Article Reader Modal */}
      {activePost ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="hero-insight-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setActivePost(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#d4af37]/40 bg-[#0d0819] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#e4c15a]">
                  {activePost.category} · {activePost.publishedAt} ·{' '}
                  <span className="font-mono-tabular">{activePost.readTime}</span>
                </p>
                <h3
                  id="hero-insight-title"
                  className="font-display mt-2 text-3xl font-bold leading-tight text-white"
                >
                  {activePost.title}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close article"
                onClick={() => {
                  soundEngine.playSfx('click');
                  setActivePost(null);
                }}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 hover:border-[#d4af37] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
              {activePost.content.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 rounded-xl border border-[#d4af37]/25 bg-purple-950/20 p-5">
              <h4 className="text-sm font-semibold text-[#e4c15a]">Key Engineering Takeaways</h4>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-300">
                {activePost.keyTakeaways.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#d4af37]" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
