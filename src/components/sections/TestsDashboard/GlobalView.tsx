'use client';

import { useRef, useMemo } from 'react';
import { motion, useInView } from 'motion/react';
import { useLocale } from '@/contexts/LocaleContext';
import { TEST_STATS } from '@/lib/generated/test-stats';
import { useIsMobile } from '@/hooks/useIsMobile';
import {
  CARD,
  PIPELINE_STATIC,
  COVERAGE_LAYERS,
  GLOBAL_STATS_STATIC,
  WHY_TEST_TYPES_STATIC,
  formatSyncDate,
} from './data';
import type { StatHeroCardData } from './data';
import { StatHeroCard, CiLink, StageStatus } from './primitives';

export function GlobalView() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const isMobile = useIsMobile();
  const { t, locale } = useLocale();
  const totalTests = PIPELINE_STATIC.reduce((s, p) => s + (p.count ?? 0), 0);

  const globalStats = useMemo<StatHeroCardData[]>(
    () =>
      GLOBAL_STATS_STATIC.map((s, i) => ({
        ...s,
        label: t.testsDashboard.globalStats[i].label,
        sub: t.testsDashboard.globalStats[i].sub
          .replace('{types}', String(WHY_TEST_TYPES_STATIC.length))
          .replace('{skipped}', String(TEST_STATS.unit.skipped)),
      })),
    [t]
  );

  return (
    <div ref={ref} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Stats banner */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
          gap: '0.875rem',
        }}
      >
        {globalStats.map((stat, i) => (
          <StatHeroCard key={stat.label} stat={stat} inView={inView} index={i} />
        ))}
      </div>

      {/* Pipeline overview */}
      <div style={CARD}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1.1rem',
          }}
        >
          <p
            style={{
              fontSize: 'var(--text-2xs)',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--fg-subtle)',
            }}
          >
            {t.testsDashboard.pipelineCiLabel}
          </p>
          <CiLink label={t.testsDashboard.ciLinkLabel} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {PIPELINE_STATIC.map((stage, i) => (
            <motion.div
              key={stage.label}
              initial={{ opacity: 0, x: 8 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.07 }}
              style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}
            >
              <div
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: stage.color,
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: 'var(--text-2xs)',
                  fontWeight: 600,
                  color: 'rgba(var(--fg-rgb), 0.75)',
                  flex: 1,
                }}
              >
                {stage.label}
              </span>
              {stage.count !== null && (
                <span
                  style={{
                    fontSize: 'var(--text-2xs)',
                    fontFamily: 'monospace',
                    color: 'var(--fg-muted)',
                    fontWeight: 700,
                  }}
                >
                  {stage.count}
                </span>
              )}
              <span style={{ width: '1rem', textAlign: 'right', flexShrink: 0 }}>
                <StageStatus verified={stage.verified} label={t.testsDashboard.stagePassedLabel} />
              </span>
            </motion.div>
          ))}
        </div>
        <div
          style={{
            marginTop: '1rem',
            paddingTop: '0.75rem',
            borderTop: '1px solid rgba(var(--overlay-rgb), 0.07)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--fg-subtle)' }}>
            {t.testsDashboard.pipelineSummaryTemplate.replace('{tests}', String(totalTests))}
          </span>
          <span
            style={{
              fontSize: 'var(--text-2xs)',
              color: 'var(--fg-subtle)',
              fontFamily: 'monospace',
            }}
          >
            {t.testsDashboard.syncedTemplate.replace('{date}', formatSyncDate(locale))}
          </span>
        </div>
      </div>

      {/* Coverage full-width */}
      <div style={{ ...CARD }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1rem',
          }}
        >
          <p
            style={{
              fontSize: 'var(--text-2xs)',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--fg-subtle)',
            }}
          >
            {t.testsDashboard.coverageAtomicLabel}
          </p>
          <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--fg-subtle)' }}>
            {t.testsDashboard.coverageWeakPrefix}{' '}
            <span style={{ color: 'var(--t-a11y)', fontWeight: 700 }}>
              {(() => {
                const w = [...COVERAGE_LAYERS].sort((a, b) => a.pct - b.pct)[0];
                return `${w.label} ${w.pct}%`;
              })()}
            </span>
          </span>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
            gap: '0.7rem 2.5rem',
          }}
        >
          {COVERAGE_LAYERS.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.25 + i * 0.07 }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  marginBottom: '0.3rem',
                }}
              >
                <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--fg-muted)' }}>
                  {c.label}
                </span>
                <span style={{ fontSize: '0.7rem', fontWeight: 800, color: c.color }}>
                  {c.pct}%
                </span>
              </div>
              <div
                style={{
                  height: '4px',
                  background: 'rgba(var(--overlay-rgb), 0.07)',
                  borderRadius: '999px',
                  overflow: 'hidden',
                }}
              >
                <motion.div
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${c.pct}%` } : {}}
                  transition={{ delay: 0.3 + i * 0.07, duration: 0.6, ease: 'easeOut' }}
                  style={{
                    height: '100%',
                    background: c.color,
                    borderRadius: '999px',
                    boxShadow: c.pct < 20 ? `0 0 6px ${c.color}` : 'none',
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
