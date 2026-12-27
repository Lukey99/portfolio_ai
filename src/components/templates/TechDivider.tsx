import type React from 'react';

/** Line between two sections of the Tech pages */
export const TechDivider = () => (
  <div style={{ padding: '0 1.5rem' }}>
    <div
      style={{
        height: '1px',
        background:
          'linear-gradient(90deg, transparent, rgba(var(--overlay-rgb), 0.18), transparent)',
        maxWidth: '72rem',
        margin: '0 auto',
      }}
    />
  </div>
);

/** Light background on every other section */
export const TECH_TINT: React.CSSProperties = { backgroundColor: 'rgba(255,255,255,0.018)' };
