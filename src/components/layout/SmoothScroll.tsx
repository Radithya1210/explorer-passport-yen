import { useEffect, useRef, type ReactNode } from 'react';
import gsap from '@/vendor/gsap/gsap-core.js';
import CSSPlugin from '@/vendor/gsap/CSSPlugin.js';
import ScrollTrigger from '@/vendor/gsap/ScrollTrigger.js';
import ScrollSmoother from '@/vendor/gsap/ScrollSmoother.js';

gsap.registerPlugin(CSSPlugin, ScrollTrigger, ScrollSmoother);

export const SmoothScroll = ({ children }: { children: ReactNode }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const content = contentRef.current;
    if (!wrapper || !content) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const smoother = ScrollSmoother.create({
      wrapper,
      content,
      smooth: 1,
      smoothTouch: 0.12,
      effects: false,
    });

    return () => smoother.kill();
  }, []);

  return (
    <div ref={wrapperRef} className="yen-smooth-wrapper">
      <div ref={contentRef} className="yen-smooth-content">
        {children}
      </div>
    </div>
  );
};
