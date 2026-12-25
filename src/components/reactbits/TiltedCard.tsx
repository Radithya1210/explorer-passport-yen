import { useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

export interface TiltedCardProps {
  children: React.ReactNode;
  className?: string;
}

export const TiltedCard = ({ children, className = '' }: TiltedCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [-8, 8]);
  const rotateY = useTransform(x, [-100, 100], [8, -8]);

  const springX = useSpring(x, { stiffness: 200, damping: 20 });
  const springY = useSpring(y, { stiffness: 200, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) / 4);
    y.set((e.clientY - centerY) / 4);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX: springX, rotateY: springY }}
      className={`relative perspective-1000 inline-block ${className}`}
    >
      <motion.div
        className="relative transform-style-3d rounded-2xl border border-slate-200 bg-white shadow-lg overflow-hidden"
        whileHover={{ rotateX: 0, rotateY: 0 }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900 opacity-60 transform translate-z-20" />
        <div className="relative p-8 transform translate-z-40">{children}</div>
      </motion.div>
    </motion.div>
  );
};
