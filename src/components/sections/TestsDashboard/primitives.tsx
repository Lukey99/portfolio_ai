'use client';

import { accentText } from '@/lib/colors';
import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'motion/react';
import { CARD, CI_URL, mix } from './data';
import type { StatHeroCardData } from './data';

export type { StatHeroCardData };

// ── useCount ──────────────────────────────────────────────────

export function useCount(target: number, active: boolean, duration = 1000) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf: number;
    let start: number | null = null;
    const step = (ts: number) => {
      if (start === null) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setVal(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);
  return val;
}

// ── CoverageBar ───────────────────────────────────────────────

export function CoverageBar({
  label,
  pct,
  color,
  delay,
}: {
  label: string;
  pct: number;
  color: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      animate={{ opacity: inView ? 1 : 0 }}
      transition={{ duration: 0.3, delay }}
      style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'default' }}
    >
      <span
        style={{
          fontSize: 'var(--text-xs)',
          color: hovered ? color : 'var(--fg-muted)',
          fontFamily: 'monospace',
          width: '72px',
          flexShrink: 0,
          transition: 'color 0.2s',
        }}
      >
        {label}
      </span>
      <div
        style={{
          flex: 1,
          height: hovered ? '9px' : '7px',
          borderRadius: '9999px',
          background: 'rgba(var(--overlay-rgb), 0.08)',
          overflow: 'hidden',
          transition: 'height 0.2s ease',
        }}
      >
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.75, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{
            height: '100%',
            borderRadius: '9999px',
            background: color,
            width: `${pct}%`,
            transformOrigin: 'left',
          }}
        />
      </div>
      <motion.span
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.3, delay: delay + 0.6 }}
        style={{
          fontSize: hovered ? '0.82rem' : '0.72rem',
          fontWeight: 800,
          color,
          fontFamily: 'monospace',
          width: '40px',
          textAlign: 'right',
          transition: 'font-size 0.15s',
        }}
      >
        {pct}%
      </motion.span>
    </motion.div>
  );
}

// ── StatHeroCard ──────────────────────────────────────────────

export function StatHeroCard({
  stat,
  inView,
  index,
}: {
  stat: StatHeroCardData;
  inView: boolean;
  index: number;
}) {
  const count = useCount(stat.value, inView, 900 + index * 100);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.07, duration: 0.4 }}
      style={{
        ...CARD,
        padding: '1.1rem 1.25rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.2rem',
      }}
    >
      <div
        style={{
          fontSize: 'var(--text-2xs)',
          fontWeight: 700,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'var(--fg-subtle)',
        }}
      >
        {stat.label}
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.2rem' }}>
        <span
          style={{
            fontSize: '2rem',
            fontWeight: 900,
            color: stat.color,
            letterSpacing: '-0.04em',
            lineHeight: 1,
          }}
        >
          {count}
        </span>
        {stat.suffix && (
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: accentText(stat.color) }}>
            {stat.suffix}
          </span>
        )}
      </div>
      <div style={{ fontSize: 'var(--text-2xs)', color: 'var(--fg-subtle)' }}>{stat.sub}</div>
      <div
        style={{
          marginTop: '0.5rem',
          height: '2px',
          background: `linear-gradient(90deg, ${mix(stat.color, 38)}, ${mix(stat.color, 6)})`,
          borderRadius: '999px',
        }}
      />
    </motion.div>
  );
}

// ── CiLink ────────────────────────────────────────────────────

/** Shown instead of a green badge: only the CI can say the whole pipeline passed */
export function CiLink({ label }: { label: string }) {
  return (
    <a
      href={CI_URL}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        fontSize: 'var(--text-2xs)',
        fontWeight: 700,
        color: 'var(--fg-muted)',
        border: '1px solid rgba(var(--overlay-rgb), 0.15)',
        borderRadius: '999px',
        padding: '0.3rem 0.75rem',
        textDecoration: 'none',
        whiteSpace: 'nowrap',
        display: 'inline-flex',
        alignItems: 'center',
        minHeight: '24px',
      }}
    >
      {label} ↗
    </a>
  );
}

// ── StageStatus ───────────────────────────────────────────────

/** A check mark only when the generated stats confirm the stage passed */
export function StageStatus({ verified, label }: { verified: boolean; label: string }) {
  if (!verified) return null;
  return (
    <span
      role="img"
      aria-label={label}
      style={{ fontSize: 'var(--text-2xs)', color: 'var(--t-organism)', fontWeight: 700 }}
    >
      ✓
    </span>
  );
}
