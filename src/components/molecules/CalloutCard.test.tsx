import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { CalloutCard } from './CalloutCard';

describe('CalloutCard', () => {
  it('affiche le titre, le texte et le lien', () => {
    render(<CalloutCard title="Mes applis" text="Description" href="/contact" linkLabel="Voir" />);
    expect(screen.getByRole('heading', { name: 'Mes applis' })).toBeInTheDocument();
    expect(screen.getByText('Description')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Voir' })).toHaveAttribute('href', '/contact');
  });
});
