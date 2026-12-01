import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  kind: 'butterfly' | 'purple' | 'star-gold' | 'star-silver';
}

export function AmbientAtmosphere() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);
  const cursorSparkRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReduced || !isFinePointer) return;
      if (auraRef.current) {
        auraRef.current.style.transform = `translate3d(${e.clientX - 240}px, ${e.clientY - 240}px, 0)`;
        auraRef.current.style.opacity = '1';
      }
      if (cursorSparkRef.current) {
        cursorSparkRef.current.style.transform = `translate3d(${e.clientX - 16}px, ${e.clientY - 16}px, 0)`;
        cursorSparkRef.current.style.opacity = '1';
      }
    };

    const handlePointerLeave = () => {
      if (auraRef.current) auraRef.current.style.opacity = '0';
      if (cursorSparkRef.current) cursorSparkRef.current.style.opacity = '0';
    };

    if (isFinePointer && !prefersReduced) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      document.addEventListener('pointerleave', handlePointerLeave);
    }

    const canvas = canvasRef.current;
    if (!canvas || prefersReduced) {
      return () => {
        window.removeEventListener('pointermove', handlePointerMove);
        document.removeEventListener('pointerleave', handlePointerLeave);
      };
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const particleCount = width < 768 ? 32 : 60;
    const particles: Particle[] = Array.from({ length: particleCount }, (_, i) => {
      const mod = i % 12;
      const kind: Particle['kind'] =
        mod < 3
          ? 'butterfly'
          : mod < 7
            ? 'purple'
            : mod < 10
              ? 'star-silver'
              : 'star-gold';
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (kind === 'butterfly' ? 0.45 : 0.22),
        vy: kind === 'butterfly' || kind === 'purple' ? -(0.14 + Math.random() * 0.28) : 0.06 + Math.random() * 0.16,
        size: kind === 'butterfly' ? 4.5 + Math.random() * 2.5 : 1.3 + Math.random() * 2.2,
        alpha: 0.26 + Math.random() * 0.55,
        twinkleSpeed: kind === 'butterfly' ? 0.09 + Math.random() * 0.05 : 0.02 + Math.random() * 0.03,
        phase: Math.random() * Math.PI * 2,
        kind,
      };
    });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx + Math.sin(p.phase * 0.6) * 0.16;
        p.y += p.vy;
        p.phase += p.twinkleSpeed;

        if (p.y > height + 24) {
          p.y = -24;
          p.x = Math.random() * width;
        } else if (p.y < -24) {
          p.y = height + 24;
          p.x = Math.random() * width;
        }
        if (p.x > width + 24) p.x = -24;
        if (p.x < -24) p.x = width + 24;

        ctx.save();
        ctx.translate(p.x, p.y);

        if (p.kind === 'butterfly') {
          // Shinobu Kocho lavender & mint-tipped fluttering butterfly
          const wingFlap = 0.45 + 0.55 * Math.abs(Math.sin(p.phase));
          ctx.rotate(Math.sin(p.phase * 0.25) * 0.25);
          ctx.fillStyle = `rgba(192, 132, 252, ${p.alpha * 0.9})`;
          ctx.shadowColor = 'rgba(94, 234, 212, 0.55)';
          ctx.shadowBlur = 9;

          // Left wing
          ctx.beginPath();
          ctx.ellipse(-p.size * 0.55 * wingFlap, 0, p.size * 0.65 * wingFlap, p.size * 0.95, -0.35, 0, Math.PI * 2);
          ctx.fill();

          // Right wing
          ctx.beginPath();
          ctx.ellipse(p.size * 0.55 * wingFlap, 0, p.size * 0.65 * wingFlap, p.size * 0.95, 0.35, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'purple') {
          const opacity = p.alpha * (0.6 + 0.4 * Math.sin(p.phase));
          ctx.fillStyle = `rgba(168, 85, 247, ${opacity})`;
          ctx.shadowColor = 'rgba(139, 92, 246, 0.7)';
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'star-gold') {
          const opacity = p.alpha * (0.6 + 0.4 * Math.sin(p.phase));
          ctx.fillStyle = `rgba(228, 193, 90, ${opacity})`;
          ctx.shadowColor = 'rgba(212, 175, 55, 0.75)';
          ctx.shadowBlur = 8;
          const s = p.size * 1.65;
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.lineTo(s * 0.28, -s * 0.28);
          ctx.lineTo(s, 0);
          ctx.lineTo(s * 0.28, s * 0.28);
          ctx.lineTo(0, s);
          ctx.lineTo(-s * 0.28, s * 0.28);
          ctx.lineTo(-s, 0);
          ctx.lineTo(-s * 0.28, -s * 0.28);
          ctx.closePath();
          ctx.fill();
        } else {
          const opacity = p.alpha * (0.6 + 0.4 * Math.sin(p.phase));
          ctx.fillStyle = `rgba(226, 232, 240, ${opacity})`;
          ctx.shadowColor = 'rgba(226, 232, 240, 0.5)';
          ctx.shadowBlur = 6;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Obsidian Black to Midnight Purple Night Sky */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 65% at 68% 12%, rgba(59, 23, 100, 0.44), rgba(14, 9, 28, 0.94) 56%, #05040a 100%)',
        }}
      />

      {/* Subtle Animated Mystical Butterfly & Wisteria Sigil in Sky */}
      <div className="absolute -right-24 -top-24 h-[520px] w-[520px] opacity-[0.09]">
        <svg viewBox="0 0 200 200" className="animate-sigil-slow h-full w-full text-[#d4af37]">
          <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" strokeWidth="0.7" />
          <circle
            cx="100"
            cy="100"
            r="76"
            fill="none"
            stroke="currentColor"
            strokeDasharray="4 4"
            strokeWidth="0.7"
          />
          <polygon
            points="100,12 176,144 24,144"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.7"
          />
          <polygon
            points="100,188 176,56 24,56"
            fill="none"
            stroke="#c084fc"
            strokeWidth="0.7"
          />
        </svg>
      </div>

      {/* Wisteria Violet & Mint-Teal Ambient Haze */}
      <div
        className="animate-aura-breathe absolute -bottom-44 left-[-8%] h-[460px] w-[460px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(168,85,247,0.2) 0%, rgba(94,234,212,0.06) 46%, transparent 74%)',
        }}
      />

      {/* Magical Glowing Cursor Outer Aura */}
      <div
        ref={auraRef}
        className="fixed left-0 top-0 h-[480px] w-[480px] rounded-full opacity-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(circle, rgba(168,85,247,0.16) 0%, rgba(212,175,55,0.08) 38%, transparent 70%)',
          willChange: 'transform, opacity',
        }}
      />

      {/* Magical Glowing Cursor Halo */}
      <div
        ref={cursorSparkRef}
        className="fixed left-0 top-0 h-8 w-8 rounded-full border border-[#d4af37]/60 opacity-0 shadow-[0_0_16px_rgba(212,175,55,0.45)] transition-opacity duration-200"
        style={{ willChange: 'transform, opacity' }}
      >
        <div className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e4c15a]" />
      </div>

      {/* Fluttering Butterflies, Purple Particles & Stars */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
