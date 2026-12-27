import type { CSSProperties } from 'react';
import {
  TEST_STATS,
  UNIT_TOTAL,
  A11Y_E2E,
  A11Y_TOTAL,
  API_COUNT,
  E2E_TOTAL,
  PERF_TOTAL,
  BENCH_TOTAL,
  TOTAL_ALL,
  COVERAGE_BY_LAYER,
  COVERAGE_AVG,
} from '@/lib/generated/test-stats';

// ── Color helper ──────────────────────────────────────────────
/** Returns a color-mix() opacity variant — replaces hex-alpha suffixes like #8b5cf640 */
export const mix = (color: string, pct: number): string =>
  `color-mix(in srgb, ${color} ${pct}%, transparent)`;

// ── Static data (no translatable text) ───────────────────────

export type Priority = 'high' | 'medium' | 'low';
export type TestType = 'Unit' | 'API' | 'A11y' | 'E2E' | 'Bench';
export type DashTab = 'global' | 'pipeline' | 'coverage' | 'why';

/**
 * The unit run of `npm run sync-tests` confirms these stages. The E2E stages are
 * only listed, not run, so the page cannot claim they passed.
 */
export const UNIT_RUN_GREEN = TEST_STATS.unit.total > 0 && TEST_STATS.unit.failed === 0;

/** Number of Playwright spec files the sync found */
export const E2E_FILES = Object.values(TEST_STATS.playwright).filter(n => n > 0).length;

export const COVERAGE_LAYERS = [
  { label: 'App', pct: COVERAGE_BY_LAYER.App, color: 'var(--t-perf)' },
  { label: 'Atoms', pct: COVERAGE_BY_LAYER.Atoms, color: 'var(--t-api)' },
  { label: 'Molecules', pct: COVERAGE_BY_LAYER.Molecules, color: 'var(--t-unit)' },
  { label: 'Hooks', pct: COVERAGE_BY_LAYER.Hooks, color: 'var(--t-bench)' },
  { label: 'API', pct: COVERAGE_BY_LAYER.API, color: 'var(--t-e2e)' },
  { label: 'Organisms', pct: COVERAGE_BY_LAYER.Organisms, color: 'var(--t-organism)' },
];

// No durations: the sync does not time the stages, and made-up ones are not shown
export const PIPELINE_STATIC = [
  {
    label: 'Lint & Types',
    count: null as number | null,
    verified: false,
    color: 'var(--t-organism)',
  },
  // api.test.ts runs with Vitest: counted once, under API
  {
    label: 'Unit',
    count: UNIT_TOTAL - API_COUNT,
    verified: UNIT_RUN_GREEN,
    color: 'var(--t-unit)',
  },
  { label: 'API', count: API_COUNT, verified: UNIT_RUN_GREEN, color: 'var(--t-api)' },
  { label: 'A11y', count: A11Y_E2E, verified: false, color: 'var(--t-a11y)' },
  { label: 'E2E', count: E2E_TOTAL, verified: false, color: 'var(--t-e2e)' },
  { label: 'Perf', count: PERF_TOTAL, verified: false, color: 'var(--t-perf)' },
];

/** Date of the last `npm run sync-tests`, in the page language */
export const formatSyncDate = (locale: string) =>
  new Intl.DateTimeFormat(locale, { dateStyle: 'long' }).format(new Date(TEST_STATS.generatedAt));

export const CI_URL = 'https://github.com/Lukey99/portfolio_ai/actions/workflows/ci.yml';

export const COVERAGE_GAPS_STATIC: {
  name: string;
  layer: string;
  missing: TestType[];
  count: number;
  priority: Priority;
}[] = [
  {
    name: 'Organisms',
    layer: 'organism',
    missing: ['E2E', 'Bench'],
    count: 15,
    priority: 'medium',
  },
  {
    name: 'SectionTitle',
    layer: 'molecule',
    missing: ['Unit', 'E2E', 'Bench'],
    count: 1,
    priority: 'medium',
  },
  { name: 'AnimatedText', layer: 'atom', missing: ['E2E', 'Bench'], count: 1, priority: 'low' },
  {
    name: 'useReveal',
    layer: 'hook',
    missing: ['A11y', 'E2E', 'Bench'],
    count: 1,
    priority: 'low',
  },
];

export const COMPONENTS = [
  { name: 'App layer ×9', layer: 'app' },
  { name: 'Badge', layer: 'atom' },
  { name: 'Button', layer: 'atom' },
  { name: 'Tag', layer: 'atom' },
  { name: 'AnimatedText', layer: 'atom' },
  { name: 'TimelineCard', layer: 'molecule' },
  { name: 'SectionTitle', layer: 'molecule' },
  { name: 'useReveal', layer: 'hook' },
  { name: 'usePortfolio', layer: 'hook' },
  { name: 'API Routes', layer: 'api' },
  { name: 'Hero', layer: 'organism' },
  { name: 'Header', layer: 'organism' },
  { name: 'Organisms ×13', layer: 'organism' },
] as const;

export const TEST_COLS = ['Unit', 'API', 'A11y', 'E2E', 'Bench'] as const;
export type TestCol = (typeof TEST_COLS)[number];

export const MATRIX: Record<string, Partial<Record<TestCol, boolean>>> = {
  'App layer ×9': { Unit: true },
  Badge: { Unit: true, A11y: true, Bench: true },
  Button: { Unit: true, A11y: true, Bench: true },
  Tag: { Unit: true, A11y: true, Bench: true },
  AnimatedText: { Unit: true, A11y: true },
  TimelineCard: { Unit: true, A11y: true, Bench: true },
  SectionTitle: { A11y: true },
  useReveal: { Unit: true },
  usePortfolio: { Unit: true },
  'API Routes': { API: true, E2E: true, Bench: true },
  Hero: { Unit: true, A11y: true },
  Header: { Unit: true, A11y: true },
  'Organisms ×13': { Unit: true, A11y: true },
};

export const COL_COLORS: Record<TestCol, string> = {
  Unit: 'var(--t-unit)',
  API: 'var(--t-api)',
  A11y: 'var(--t-a11y)',
  E2E: 'var(--t-e2e)',
  Bench: 'var(--t-bench)',
};

export const LAYER_COLORS: Record<string, string> = {
  app: 'var(--t-perf)',
  atom: 'var(--t-api)',
  molecule: 'var(--t-unit)',
  hook: 'var(--t-bench)',
  api: 'var(--t-e2e)',
  organism: 'var(--t-organism)',
};

export const GLOBAL_STATS_STATIC = [
  { value: TOTAL_ALL, suffix: '', color: 'var(--t-unit)' },
  { value: TEST_STATS.unit.failed, suffix: '', color: 'var(--t-organism)' },
  { value: COVERAGE_AVG, suffix: '%', color: 'var(--t-a11y)' },
];

/** `stat: null` hides the figure: no measured value backs it */
export const WHY_REASONS_STATIC: { icon: string; color: string; stat: string | null }[] = [
  { icon: '⚡', color: 'var(--t-unit)', stat: null },
  { icon: '⏱', color: 'var(--t-api)', stat: null },
  { icon: '📖', color: 'var(--t-organism)', stat: String(UNIT_TOTAL) },
  { icon: '↺', color: 'var(--t-a11y)', stat: String(TOTAL_ALL) },
];

export const WHY_TEST_TYPES_STATIC = [
  { id: 'Unit', color: 'var(--t-unit)', count: UNIT_TOTAL },
  { id: 'A11y', color: 'var(--t-a11y)', count: A11Y_TOTAL },
  { id: 'API', color: 'var(--t-api)', count: API_COUNT },
  { id: 'E2E', color: 'var(--t-e2e)', count: E2E_TOTAL },
  { id: 'Perf', color: 'var(--t-perf)', count: PERF_TOTAL },
  { id: 'Bench', color: 'var(--t-bench)', count: BENCH_TOTAL },
];

export const TABS_STATIC: { id: DashTab; icon: string }[] = [
  { id: 'global', icon: '◉' },
  { id: 'pipeline', icon: '▶' },
  { id: 'coverage', icon: '▦' },
  { id: 'why', icon: '◆' },
];

export const CARD: CSSProperties = {
  background: 'var(--card-bg)',
  border: '1px solid rgba(var(--overlay-rgb), 0.09)',
  borderRadius: '1rem',
  padding: '1.5rem',
};

// ── Merged types ──────────────────────────────────────────────

export interface StatHeroCardData {
  value: number;
  suffix: string;
  color: string;
  label: string;
  sub: string;
}
