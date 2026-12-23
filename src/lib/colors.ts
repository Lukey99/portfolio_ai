/** Shared brand color hex values — single source of truth for JS/TS color usage. */
export const VIOLET = '#8b5cf6';
export const CYAN = '#22d3ee';
export const V_MID = '#a78bfa';
export const V_LITE = '#c4b5fd';
export const GREEN = '#10b981';
export const AMBER = '#f59e0b';
export const SLATE = '#94a3b8';

/**
 * Theme-aware text colour for a brand accent: mixes the accent with --fg
 * according to --accent-text-mix (85% in dark, 45% in light, see globals.css)
 * so accent-coloured text keeps a WCAG AA contrast on both themes.
 */
export function accentText(color: string): string {
  return `color-mix(in srgb, ${color} var(--accent-text-mix), var(--fg))`;
}

/** Returns a CSS rgba() string from a hex color and an opacity (0–1). */
export function va(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}
