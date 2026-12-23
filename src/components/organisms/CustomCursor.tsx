'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

// Only replace the native cursor for a precise pointer (mouse) and when the
// user has not asked for reduced motion. Otherwise keep the system cursor,
// which respects OS settings such as cursor size and contrast.
const ENABLE_QUERY = '(pointer: fine) and (prefers-reduced-motion: no-preference)';
const HTML_CLASS = 'has-custom-cursor';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 80, damping: 20 });
  const ringY = useSpring(dotY, { stiffness: 80, damping: 20 });

  useEffect(() => {
    const mq = window.matchMedia?.(ENABLE_QUERY);
    const update = () => setEnabled(Boolean(mq?.matches));
    update();
    mq?.addEventListener?.('change', update);
    return () => mq?.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle(HTML_CLASS, enabled);
    return () => document.documentElement.classList.remove(HTML_CLASS);
  }, [enabled]);

  useEffect(() => {
    let rafId = 0;
    const moveCursor = (e: MouseEvent) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        dotX.set(e.clientX);
        dotY.set(e.clientY);
      });
    };
    window.addEventListener('mousemove', moveCursor, { passive: true });
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      cancelAnimationFrame(rafId);
    };
  }, [dotX, dotY]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true">
      {/* Small dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999]"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
          background: 'var(--gradient)',
        }}
      />
      {/* Trailing ring */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 rounded-full pointer-events-none z-[9998]"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          border: '1px solid rgba(139,92,246,0.5)',
        }}
      />
    </div>
  );
}
