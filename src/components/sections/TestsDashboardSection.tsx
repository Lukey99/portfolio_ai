'use client';

import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionTitle } from '@/components/molecules';
import { useReveal } from '@/hooks/useReveal';
import { useLocale } from '@/contexts/LocaleContext';
import { useIsMobile } from '@/hooks/useIsMobile';
import { TABS_STATIC } from './TestsDashboard/data';
import { GlobalView } from './TestsDashboard/GlobalView';
import { ScoreView } from './TestsDashboard/ScoreView';
import { PipelineView } from './TestsDashboard/PipelineView';
import { CoverageView } from './TestsDashboard/CoverageView';
import { WhyView } from './TestsDashboard/WhyView';
import type { DashTab } from './TestsDashboard/data';

export function TestsDashboardSection() {
  const ref = useReveal();
  const { t } = useLocale();
  const isMobile = useIsMobile();
  const [activeTab, setActiveTab] = useState<DashTab>('global');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const tabs = TABS_STATIC.map((tab, i) => ({
    ...tab,
    label: t.testsDashboard.tabs[i].label,
  }));

  // Arrow keys move between tabs and activate them (automatic activation)
  const onTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const current = tabs.findIndex(tab => tab.id === activeTab);
    const last = tabs.length - 1;
    const next =
      e.key === 'ArrowRight'
        ? current === last
          ? 0
          : current + 1
        : e.key === 'ArrowLeft'
          ? current === 0
            ? last
            : current - 1
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    setActiveTab(tabs[next].id);
    const el = tabRefs.current[next];
    el?.focus();
    el?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };

  return (
    <section id="tests-dashboard" ref={ref} className="section">
      <div className="container--wide">
        <SectionTitle
          number={t.testsDashboard.section.number}
          label={t.testsDashboard.section.label}
          title={t.testsDashboard.section.title}
          subtitle={t.testsDashboard.section.subtitle}
        />

        {/* Tab bar — WAI-ARIA tabs pattern: roving tabindex, arrows / Home / End */}
        <div className="reveal" style={{ marginBottom: '1.75rem' }}>
          <div
            role="tablist"
            aria-label={t.testsDashboard.section.title}
            onKeyDown={onTabKeyDown}
            style={{
              display: 'flex',
              gap: '0.25rem',
              background: 'var(--card-bg)',
              border: '1px solid rgba(var(--overlay-rgb), 0.09)',
              borderRadius: '0.875rem',
              padding: '0.3rem',
              width: isMobile ? '100%' : 'fit-content',
              maxWidth: '100%',
              // On small screens the full labels scroll horizontally instead of being truncated
              overflowX: 'auto',
              scrollbarWidth: 'none',
            }}
          >
            {tabs.map((tab, i) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={el => {
                    tabRefs.current[i] = el;
                  }}
                  id={`dash-tab-${tab.id}`}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="dash-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    position: 'relative',
                    flex: 'none',
                    padding: '0.5rem 0.9rem',
                    borderRadius: '0.6rem',
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    fontWeight: isActive ? 700 : 500,
                    fontSize: 'var(--text-xs)',
                    color: isActive ? 'var(--fg)' : 'var(--fg-muted)',
                    transition: 'color 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {isActive && (
                    <motion.div
                      layoutId="tab-pill"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: '0.6rem',
                        background: 'rgba(var(--overlay-rgb), 0.08)',
                        border: '1px solid rgba(var(--overlay-rgb), 0.1)',
                        zIndex: 0,
                      }}
                      transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                    />
                  )}
                  <span aria-hidden="true" style={{ position: 'relative', zIndex: 1 }}>
                    {tab.icon}
                  </span>
                  <span style={{ position: 'relative', zIndex: 1 }}>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Views — the tab panel is focusable so its scroll area is keyboard-reachable */}
        <div
          id="dash-panel"
          role="tabpanel"
          aria-labelledby={`dash-tab-${activeTab}`}
          tabIndex={0}
          className="reveal"
          style={{
            maxHeight: isMobile ? 'none' : '680px',
            overflowY: isMobile ? 'visible' : 'auto',
            scrollbarWidth: 'thin',
            scrollbarColor: 'rgba(var(--overlay-rgb), 0.15) transparent',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
            >
              {activeTab === 'global' && <GlobalView />}
              {activeTab === 'score' && <ScoreView />}
              {activeTab === 'pipeline' && <PipelineView />}
              {activeTab === 'coverage' && <CoverageView />}
              {activeTab === 'why' && <WhyView />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
