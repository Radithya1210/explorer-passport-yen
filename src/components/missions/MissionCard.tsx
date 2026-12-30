import { Link } from 'react-router-dom';
import { useExplorer } from '@/context/ExplorerContext';
import { translations } from '@/data/translations';
import type { Language, Mission } from '@/types';
import { CheckCircle2, Circle, Trophy, Clock, MapPin } from 'lucide-react';
import { CardSurface } from '@/components/reactbits/CardSurface';
import { MissionLabels } from '@/components/missions/MissionLabels';

const categoryAccents: Record<Mission['category'], string> = {
  Technology: '#71717A',
  Language: '#A1A1AA',
  Leadership: '#D4D4D8',
};

const t = (lang: Language, key: string) => translations[lang][key as keyof (typeof translations)['id']];

export const MissionCard = ({ mission }: { mission: Mission }) => {
  const { language, isMissionCompleted } = useExplorer();
  const done = isMissionCompleted(mission.id);
  const StatusIcon = done ? CheckCircle2 : Circle;
  const statusLabel = done ? t(language, 'passportCompleted') : t(language, 'missionStatusIncomplete');
  return (
    <CardSurface
      className="group cursor-pointer p-5"
      minHeight={230}
      style={{
        borderTop: `2px solid ${categoryAccents[mission.category]}`
      }}
    >
      <Link to={`/missions/${mission.id}`} className="block h-full w-full">
        <MissionLabels category={mission.category} difficulty={mission.difficulty} />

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
            <span>{mission.estimatedMinutes} {t(language, 'commonMinuteShort')}</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-500">
            <MapPin className="w-3 h-3" />
            <span>{mission.stamp.cityOrigin}</span>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <StatusIcon className={`h-4 w-4 ${done ? 'text-zinc-200' : 'text-zinc-500'}`} aria-hidden="true" />
          <span className={`text-xs font-medium ${done ? 'text-zinc-200' : 'text-zinc-400'}`}>
            {statusLabel}
          </span>
        </div>
      </Link>
    </CardSurface>
  );
};

