import { OWNER_PROFILE } from '../data/portfolioData';
import { ViewId } from '../types/navigation';
import { soundEngine } from '../utils/soundEngine';

interface FooterProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
}

const FOOTER_VIEWS: { id: ViewId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'education', label: 'My Education' },
  { id: 'skills', label: 'My Skills' },
  { id: 'projects', label: 'My Projects' },
  { id: 'resume', label: 'My Resume' },
  { id: 'contact', label: 'Contact Me' },
];

export function Footer({ activeView, onNavigate }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-[#d4af37]/20 bg-[#05040a]/95">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-6 lg:flex-row lg:items-center">
        <div>
          <p className="font-display text-base font-bold tracking-wider text-[#e4c15a]">
            {OWNER_PROFILE.brandTitle}
            <span className="mx-2 text-slate-600" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-100">{OWNER_PROFILE.fullName}</span>
          </p>
          <p className="mt-0.5 text-xs text-slate-400">
            {OWNER_PROFILE.degree} Student · © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium">
          {FOOTER_VIEWS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                soundEngine.playSfx('click');
                onNavigate(item.id);
              }}
              className={`transition-colors ${
                activeView === item.id
                  ? 'text-[#e4c15a] underline underline-offset-4'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
