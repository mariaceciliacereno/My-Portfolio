import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Music, Pause, Play, Terminal } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { AmbientAtmosphere } from './components/AmbientAtmosphere';
import { ContactAndNewsletter } from './components/ContactAndNewsletter';
import { DashboardSection } from './components/DashboardSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { KatanaDivider } from './components/KatanaDivider';
import { Navbar } from './components/Navbar';
import { ResumeSection } from './components/ResumeSection';
import { TerminalModal } from './components/TerminalSection';
import { ViewId } from './types/navigation';
import { MusicMood, soundEngine } from './utils/soundEngine';

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>('home');
  const [cliOpen, setCliOpen] = useState(false);
  const [ambientOn, setAmbientOn] = useState(false);
  const [sfxMuted, setSfxMuted] = useState(false);
  const [mood, setMood] = useState<MusicMood>('infinity');
  const [volume, setVolume] = useState(0.45);

  const handleNavigate = (view: ViewId) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleAmbient = () => {
    const next = soundEngine.toggleAmbient();
    setAmbientOn(next);
    soundEngine.playSfx('chime');
  };

  const handleToggleSfx = () => {
    const nextMuted = !sfxMuted;
    setSfxMuted(nextMuted);
    soundEngine.setSfxMuted(nextMuted);
    if (!nextMuted) {
      soundEngine.playSfx('click');
    }
  };

  const handleChangeMood = (nextMood: MusicMood) => {
    soundEngine.playSfx('katana');
    setMood(nextMood);
    soundEngine.setMood(nextMood);
    if (!ambientOn) {
      const started = soundEngine.startAmbient();
      setAmbientOn(started);
    }
  };

  const handleVolumeChange = (nextVol: number) => {
    setVolume(nextVol);
    soundEngine.setVolume(nextVol);
  };

  const cycleDockMood = () => {
    handleChangeMood(mood === 'infinity' ? 'wisteria' : 'infinity');
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-[#05040a] text-[#e8e4f3]">
      {/* Obsidian night atmosphere, rotating mystical sigil, stars, purple particles & glowing cursor */}
      <AmbientAtmosphere />

      {/* Responsive Click Navigation Header */}
      <Navbar activeView={activeView} onNavigate={handleNavigate} />

      {/* Smooth Page Transitions Across the 7 Portfolio Sections */}
      <main className="relative z-10 flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeView === 'home' ? (
              <HeroSection
                onNavigate={handleNavigate}
                ambientOn={ambientOn}
                onToggleAmbient={handleToggleAmbient}
                sfxMuted={sfxMuted}
                onToggleSfx={handleToggleSfx}
                mood={mood}
                onChangeMood={handleChangeMood}
                volume={volume}
                onVolumeChange={handleVolumeChange}
              />
            ) : null}

            {activeView === 'about' ? <AboutSection onNavigate={handleNavigate} /> : null}

            {activeView === 'education' ? (
              <EducationSection onNavigate={handleNavigate} />
            ) : null}

            {activeView === 'skills' ? (
              <DashboardSection mode="skills" onNavigate={handleNavigate} />
            ) : null}

            {activeView === 'projects' ? (
              <DashboardSection mode="projects" onNavigate={handleNavigate} />
            ) : null}

            {activeView === 'resume' ? <ResumeSection onNavigate={handleNavigate} /> : null}

            {activeView === 'contact' ? <ContactAndNewsletter /> : null}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Persistent Floating Bottom-Right Music & CLI Dock */}
      <div className="no-print fixed bottom-4 right-4 z-30 hidden items-center gap-2 rounded-xl border border-[#d4af37]/40 bg-[#0b0716]/95 p-1.5 shadow-[0_0_28px_rgba(139,92,246,0.28)] backdrop-blur-md sm:flex">
        <button
          type="button"
          onClick={handleToggleAmbient}
          className={`inline-flex min-h-[36px] items-center gap-2 whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
            ambientOn
              ? 'btn-antique-gold'
              : 'bg-[#170f2b] text-slate-100 hover:bg-[#231642]'
          }`}
        >
          {ambientOn ? (
            <>
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 text-[#e4c15a]" aria-hidden="true" />
              <span>{mood === 'infinity' ? 'Play Infinity Castle' : 'Play Wisteria'}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={cycleDockMood}
          title="Switch Music Theme"
          className="inline-flex min-h-[36px] max-w-[175px] items-center gap-1.5 truncate rounded-lg border border-[#d4af37]/25 bg-[#140d26] px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#d4af37]"
        >
          <Music className="h-3.5 w-3.5 shrink-0 text-[#e4c15a]" aria-hidden="true" />
          <span className="truncate">
            {mood === 'infinity' ? 'To The Infinity Castle' : 'Shinobu Wisteria'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playSfx('katana');
            setCliOpen(true);
          }}
          className="font-mono-tabular inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-purple-400/35 bg-[#140d26] px-3 py-1.5 text-xs font-semibold text-purple-100 transition-colors hover:border-[#d4af37]"
        >
          <Terminal className="h-3.5 w-3.5 text-[#e4c15a]" aria-hidden="true" />
          <span>CLI ~</span>
        </button>
      </div>

      {/* Interactive CLI Drawer Modal */}
      <TerminalModal open={cliOpen} onClose={() => setCliOpen(false)} onNavigate={handleNavigate} />

      <KatanaDivider />

      <Footer activeView={activeView} onNavigate={handleNavigate} />
    </div>
  );
}
