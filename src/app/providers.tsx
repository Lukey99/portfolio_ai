'use client';

import { MotionConfig } from 'motion/react';
import { LocaleProvider } from '@/contexts/LocaleContext';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    // reducedMotion="user": motion animations (hero letters, parallax, tabs)
    // follow the OS "reduce motion" setting, like the CSS animations already do.
    <MotionConfig reducedMotion="user">
      <LocaleProvider>{children}</LocaleProvider>
    </MotionConfig>
  );
}
