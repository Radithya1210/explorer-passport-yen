import { useEffect, useRef } from 'react';

export interface BlurTextProps {
  children: string;
  className?: string;
  delay?: number;
  duration?: number;
}

export const BlurText = ({ children, className = '', delay = 0, duration = 0.04 }: BlurTextProps) => {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const text = el.textContent || '';
    el.innerHTML = '';
    text.split('').forEach((char, i) => {
      const span = document.createElement('span');
      span.className = 'inline-block';
      span.textContent = char === ' ' ? '\u00A0' : char;
      span.style.filter = 'blur(8px)';
      span.style.opacity = '0';
      el.appendChild(span);

      void (async () => {
        await new Promise((r) => setTimeout(r, delay + i * duration * 1000));
        const m = span.animate(
          [
            { filter: 'blur(8px)', opacity: '0', transform: 'translateY(8px)' },
            { filter: 'blur(0px)', opacity: '1', transform: 'translateY(0)' },
          ],
          { duration: 400, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'both' }
        );
        m.onfinish = () => {
          span.style.filter = 'none';
          span.style.opacity = '1';
          span.style.transform = 'none';
        };
      })();
    });
  }, [children, delay, duration]);

  return <span ref={containerRef} className={`inline-block ${className}`} />;
};
