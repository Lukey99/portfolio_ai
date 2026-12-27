import { vi } from 'vitest';

vi.mock('@/components/sections', () => ({
  AIWorkflowSection: () => <section data-testid="ai-workflow" />,
  TechDecisionsSection: () => <section data-testid="decisions" />,
  QualitySummarySection: () => <section data-testid="quality" />,
  TechPageIntro: () => <h1>Tech</h1>,
}));

import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import TechPage, { metadata } from './page';

describe('TechPage', () => {
  it('affiche le titre "Tech"', () => {
    render(<TechPage />);
    expect(screen.getByRole('heading', { name: /^tech$/i })).toBeInTheDocument();
  });

  it("garde l'essentiel, dans l'ordre : décisions, IA et workflow, qualité", () => {
    const { container } = render(<TechPage />);
    expect(
      [...container.querySelectorAll('[data-testid]')].map(el => el.getAttribute('data-testid'))
    ).toEqual(['decisions', 'ai-workflow', 'quality']);
  });

  it('a un titre contenant "Tech"', () => {
    expect((metadata as { title: string }).title).toContain('Tech');
  });

  it('a une description', () => {
    expect((metadata as { description: string }).description.length).toBeGreaterThan(0);
  });
});
