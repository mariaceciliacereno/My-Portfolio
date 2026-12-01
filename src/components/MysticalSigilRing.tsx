export function MysticalSigilRing() {
  return (
    <div
      className="pointer-events-none absolute -inset-7 flex items-center justify-center"
      aria-hidden="true"
    >
      {/* Outer Antique Gold & Butterfly Tsuba Rotating Ring */}
      <svg
        viewBox="0 0 220 220"
        className="animate-sigil-slow h-full w-full text-[#d4af37]/60"
      >
        <circle cx="110" cy="110" r="102" fill="none" stroke="currentColor" strokeWidth="1" />
        <circle
          cx="110"
          cy="110"
          r="94"
          fill="none"
          stroke="currentColor"
          strokeDasharray="3 6"
          strokeWidth="1.1"
        />
        <polygon
          points="110,10 196,160 24,160"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        {/* Shinobu Kocho Four-Wing Butterfly Tsuba Motifs at Cardinal Points */}
        <path
          d="M110 4 C105 9, 102 12, 110 14 C118 12, 115 9, 110 4 Z"
          fill="#c084fc"
        />
        <path
          d="M110 216 C105 211, 102 208, 110 206 C118 208, 115 211, 110 216 Z"
          fill="#c084fc"
        />
        <circle cx="212" cy="110" r="2.8" fill="#e4c15a" />
        <circle cx="8" cy="110" r="2.8" fill="#e4c15a" />
      </svg>

      {/* Inner Wisteria Violet & Mint-Silver Counter-Rotating Ring */}
      <svg
        viewBox="0 0 220 220"
        className="animate-sigil-reverse absolute inset-2 h-[calc(100%-16px)] w-[calc(100%-16px)] text-purple-300/50"
      >
        <circle
          cx="110"
          cy="110"
          r="86"
          fill="none"
          stroke="currentColor"
          strokeDasharray="10 6"
          strokeWidth="1"
        />
        <polygon
          points="110,200 190,62 30,62"
          fill="none"
          stroke="#5eead4"
          strokeOpacity="0.4"
          strokeWidth="0.85"
        />
      </svg>
    </div>
  );
}
