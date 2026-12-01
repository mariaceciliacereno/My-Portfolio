import { motion } from 'motion/react';

interface KatanaDividerProps {
  label?: string;
}

export function KatanaDivider({ label }: KatanaDividerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="no-print mx-auto my-4 flex max-w-6xl items-center gap-5 px-6"
      aria-hidden="true"
    >
      <div className="relative h-[1px] flex-1 overflow-hidden bg-gradient-to-r from-transparent via-purple-400/35 to-[#d4af37]/65">
        <div className="animate-katana-shimmer absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-slate-100/80 to-transparent" />
      </div>

      <div className="flex items-center gap-3">
        <svg
          width="74"
          height="24"
          viewBox="0 0 74 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-slate-300/85"
        >
          <path
            d="M27 12C22 6 14 5 11 9C9 12 13 16 19 15C14 17 12 20 16 21C20 22 25 18 27 13"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M47 12C52 6 60 5 63 9C65 12 61 16 55 15C60 17 62 20 58 21C54 22 49 18 47 13"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M37 3L42 12L37 21L32 12L37 3Z"
            stroke="#d4af37"
            strokeWidth="1.3"
            fill="rgba(212, 175, 55, 0.16)"
          />
          <circle cx="37" cy="12" r="2" fill="#e2e8f0" />
        </svg>

        {label ? (
          <span className="font-mono-tabular hidden text-xs tracking-wider text-slate-400 sm:inline">
            {label}
          </span>
        ) : null}
      </div>

      <div className="relative h-[1px] flex-1 overflow-hidden bg-gradient-to-l from-transparent via-purple-400/35 to-[#d4af37]/65">
        <div
          className="animate-katana-shimmer absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-slate-100/80 to-transparent"
          style={{ animationDelay: '1.6s' }}
        />
      </div>
    </motion.div>
  );
}
