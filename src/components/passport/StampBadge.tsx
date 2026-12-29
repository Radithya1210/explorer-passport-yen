import { Stamp, Award } from 'lucide-react';
import { CardSurface } from '@/components/reactbits/CardSurface';

const iconMap: Record<string, typeof Stamp> = {
  Search: Stamp,
  Zap: Award,
  Code2: Stamp,
  Globe: Stamp,
  BookOpen: Stamp,
  Users: Stamp,
  Leaf: Award,
  Share2: Stamp,
  Award
};

export const StampBadge = ({
  stamp,
  unlocked,
  date,
  language
}: {
  stamp: { name: { id: string; en: string }; iconName: string; color: string; cityOrigin: string };
  unlocked: boolean;
  date?: string;
  language: 'id' | 'en';
}) => {
  const Icon = iconMap[stamp.iconName] || Stamp;
  const locale = language === 'id' ? 'id-ID' : 'en-US';

  return (
    <CardSurface className="p-3" minHeight={170} variant={unlocked ? 'yellow' : 'default'}>
      <div className={`flex h-full w-full flex-col items-center justify-center gap-2 ${unlocked ? '' : 'grayscale opacity-60'}`}>
        <div className={`relative flex h-16 w-16 items-center justify-center rounded-full border-4 border-dashed transition-all duration-300 ${
          unlocked
            ? 'border-amber-500 bg-white shadow-[0_0_20px_rgba(217,119,6,0.35)]'
            : 'border-slate-300 bg-transparent'
        }`}>
          <Icon className={`h-7 w-7 ${unlocked ? 'text-amber-600' : 'text-slate-400'}`} />
          {unlocked && <div className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-amber-500 ring-2 ring-white" />}
        </div>
        <div className="text-center">
          <span className={`text-xs font-bold ${unlocked ? 'text-slate-800' : 'text-slate-400'}`}>
            {stamp.name[language]}
          </span>
          <span className="text-[10px] uppercase tracking-wider text-slate-400">{stamp.cityOrigin}</span>
        </div>
        {date && unlocked && (
          <span className="font-mono text-[10px] text-amber-600">
            {new Date(date).toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' })}
          </span>
        )}
      </div>
    </CardSurface>
  );
};

