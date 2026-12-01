import { ReactNode } from 'react';

interface ScrollSpotlightFrameProps {
  topLabel?: string;
  children: ReactNode;
}

export function ScrollSpotlightFrame({ topLabel, children }: ScrollSpotlightFrameProps) {
  return (
    <div className="relative mx-auto w-full">
      {topLabel ? (
        <p className="mb-2 text-center text-[11px] font-medium tracking-[0.2em] text-[#e4c15a]/85 uppercase">
          {topLabel}
        </p>
      ) : null}

      {/* Top Ornamental Antique Gold & Midnight Purple Scroll Roller */}
      <div className="relative z-10 flex items-center">
        <div
          className="h-9 w-4 shrink-0 rounded-l-full border border-[#d4af37]/75 bg-gradient-to-b from-[#e4c15a] via-[#9e741f] to-[#3b2809] shadow-[0_0_16px_rgba(212,175,55,0.45)]"
          aria-hidden="true"
        />
        <div className="relative flex h-7 flex-1 items-center justify-center rounded-sm border-y border-[#d4af37]/45 bg-gradient-to-b from-[#1a1033] via-[#0b0718] to-[#170e2e] shadow-[0_0_24px_rgba(139,92,246,0.2)]">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent" />
          <div
            className="absolute flex h-4 w-4 rotate-45 items-center justify-center border border-[#e4c15a] bg-[#140b24] shadow-[0_0_12px_rgba(212,175,55,0.75)]"
            aria-hidden="true"
          >
            <div className="h-1.5 w-1.5 bg-[#e4c15a]" />
          </div>
        </div>
        <div
          className="h-9 w-4 shrink-0 rounded-r-full border border-[#d4af37]/75 bg-gradient-to-b from-[#e4c15a] via-[#9e741f] to-[#3b2809] shadow-[0_0_16px_rgba(212,175,55,0.45)]"
          aria-hidden="true"
        />
      </div>

      {/* Main Scroll Body */}
      <div className="mx-3 border-x border-[#d4af37]/25 bg-[#0b0716]/90 px-5 py-6 backdrop-blur-md sm:mx-4 sm:px-8 sm:py-7">
        {children}
      </div>

      {/* Bottom Ornamental Antique Gold & Midnight Purple Scroll Roller */}
      <div className="relative z-10 flex items-center">
        <div
          className="h-9 w-4 shrink-0 rounded-l-full border border-[#d4af37]/75 bg-gradient-to-b from-[#e4c15a] via-[#9e741f] to-[#3b2809] shadow-[0_0_16px_rgba(212,175,55,0.45)]"
          aria-hidden="true"
        />
        <div className="relative flex h-7 flex-1 items-center justify-center rounded-sm border-y border-[#d4af37]/45 bg-gradient-to-b from-[#1a1033] via-[#0b0718] to-[#170e2e] shadow-[0_0_24px_rgba(139,92,246,0.2)]">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent" />
          <div
            className="absolute flex h-4 w-4 rotate-45 items-center justify-center border border-[#e4c15a] bg-[#140b24] shadow-[0_0_12px_rgba(212,175,55,0.75)]"
            aria-hidden="true"
          >
            <div className="h-1.5 w-1.5 bg-[#e4c15a]" />
          </div>
        </div>
        <div
          className="h-9 w-4 shrink-0 rounded-r-full border border-[#d4af37]/75 bg-gradient-to-b from-[#e4c15a] via-[#9e741f] to-[#3b2809] shadow-[0_0_16px_rgba(212,175,55,0.45)]"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
