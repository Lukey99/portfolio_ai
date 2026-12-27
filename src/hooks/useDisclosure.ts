'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * State of a button that opens a list below it. Escape closes the list and
 * gives focus back to the button; a click or a focus elsewhere closes it.
 */
export function useDisclosure<T extends HTMLElement = HTMLDivElement>() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<T>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  /** Close after a choice in the list, which is about to disappear */
  const closeAndRefocus = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  const toggle = useCallback(() => setOpen(value => !value), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAndRefocus();
    };
    const onOutside = (e: Event) => {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('focusin', onOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('focusin', onOutside);
    };
  }, [open, closeAndRefocus]);

  return { open, toggle, closeAndRefocus, containerRef, triggerRef };
}
