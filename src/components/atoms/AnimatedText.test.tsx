import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { AnimatedText } from './AnimatedText';

// The readable text lives in a .sr-only span; the split letters are aria-hidden.
const root = (text: string) => screen.getByText(text).parentElement as HTMLElement;

describe('AnimatedText', () => {
  it('expose le texte complet aux lecteurs d’écran', () => {
    render(<AnimatedText text="Bonjour" />);
    expect(screen.getByText('Bonjour')).toHaveClass('sr-only');
  });

  it('masque les lettres découpées aux technologies d’assistance', () => {
    render(<AnimatedText text="Hi" />);
    const letters = root('Hi').querySelectorAll('[aria-hidden="true"]');
    expect(letters).toHaveLength(2);
  });

  it("n'utilise pas aria-label sur un span (attribut interdit)", () => {
    render(<AnimatedText text="Label" />);
    expect(root('Label')).not.toHaveAttribute('aria-label');
  });

  it('applique className', () => {
    render(<AnimatedText text="Test" className="hero-title" />);
    expect(root('Test')).toHaveClass('hero-title');
  });

  it('applique le style gradient si gradient=true', () => {
    render(<AnimatedText text="Gradient" gradient />);
    expect(root('Gradient')).toHaveClass('gradient-text');
  });

  it("n'applique pas le gradient par défaut", () => {
    render(<AnimatedText text="Normal" />);
    expect(root('Normal')).not.toHaveClass('gradient-text');
  });
});
