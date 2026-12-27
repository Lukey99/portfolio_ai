import { vi } from 'vitest';

vi.mock('@/components/templates/AppsLayout', () => ({
  AppsLayout: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="apps-layout">{children}</div>
  ),
}));

import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Layout from './layout';

describe('layout /apps/', () => {
  it('entoure chaque fiche du menu des applications', () => {
    render(<Layout>Fiche</Layout>);
    expect(screen.getByTestId('apps-layout')).toHaveTextContent('Fiche');
  });
});
