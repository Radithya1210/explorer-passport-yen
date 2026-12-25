import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';

export interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

export const SpotlightCard = ({ children, className = '' }: SpotlightCardProps) => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    },
    []
  );

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ scale: 1.02 }}
      className={`relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-200 ${className}`}
    >
      <motion.div
        className="absolute inset-0 pointer-events-none rounded-xl"
        style={{
          background: `radial-gradient(600px circle at ${pos.x}px ${pos.y}px, rgba(217, 119, 6, 0.10) 0%, transparent 55%)`,
          transition: 'opacity 0.3s ease',
          opacity: hovered ? 1 : 0,
        }}
      />
      <div className="relative p-6">{children}</div>
    </motion.div>
  );
};
