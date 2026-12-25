import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Compass, LayoutDashboard, Users, Stamp, Globe } from 'lucide-react';

const navItems = [
  { id: 'home', label: 'Beranda', icon: Compass, href: '/' },
  { id: 'missions', label: 'Misi', icon: LayoutDashboard, href: '/missions' },
  { id: 'passport', label: 'Paspor', icon: Stamp, href: '/passport' },
  { id: 'teams', label: 'Tim', icon: Users, href: '/teams' },
  { id: 'about', label: 'Tentang', icon: Globe, href: '/about' },
];

export interface DockProps {
  className?: string;
  activePath?: string;
  onNavigate?: (path: string) => void;
}

export const Dock = ({ className = '', activePath = '/', onNavigate }: DockProps) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <nav
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 px-3 py-2.5 rounded-full bg-white border border-slate-200 shadow-2xl backdrop-blur-md ${className}`}
      aria-label="Navigasi cepat"
    >
      <AnimatePresence>
        {navItems.map((item) => {
          const isActive = item.href === activePath;
          const isHovered = hoveredId === item.id;
          const scale = isActive || isHovered ? 1.25 : 1;
          return (
            <motion.button
              key={item.id}
              type="button"
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onNavigate?.(item.href)}
              aria-label={item.label}
              aria-pressed={isActive}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              className={`p-2.5 rounded-full transition-all duration-200 ${
                isActive
                  ? 'bg-amber-600 text-white shadow-lg'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
              } ${scale !== 1 ? 'scale-125' : ''}`}
            >
              <motion.div
                animate={{ scale }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-500 hover:text-slate-800'}`}
              >
                <item.icon />
              </motion.div>
            </motion.button>
          );
        })}
      </AnimatePresence>
    </nav>
  );
};
