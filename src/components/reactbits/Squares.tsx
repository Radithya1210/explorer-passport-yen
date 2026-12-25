import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

export interface SquaresProps {
  className?: string;
  count?: number;
  size?: number;
}

export const Squares = ({ className = '', count = 60, size = 8 }: SquaresProps) => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };
    containerRef.current?.addEventListener('mousemove', handleMove);
    return () => containerRef.current?.removeEventListener('mousemove', handleMove);
  }, []);

  const squares = Array.from({ length: count }, (_, i) => {
    const x = (i % 10) * 10;
    const y = Math.floor(i / 10) * 10;
    const delay = i * 0.05;
    const near = Math.abs(mouse.x - x) < 60 && Math.abs(mouse.y - y) < 60;
    return (
      <motion.div
        key={i}
        className="absolute bg-slate-200/60 rounded-sm pointer-events-none"
        style={{
          left: x,
          top: y,
          width: size,
          height: size,
          opacity: near ? 0.9 : 0.4,
          scale: near ? 2 : 1,
          backgroundColor: near ? '#D97706' : '#E2E8F0',
        }}
        animate={{ opacity: near ? 0.9 : 0.4, scale: near ? 2 : 1 }}
        transition={{ type: 'spring', stiffness: 100, damping: 20, delay }}
      />
    );
  });

  return (
    <div ref={containerRef} className={`overflow-hidden hidden md:block ${className}`}>
      {squares}
    </div>
  );
};
