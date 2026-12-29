import { Link } from 'react-router-dom';
import { useExplorer } from '@/context/ExplorerContext';
import { translations } from '@/data/translations';
import type { Language, Mission } from '@/types';
import { Trophy, Clock, MapPin, Stamp } from 'lucide-react';
import { CardSurface } from '@/components/reactbits/CardSurface';

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  Technology: { bg: 'bg-zinc-200', text: 'text-zinc-800', border: 'border-zinc-300' },
  Language: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  Leadership: { bg: 'bg-violet-50', text: 'text-violet-700', border: 'border-violet-200' },
};

const difficultyColors: Record<string, string> = {
  Easy: 'bg-emerald-100 text-emerald-700',
  Medium: 'bg-amber-100 text-amber-700',
  Hard: 'bg-rose-100 text-rose-700',
};

const t = (lang: Language, key: string) => translations[lang][key as keyof (typeof translations)['id']];

export const MissionCard = ({ mission }: { mission: Mission }) => {
  const { language, isMissionCompleted } = useExplorer();
  const done = isMissionCompleted(mission.id);
  const style = categoryColors[mission.category];
  const diffStyle = difficultyColors[mission.difficulty];

  return (
    <CardSurface
      className="group cursor-pointer p-5"
      minHeight={230}
      style={{
        borderTop: `4px solid ${mission.category === 'Technology' ? '#64748B' : mission.category === 'Language' ? '#059669' : '#7C3AED'}`
      }}
    >
      <Link to={`/missions/${mission.id}`} className="block h-full w-full">
        <div className="flex items-start justify-between mb-3 pt-2">
          <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-semibold ${style.bg} ${style.text} ${style.border}`}>
            {mission.category}
          </div>
          <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-semibold ${diffStyle}`}>
            {mission.difficulty}
          </div>
        </div>

        <h3 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-amber-600 transition-colors">
          {mission.title[language]}
        </h3>
        <p className="text-sm text-slate-600 mb-4 line-clamp-2">{mission.summary[language]}</p>

        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="flex items-center gap-1.5 text-slate-500">
            <Trophy className="w-3 h-3" />
            <span>{mission.points} {t(language, 'commonPoints')}</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-500">
            <Clock className="w-3 h-3" />
            <span>{mission.estimatedMinutes} mnt</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-500">
            <MapPin className="w-3 h-3" />
            <span>{mission.stamp.cityOrigin}</span>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <Stamp className={`w-4 h-4 ${done ? 'text-amber-600' : 'text-slate-400'}`} />
          <span className={`text-xs font-medium ${done ? 'text-amber-600' : 'text-slate-500'}`}>
            {done ? t(language, 'passportCompleted') : t(language, 'missionStatusAvailable')}
          </span>
        </div>
      </Link>
    </CardSurface>
  );
};

