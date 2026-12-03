'use client';

import React, { useState } from 'react';

interface MetricItem {
  id: string;
  value: string;
  label: string;
  subtext: string;
  badge: string;
}

const METRICS: MetricItem[] = [
  {
    id: 'experience',
    value: '4+ Years',
    label: 'Freelance Experience',
    subtext: 'Active Since 2020',
    badge: 'Proven Impact',
  },
  {
    id: 'projects',
    value: '38+',
    label: 'Projects Delivered',
    subtext: 'Websites & Web Apps',
    badge: '100% On-Time',
  },
  {
    id: 'satisfaction',
    value: '100%',
    label: 'Client Satisfaction',
    subtext: '5.0 ★ Client Rating',
    badge: 'Zero Ghosting',
  },
  {
    id: 'performance',
    value: '99/100',
    label: 'Core Web Vitals',
    subtext: 'Sub-Second Speed',
    badge: 'SEO Optimized',
  },
];

export function HeroStats() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <div className="select-none max-w-5xl mx-auto">
      <div className="rounded-[6px] border border-zinc-200 dark:border-zinc-800 bg-white/85 dark:bg-[#11141a]/90 backdrop-blur-md overflow-hidden">

        {/* Top Bar */}
        <div className="px-4 py-2 bg-zinc-50/80 dark:bg-zinc-900/70 border-b border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-zinc-700 dark:text-zinc-300">
              Verified Freelance Track Record
            </span>
          </div>

          <span className="text-[10px] font-medium text-[#0891b2] dark:text-[#22d3ee]">
            Direct Developer Hire
          </span>
        </div>

        {/* 4 Architectural KPI Columns */}
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-zinc-200/80 dark:divide-zinc-800/80">
          {METRICS.map((metric, idx) => {
            const isHovered = activeIdx === idx;
            return (
              <div
                key={metric.id}
                onMouseEnter={() => setActiveIdx(idx)}
                onMouseLeave={() => setActiveIdx(null)}
                className={`relative p-3.5 sm:p-4 transition-colors duration-200 ${
                  isHovered
                    ? 'bg-zinc-50/90 dark:bg-zinc-900/60'
                    : 'bg-transparent'
                } ${idx % 2 === 1 ? 'border-l border-zinc-200/80 dark:border-zinc-800/80 lg:border-l-0' : ''} ${
                  idx >= 2 ? 'border-t border-zinc-200/80 dark:border-zinc-800/80 lg:border-t-0' : ''
                }`}
              >
                {/* Top accent bar on hover */}
                <div
                  className={`absolute inset-x-0 top-0 h-[2px] bg-[#06b6d4] transition-opacity duration-200 ${
                    isHovered ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                <div className="flex items-start justify-between gap-2">
                  <span className="text-xl sm:text-2xl font-black tracking-tight text-gradient-cyan leading-none">
                    {metric.value}
                  </span>
                  <span className="text-[10px] font-mono font-medium px-1.5 py-0.5 rounded-[4px] bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 border border-zinc-200/80 dark:border-zinc-700/70 whitespace-nowrap">
                    {metric.badge}
                  </span>
                </div>

                <div className="mt-2 space-y-0.5">
                  <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                    {metric.label}
                  </div>
                  <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    {metric.subtext}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Guarantee Strip */}
        <div className="px-4 py-2 bg-zinc-50/80 dark:bg-zinc-900/60 border-t border-zinc-200/80 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] text-zinc-500 dark:text-zinc-400">
          <span>
            Sub-second page loads · Clean maintainable code · Transparent weekly updates
          </span>
          <span className="font-mono text-[10px] sm:text-[11px] text-zinc-700 dark:text-zinc-300 font-semibold">
            Guaranteed On-Time Delivery
          </span>
        </div>

      </div>
    </div>
  );
}
