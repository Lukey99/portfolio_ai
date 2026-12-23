'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { clsx } from 'clsx';
import type { CSSProperties } from 'react';

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  gradient?: boolean;
}

const letterVariants = {
  hidden: { y: '110%', opacity: 0 },
  visible: (i: number) => ({
    y: '0%',
    opacity: 1,
    transition: {
      type: 'spring' as const,
      damping: 22,
      stiffness: 120,
      delay: i * 0.05,
    },
  }),
};

// Each letter is masked while it rises from below. The extra top padding
// (cancelled by a negative margin) keeps accents such as É inside the mask
// despite the tight line-height. overflow:hidden is used rather than
// clip-path, which would break the background-clip:text gradient.
const LETTER_MASK: CSSProperties = {
  display: 'inline-block',
  overflow: 'hidden',
  lineHeight: 'inherit',
  paddingTop: '0.2em',
  marginTop: '-0.2em',
};

export function AnimatedText({
  text,
  className,
  style,
  delay = 0,
  gradient = false,
}: AnimatedTextProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const cls = clsx(gradient && 'gradient-text', className);

  if (!mounted) {
    return (
      <span className={cls} style={style}>
        {text}
      </span>
    );
  }

  return (
    <span className={cls} style={style}>
      {/* Read once as a word by screen readers; the split letters are decorative */}
      <span className="sr-only">{text}</span>
      {text.split('').map((letter, i) => (
        <span key={`${i}-${letter}`} aria-hidden="true" style={LETTER_MASK}>
          <motion.span
            custom={i + delay / 0.05}
            variants={letterVariants}
            initial="hidden"
            animate="visible"
            style={{ display: 'block', whiteSpace: 'pre' }}
          >
            {letter}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
