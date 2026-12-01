import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ViewId } from '../types/navigation';
import { soundEngine } from '../utils/soundEngine';

interface NavbarProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
}

const DESKTOP_NAV_ITEMS: { id: ViewId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'resume', label: 'Resume' },
];

const MOBILE_NAV_ITEMS: { id: ViewId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'education', label: 'My Education' },
  { id: 'skills', label: 'My Skills' },
  { id: 'projects', label: 'My Projects' },
  { id: 'resume', label: 'My Resume' },
  { id: 'contact', label: 'Contact Me' },
];

export function Navbar({ activeView, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (view: ViewId, sound: 'click' | 'katana' = 'click') => {
    soundEngine.playSfx(sound);
    onNavigate(view);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#d4af37]/20 bg-[#05040a]/90 backdrop-blur-md">
      {/* 3-Zone Top Bar */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-3.5">
        {/* Zone 1: Brand Title */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-display whitespace-nowrap shrink-0 text-left text-lg font-bold tracking-wider text-[#e4c15a] transition-colors hover:text-[#f5dfa0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] sm:text-xl"
        >
          SHINOBU KOCHO
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 text-xs font-medium lg:flex xl:gap-6 xl:text-sm"
        >
          {DESKTOP_NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative whitespace-nowrap shrink-0 py-1 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] ${
                  isActive
                    ? 'text-[#f3dc93] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#d4af37]'
                    : 'text-slate-300 hover:text-slate-100 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#d4af37] after:transition-all after:duration-200 hover:after:w-full'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Glowing Antique Gold Primary Action + Mobile Drawer Button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('contact', 'katana')}
            aria-current={activeView === 'contact' ? 'page' : undefined}
            className="btn-antique-gold hidden whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-xs font-bold tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e4c15a] lg:inline-flex"
          >
            Contact Me
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playSfx('click');
              setMobileOpen((prev) => !prev);
            }}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#d4af37]/30 bg-[#110a24] text-[#e4c15a] transition-colors hover:border-[#d4af37]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Navigation Drawer */}
      {mobileOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#d4af37]/20 bg-[#090612] px-6 py-4 lg:hidden"
        >
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {MOBILE_NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id, item.id === 'contact' ? 'katana' : 'click')}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3.5 py-2 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'border border-[#d4af37]/45 bg-[#1a0f36] text-[#f3dc93]'
                      : 'text-slate-200 hover:bg-purple-500/10 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-[#d4af37]" aria-hidden="true">
                    →
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
