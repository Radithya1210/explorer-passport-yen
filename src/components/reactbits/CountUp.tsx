import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

/**
 * CountUp - animasi penghitung angka dinamis untuk Total Poin, Jumlah Stempel,
 * dan Skor Tim.
 */
export interface CountUpProps {
  end: number;
  className?: string;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

export const CountUp = ({ end, className = '', duration = 1.2, prefix = '', suffix = '', decimals = 0 }: CountUpProps) => {
  const countRef = useRef<number>(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const start = countRef.current;
    const change = end - start;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);
      // ease out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = start + change * ease;
      countRef.current = current;
      rafRef.current = requestAnimationFrame(animate);
      if (progress >= 1) {
        countRef.current = end;
        cancelAnimationFrame(rafRef.current);
      }
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [end, duration]);

  const formatted = countRef.current.toFixed(decimals);

  return (
    <motion.span
      className={className}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      {prefix}{formatted}{suffix}
    </motion.span>
  );
};
