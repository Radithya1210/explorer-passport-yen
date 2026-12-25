import { Stamp, Award } from 'lucide-react';

const iconMap: Record<string, typeof Stamp> = {
  Search: Stamp,
  Zap: Award,
  Code2: Stamp,
  Globe: Stamp,
  BookOpen: Stamp,
  Users: Stamp,
  Leaf: Award,
  Share2: Stamp,
  Award: Award,
};

export const StampBadge = ({
  stamp,
  unlocked,
  date,
  language,
}: {
  stamp: { name: { id: string; en: string }; iconName: string; color: string; cityOrigin: string };
  unlocked: boolean;
  date?: string;
  language: 'id' | 'en';
}) => {
  const Icon = iconMap[stamp.iconName] || Stamp;

  const locale = language === 'id' ? 'id-ID' : 'en-US';

  return (
    <div className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-300 ${
      unlocked
        ? 'border-2 border-amber-400 bg-amber-50 shadow-[0_0_15px_rgba(217,119,6,0.25)]'
        : 'border-2 border-slate-200 bg-slate-50/50 grayscale opacity-60'
    }`}>
      <div className="relative w-16 h-16 rounded-full flex items-center justify-center border-4 border-dashed transition-all duration-300 ${
        unlocked
          ? 'border-amber-500 bg-white shadow-[0_0_20px_rgba(217,119,6,0.35)]'
          : 'border-slate-300 bg-transparent'
      }">
        <Icon className={`w-7 h-7 ${unlocked ? 'text-amber-600' : 'text-slate-400'}`} />
        {unlocked && (
          <div className="absolute -right-1 -top-1 w-3 h-3 rounded-full bg-amber-500 ring-2 ring-white" />
        )}
      </div>
      <div className="text-center">
        <span className={`text-xs font-bold ${unlocked ? 'text-slate-800' : 'text-slate-400'}`}>
          {stamp.name[language]}
        </span>
        <span className="text-[10px] text-slate-400 uppercase tracking-wider">{stamp.cityOrigin}</span>
      </div>
      {date && unlocked && (
        <span className="text-[10px] text-amber-600 font-mono">
          {new Date(date).toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' })}
        </span>
      )}
    </div>
  );
};
