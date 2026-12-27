import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { useDisclosure } from './useDisclosure';

function Example() {
  const { open, toggle, closeAndRefocus, containerRef, triggerRef } = useDisclosure();
  return (
    <>
      <div ref={containerRef}>
        <button ref={triggerRef} aria-expanded={open} onClick={toggle}>
          Ouvrir
        </button>
        {open && <button onClick={closeAndRefocus}>Choix</button>}
      </div>
      <button>Ailleurs</button>
    </>
  );
}

const trigger = () => screen.getByRole('button', { name: 'Ouvrir' });

describe('useDisclosure', () => {
  it('ouvre puis ferme au clic', () => {
    render(<Example />);
    fireEvent.click(trigger());
    expect(trigger()).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(trigger());
    expect(trigger()).toHaveAttribute('aria-expanded', 'false');
  });

  it('se ferme avec Échap et rend le focus au bouton', () => {
    render(<Example />);
    fireEvent.click(trigger());
    screen.getByText('Choix').focus();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByText('Choix')).toBeNull();
    expect(trigger()).toHaveFocus();
  });

  it('se ferme après un choix et rend le focus au bouton', () => {
    render(<Example />);
    fireEvent.click(trigger());
    fireEvent.click(screen.getByText('Choix'));
    expect(screen.queryByText('Choix')).toBeNull();
    expect(trigger()).toHaveFocus();
  });

  it.each(['pointerDown', 'focusIn'] as const)('se ferme sur %s en dehors', event => {
    render(<Example />);
    fireEvent.click(trigger());
    fireEvent[event](screen.getByText('Choix'));
    expect(screen.getByText('Choix')).toBeInTheDocument();
    fireEvent[event](screen.getByText('Ailleurs'));
    expect(screen.queryByText('Choix')).toBeNull();
  });
});
