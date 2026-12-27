'use client';

import { useId } from 'react';
import { useDisclosure } from '@/hooks/useDisclosure';

const Chevron = ({ d }: { d: string }) => (
  <svg
    aria-hidden="true"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={d} />
  </svg>
);

interface StepBarProps {
  /** Every step name, in order */
  steps: string[];
  current: number;
  onChange: (index: number) => void;
  labels: { previous: string; next: string; choose: string };
}

/** "← Tech · 4/5 ▾ →": arrows, and a list of the steps behind the name. */
export function StepBar({ steps, current, onChange, labels }: StepBarProps) {
  const { open, toggle, closeAndRefocus, containerRef, triggerRef } = useDisclosure();
  const listId = useId();

  // aria-disabled rather than disabled: the arrow keeps the keyboard focus
  // when it reaches the first or the last step.
  const arrow = (target: number, label: string, d: string) => {
    const disabled = target < 0 || target >= steps.length;
    return (
      <button
        type="button"
        className="step-bar__arrow"
        aria-label={label}
        aria-disabled={disabled || undefined}
        onClick={() => !disabled && onChange(target)}
      >
        <Chevron d={d} />
      </button>
    );
  };

  return (
    <div className="step-bar" ref={containerRef}>
      {arrow(current - 1, labels.previous, 'M15 18l-6-6 6-6')}

      <button
        ref={triggerRef}
        type="button"
        className="step-bar__trigger"
        aria-expanded={open}
        aria-controls={listId}
        onClick={toggle}
      >
        <span>
          {steps[current]} · {current + 1}/{steps.length}
        </span>
        <span className="sr-only"> — {labels.choose}</span>
        <span className="disclosure-chevron" data-open={open}>
          <Chevron d="M6 9l6 6 6-6" />
        </span>
      </button>

      {arrow(current + 1, labels.next, 'M9 18l6-6-6-6')}

      <ol id={listId} className="step-bar__list" hidden={!open}>
        {steps.map((step, i) => (
          <li key={step}>
            <button
              type="button"
              className="step-bar__option"
              aria-current={i === current ? 'step' : undefined}
              onClick={() => {
                onChange(i);
                closeAndRefocus();
              }}
            >
              <span aria-hidden="true" className="step-bar__number">
                {i + 1}
              </span>
              {step}
            </button>
          </li>
        ))}
      </ol>

      <p role="status" className="sr-only">
        {steps[current]}, {current + 1}/{steps.length}
      </p>
    </div>
  );
}
