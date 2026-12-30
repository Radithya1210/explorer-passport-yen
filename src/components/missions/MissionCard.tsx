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
      className="group min-h-[190px] cursor-pointer p-2 sm:min-h-[230px] sm:p-5"
      style={{
        borderTop: `2px solid ${categoryAccents[mission.category]}`
      }}
    >
      <Link to={`/missions/${mission.id}`} className="block h-full w-full">
        <MissionLabels category={mission.category} difficulty={mission.difficulty} compact />

        <h3 className="mb-1 mt-2 line-clamp-3 break-words text-[10px] font-bold leading-tight text-slate-900 transition-colors group-hover:text-amber-600 sm:mt-3 sm:text-lg">
          {mission.title[language]}
        </h3>
        <p className="mb-2 line-clamp-3 break-words text-[9px] leading-snug text-slate-600 sm:mb-4 sm:text-sm sm:leading-normal">{mission.summary[language]}</p>

        <div className="grid grid-cols-1 gap-1 text-[8px] sm:grid-cols-3 sm:gap-2 sm:text-xs">
          <div className="flex min-w-0 items-center gap-1 text-slate-500">
            <Trophy className="h-3 w-3 shrink-0" />
            <span className="truncate">{mission.points} {t(language, 'commonPoints')}</span>
          </div>
          <div className="flex min-w-0 items-center gap-1 text-slate-500">
            <Clock className="h-3 w-3 shrink-0" />
            <span className="truncate">{mission.estimatedMinutes} {t(language, 'commonMinuteShort')}</span>
          </div>
          <div className="flex min-w-0 items-center gap-1 text-slate-500">
            <MapPin className="h-3 w-3 shrink-0" />
            <span className="truncate">{mission.stamp.cityOrigin}</span>
          </div>
        </div>

        <div className="mt-2 flex items-center gap-1 sm:mt-4 sm:gap-2">
          <StatusIcon className={`h-3 w-3 shrink-0 sm:h-4 sm:w-4 ${done ? 'text-zinc-200' : 'text-zinc-500'}`} aria-hidden="true" />
          <span className={`truncate text-[8px] font-medium sm:text-xs ${done ? 'text-zinc-200' : 'text-zinc-400'}`}>
            {statusLabel}
          </span>
        </div>
      </Link>
    </CardSurface>
  );
};

