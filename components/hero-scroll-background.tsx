'use client';

import React, { useEffect, useRef } from 'react';

export function HeroScrollBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      el.style.setProperty('--scroll-p', '0');
      return;
    }

    let rafId: number | null = null;

    const updateScrollProgress = () => {
      rafId = null;
      const node = containerRef.current;
      if (!node) return;

      const parent = node.parentElement;
      const height = parent ? parent.offsetHeight : window.innerHeight;
      const maxScroll = Math.max(height * 0.85, 420);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      node.style.setProperty('--scroll-p', progress.toFixed(4));
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateScrollProgress);
    };

    updateScrollProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ '--scroll-p': '0' } as React.CSSProperties}
      className="absolute inset-0 -z-10 pointer-events-none select-none overflow-hidden"
    >
      {/* 1. Layered Studio Aurora & Spotlight (Scroll depth shift) */}
      <div
        className="will-change-transform"
        style={{
          transform: 'translate3d(0, calc(var(--scroll-p, 0) * 64px), 0)',
          opacity: 'calc(1 - var(--scroll-p, 0) * 0.45)',
        }}
      >
        <div className="absolute inset-x-0 top-0 h-[620px] bg-[radial-gradient(ellipse_80%_55%_at_50%_-8%,rgba(6,182,212,0.16),transparent_70%)] dark:bg-[radial-gradient(ellipse_80%_55%_at_50%_-8%,rgba(6,182,212,0.22),transparent_70%)]" />
        <div className="absolute -top-24 left-[12%] w-[440px] h-[440px] rounded-full bg-[#0219ac]/[0.06] dark:bg-[#0219ac]/18 blur-[120px]" />
        <div className="absolute top-12 right-[10%] w-[420px] h-[420px] rounded-full bg-[#06b6d4]/[0.11] dark:bg-[#06b6d4]/15 blur-[120px]" />
      </div>

      {/* 2. Architectural Blueprint Grid + Micro Dot Matrix (Subtle parallax plane) */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{
          transform: 'translate3d(0, calc(var(--scroll-p, 0) * 32px), 0)',
        }}
      >
        <div
          className="absolute inset-0 hero-blueprint-grid"
          style={{
            maskImage: 'radial-gradient(ellipse 85% 70% at 50% 28%, black 25%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 85% 70% at 50% 28%, black 25%, transparent 100%)',
          }}
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.14] dark:opacity-[0.18]"
          style={{
            maskImage: 'radial-gradient(ellipse 75% 60% at 50% 30%, black 20%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 75% 60% at 50% 30%, black 20%, transparent 100%)',
          }}
        />
      </div>

      {/* 3. Precision Concentric Rings & Diagonal Light Beam SVG (Slow scroll rotation + scale) */}
      <div
        className="absolute left-1/2 top-4 w-[1100px] h-[720px] will-change-transform"
        style={{
          transform:
            'translate3d(-50%, calc(var(--scroll-p, 0) * 28px), 0) rotate(calc(var(--scroll-p, 0) * 16deg)) scale(calc(1 + var(--scroll-p, 0) * 0.06))',
          opacity: 'calc(1 - var(--scroll-p, 0) * 0.55)',
        }}
      >
        <svg
          className="w-full h-full text-[#06b6d4] opacity-[0.22] dark:opacity-[0.26]"
          viewBox="0 0 1100 720"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="heroRingFade" cx="50%" cy="38%" r="50%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.65" />
              <stop offset="70%" stopColor="currentColor" stopOpacity="0.2" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="heroBeam" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0" />
              <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#0219ac" stopOpacity="0" />
            </linearGradient>
          </defs>

          <polygon points="180,0 380,0 860,720 620,720" fill="url(#heroBeam)" />

          <circle cx="550" cy="270" r="210" stroke="url(#heroRingFade)" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="550" cy="270" r="330" stroke="url(#heroRingFade)" strokeWidth="1" />
          <circle cx="550" cy="270" r="460" stroke="url(#heroRingFade)" strokeWidth="1" strokeDasharray="2 8" />

          <line x1="90" y1="270" x2="1010" y2="270" stroke="url(#heroRingFade)" strokeWidth="0.75" />
          <line x1="550" y1="10" x2="550" y2="540" stroke="url(#heroRingFade)" strokeWidth="0.75" />

          <circle cx="316" cy="135" r="3.5" fill="#06b6d4" fillOpacity="0.65" />
          <circle cx="784" cy="405" r="3.5" fill="#22d3ee" fillOpacity="0.65" />
          <circle cx="880" cy="270" r="2.5" fill="#06b6d4" fillOpacity="0.5" />
          <circle cx="220" cy="270" r="2.5" fill="#06b6d4" fillOpacity="0.5" />
        </svg>
      </div>

      {/* 4. Left Floating Designer Wireframe Artboard (Scroll parallax + idle float) */}
      <div
        className="hidden xl:block absolute top-32 left-[3%] 2xl:left-[7%] w-52 will-change-transform"
        style={{
          transform:
            'translate3d(calc(var(--scroll-p, 0) * -28px), calc(var(--scroll-p, 0) * -56px), 0) rotate(calc(var(--scroll-p, 0) * -4deg))',
          opacity: 'calc(0.75 - var(--scroll-p, 0) * 0.55)',
        }}
      >
        <div className="hero-float-slow relative rounded-[6px] border border-[#06b6d4]/30 bg-white/65 dark:bg-[#11141a]/75 backdrop-blur-md p-3">
          <span className="absolute -top-1 -left-1 w-2 h-2 bg-white dark:bg-zinc-950 border border-[#06b6d4]" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-white dark:bg-zinc-950 border border-[#06b6d4]" />
          <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-white dark:bg-zinc-950 border border-[#06b6d4]" />
          <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-white dark:bg-zinc-950 border border-[#06b6d4]" />

          <div className="flex items-center justify-between text-[9px] font-mono text-[#0891b2] dark:text-[#22d3ee] mb-2.5">
            <span>FRAME · 1440×900</span>
            <span>UI GRID</span>
          </div>

          <div className="space-y-2">
            <div className="h-2.5 w-full rounded-[2px] bg-zinc-200/80 dark:bg-zinc-800/90 flex items-center px-1.5 gap-1">
              <span className="w-1 h-1 rounded-full bg-[#06b6d4]" />
              <span className="w-6 h-1 rounded-full bg-zinc-400/50 dark:bg-zinc-600" />
            </div>
            <div className="grid grid-cols-12 gap-1.5">
              <div className="col-span-7 h-12 rounded-[3px] bg-gradient-to-br from-[#06b6d4]/15 to-[#0219ac]/10 border border-[#06b6d4]/25 p-1.5 space-y-1">
                <div className="h-1.5 w-4/5 rounded-[1px] bg-[#06b6d4]/50" />
                <div className="h-1 w-3/5 rounded-[1px] bg-zinc-400/40" />
                <div className="h-2.5 w-8 rounded-[2px] bg-[#0219ac]/70 mt-1" />
              </div>
              <div className="col-span-5 h-12 rounded-[3px] bg-zinc-100/80 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60" />
            </div>
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-[2px] bg-[#06b6d4]" />
                <span className="w-3 h-3 rounded-[2px] bg-[#0219ac]" />
                <span className="w-3 h-3 rounded-[2px] bg-zinc-800 dark:bg-zinc-200" />
              </div>
              <span className="text-[9px] font-mono text-zinc-400">12-col</span>
            </div>
          </div>
        </div>
      </div>

      {/* 5. Right Floating Vector Bezier Artboard (Counter scroll parallax + idle float) */}
      <div
        className="hidden xl:block absolute top-36 right-[3%] 2xl:right-[7%] w-52 will-change-transform"
        style={{
          transform:
            'translate3d(calc(var(--scroll-p, 0) * 28px), calc(var(--scroll-p, 0) * 38px), 0) rotate(calc(var(--scroll-p, 0) * 4deg))',
          opacity: 'calc(0.75 - var(--scroll-p, 0) * 0.55)',
        }}
      >
        <div className="hero-float-reverse relative rounded-[6px] border border-[#06b6d4]/30 bg-white/65 dark:bg-[#11141a]/75 backdrop-blur-md p-3">
          <span className="absolute -top-1 -left-1 w-2 h-2 bg-white dark:bg-zinc-950 border border-[#06b6d4]" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-white dark:bg-zinc-950 border border-[#06b6d4]" />
          <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-white dark:bg-zinc-950 border border-[#06b6d4]" />
          <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-white dark:bg-zinc-950 border border-[#06b6d4]" />

          <div className="flex items-center justify-between text-[9px] font-mono text-[#0891b2] dark:text-[#22d3ee] mb-2">
            <span>VECTOR · CURVE</span>
            <span>99 VITALS</span>
          </div>

          <svg viewBox="0 0 180 64" className="w-full h-14 overflow-visible" fill="none">
            <line x1="14" y1="50" x2="62" y2="12" stroke="#06b6d4" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="2 2" />
            <line x1="166" y1="16" x2="118" y2="54" stroke="#06b6d4" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="2 2" />
            <path
              d="M14 50 C62 12, 118 54, 166 16"
              stroke="#06b6d4"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="62" cy="12" r="2.5" fill="white" stroke="#06b6d4" strokeWidth="1.2" />
            <circle cx="118" cy="54" r="2.5" fill="white" stroke="#06b6d4" strokeWidth="1.2" />
            <rect x="11" y="47" width="6" height="6" rx="1" fill="#0219ac" stroke="#22d3ee" strokeWidth="1" />
            <rect x="163" y="13" width="6" height="6" rx="1" fill="#0219ac" stroke="#22d3ee" strokeWidth="1" />
          </svg>

          <div className="mt-1.5 pt-1.5 border-t border-zinc-200/70 dark:border-zinc-800/80 flex items-center justify-between text-[9px] font-mono text-zinc-500 dark:text-zinc-400">
            <span>cubic-bezier</span>
            <span className="text-[#06b6d4]">4px radius</span>
          </div>
        </div>
      </div>
    </div>
  );
}
