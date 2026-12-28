import { useEffect, useRef } from 'react';

export interface BlurTextProps {
  children: string;
  className?: string;
  delay?: number;
  duration?: number;
}

/** Accessible text reveal: the real text is present on the first render. */
export const BlurText = ({ children, className = '', delay = 0, duration = 0.04 }: BlurTextProps) => {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const spans = el.querySelectorAll<HTMLElement>('[data-blur-char]');
    spans.forEach((span, i) => {
      span.animate(
        [
          { filter: 'blur(7px)', opacity: 0, transform: 'translateY(9px)' },
          { filter: 'blur(0)', opacity: 1, transform: 'translateY(0)' },
        ],
        { duration: 420, delay: delay + i * duration * 1000, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' }
      );
    });
  }, [children, delay, duration]);

  return (
    <span ref={containerRef} className={className} aria-label={children}>
      <span aria-hidden="true">
        {Array.from(children).map((char, index) => (
          <span key={`${index}-${char}`} data-blur-char className="inline-block">
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    </span>
  );
};
