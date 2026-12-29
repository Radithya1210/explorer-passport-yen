import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export interface HoloCardProps {
  image?: string;
  alt?: string;
  hoverScale?: number;
  shadow?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export default function HoloCard({
  image,
  alt = 'Kartu paspor',
  hoverScale = 1.02,
  shadow = true,
  className = '',
  style
}: HoloCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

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
      whileHover={{ scale: hoverScale }}
      style={{ rotateX: springY, rotateY: springX, ...style }}
      className={`relative inline-block perspective-1000 ${className}`}
    >
      <motion.div
        className={`relative transform-style-3d rounded-2xl border border-slate-200 bg-slate-900 shadow-2xl overflow-hidden ${shadow ? 'shadow-amber-500/20' : ''}`}
        style={{ width: 320, height: 452, transform: 'translateZ(40px)' }}
      >
        <div className="bg-slate-900 border-b border-slate-700 p-5">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center text-[10px] font-bold">
              Y
            </div>
            <span className="text-xs font-bold text-slate-300 tracking-widest uppercase">
              YEN Passport
            </span>
          </div>
        </div>

        <div className="h-32 border-b border-slate-800 bg-slate-800/50 flex items-center justify-center relative overflow-hidden">
          {image ? (
            <img src={image} alt={alt} className="w-full h-full object-cover" draggable={false} />
          ) : (
            <div className="w-20 h-20 rounded-full bg-slate-700 flex items-center justify-center text-slate-400 font-mono text-sm font-bold">
              {alt ? alt.charAt(0).toUpperCase() : '?'}
            </div>
          )}
        </div>

        <div className="p-5 space-y-3">
          <div className="flex items-center gap-2 text-slate-300 text-xs font-mono uppercase tracking-wider">
            <span className="flex-1 border-b border-slate-700" />
            <span className="px-2 text-amber-400">IDENTITY</span>
            <span className="flex-1 border-b border-slate-700" />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-baseline">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider">Full Name</span>
              <span className="text-sm font-medium text-slate-100">{alt}</span>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider">Passport No</span>
              <span className="text-xs font-mono text-slate-300">YEN-2026-XXXX</span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800/50 flex justify-between items-end">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider">Issued by YEN</span>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <span className="text-[10px] text-amber-400 font-mono">Valid</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
