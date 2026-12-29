import { useEffect, useRef, useState } from 'react';

type BlurTextProps = {
  text?: string;
  children?: string;
  className?: string;
  effect?: 'blur' | 'zoom' | 'tilt' | 'focus' | 'drift';
  animateBy?: 'words' | 'letters';
  direction?: 'top' | 'bottom' | 'left' | 'right';
  staggerFrom?: 'start' | 'center' | 'end' | 'random';
  trigger?: 'view' | 'load' | 'hover' | 'click';
  delay?: number;
  duration?: number;
  stepDuration?: number;
  blur?: number;
  distance?: number;
  onAnimationComplete?: () => void;
  loop?: boolean;
  loopDelay?: number;
  focusOnHover?: boolean;
};

export const BlurText = ({
  text,
  children,
  className = '',
  effect = 'blur',
  animateBy = 'words',
  direction = 'top',
  staggerFrom = 'start',
  trigger = 'view',
  delay = 200,
  duration,
  stepDuration = 0.35,
  blur = 10,
  distance = 50,
  onAnimationComplete,
  loop = false,
  loopDelay = 2,
  focusOnHover = false
}: BlurTextProps) => {
  const content = text ?? children ?? '';
  const staggerDelay = duration === undefined ? 45 : duration * 1000;
  const ref = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(trigger === 'load');
  const pieces = animateBy === 'words' ? content.split(/(\s+)/).filter(Boolean) : Array.from(content);

  useEffect(() => {
    if (trigger !== 'view' || !ref.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setActive(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [trigger, content]);

  useEffect(() => {
    if (!active || !ref.current) return;
    const spans = Array.from(ref.current.querySelectorAll<HTMLElement>('[data-blur-piece]'));
    const visible = spans.filter(span => !span.dataset.whitespace);
    let timer: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;

    const animate = () => {
      if (cancelled) return;
      const ordered = visible.map((span, index) => ({ span, index }));
      if (staggerFrom === 'end') ordered.reverse();
      if (staggerFrom === 'center') ordered.sort((a, b) => Math.abs(a.index - (visible.length - 1) / 2) - Math.abs(b.index - (visible.length - 1) / 2));
      if (staggerFrom === 'random') ordered.sort((a, b) => ((a.index * 17 + content.length) % 23) - ((b.index * 17 + content.length) % 23));

      ordered.forEach(({ span }, index) => {
        const horizontal = direction === 'left' || direction === 'right';
        const sign = direction === 'top' || direction === 'left' ? -1 : 1;
        const startTransform = effect === 'zoom'
          ? 'scale(.76)'
          : effect === 'tilt'
            ? `translate${horizontal ? 'X' : 'Y'}(${sign * distance}px) rotate(${sign * 8}deg)`
            : effect === 'drift'
              ? `translate${horizontal ? 'X' : 'Y'}(${sign * distance * 1.4}px) skewX(${sign * 8}deg)`
              : effect === 'focus'
                ? 'scale(1.08)'
                : `translate${horizontal ? 'X' : 'Y'}(${sign * distance}px)`;
        span.animate(
          [
            { filter: `blur(${blur}px)`, opacity: 0, transform: startTransform },
            { filter: 'blur(0)', opacity: 1, transform: 'translate(0) scale(1) skewX(0) rotate(0)' }
          ],
          { duration: Math.max(100, stepDuration * 1000), delay: delay + index * staggerDelay, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' }
        );
      });

      const totalDuration = delay + visible.length * staggerDelay + stepDuration * 1000;
      timer = setTimeout(() => {
        if (cancelled) return;
        onAnimationComplete?.();
        if (loop) timer = setTimeout(animate, loopDelay * 1000);
      }, totalDuration);
    };

    animate();
    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
      spans.forEach(span => span.getAnimations().forEach(animation => animation.cancel()));
    };
  }, [active, content, effect, direction, blur, distance, stepDuration, delay, staggerDelay, staggerFrom, loop, loopDelay, onAnimationComplete]);

  const startOnDemand = () => {
    if (trigger === 'click' || trigger === 'hover') setActive(value => !value);
  };

  return (
    <span
      ref={ref}
      className={className}
      aria-label={content}
      onClick={trigger === 'click' ? startOnDemand : undefined}
      onMouseEnter={trigger === 'hover' || focusOnHover ? startOnDemand : undefined}
    >
      {pieces.map((piece, index) => {
        const whitespace = /^\s+$/.test(piece);
        return (
          <span key={`${index}-${piece}`} data-blur-piece data-whitespace={whitespace ? '' : undefined} aria-hidden="true" className={whitespace ? undefined : 'inline-block'}>
            {piece}
          </span>
        );
      })}
    </span>
  );
};
