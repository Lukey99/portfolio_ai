import { useState } from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { StepBar } from './StepBar';

const labels = { previous: 'Précédente', next: 'Suivante', choose: 'Choisir une étape' };

function Example({ start = 0 }: { start?: number }) {
  const [current, setCurrent] = useState(start);
  return (
    <StepBar
      steps={['Aperçu', 'Tech', 'Mon rôle']}
      current={current}
      onChange={setCurrent}
      labels={labels}
    />
  );
}

const trigger = () => screen.getByRole('button', { name: /Choisir une étape/ });
const next = () => screen.getByRole('button', { name: 'Suivante' });
const previous = () => screen.getByRole('button', { name: 'Précédente' });

describe('StepBar', () => {
  it('affiche l’étape et sa position, sans la liste', () => {
    render(<Example start={1} />);
    expect(trigger()).toHaveTextContent('Tech · 2/3');
    expect(screen.queryByRole('list')).toBeNull();
  });

  it('avance et recule avec les flèches', () => {
    render(<Example />);
    fireEvent.click(next());
    expect(trigger()).toHaveTextContent('Tech · 2/3');
    fireEvent.click(previous());
    expect(trigger()).toHaveTextContent('Aperçu · 1/3');
  });

  it('s’arrête aux extrémités', () => {
    render(<Example />);
    expect(previous()).toHaveAttribute('aria-disabled', 'true');
    fireEvent.click(previous());
    expect(trigger()).toHaveTextContent('1/3');
    fireEvent.click(next());
    fireEvent.click(next());
    expect(next()).toHaveAttribute('aria-disabled', 'true');
    fireEvent.click(next());
    expect(trigger()).toHaveTextContent('3/3');
  });

  it('ouvre la liste, change d’étape et rend le focus', () => {
    render(<Example />);
    fireEvent.click(trigger());
    const list = screen.getByRole('list');
    expect(within(list).getByRole('button', { name: 'Aperçu' })).toHaveAttribute(
      'aria-current',
      'step'
    );
    fireEvent.click(within(list).getByRole('button', { name: 'Mon rôle' }));
    expect(trigger()).toHaveTextContent('Mon rôle · 3/3');
    expect(screen.queryByRole('list')).toBeNull();
    expect(trigger()).toHaveFocus();
  });

  it('annonce l’étape aux lecteurs d’écran', () => {
    render(<Example />);
    fireEvent.click(next());
    expect(screen.getByRole('status')).toHaveTextContent('Tech, 2/3');
  });
});
