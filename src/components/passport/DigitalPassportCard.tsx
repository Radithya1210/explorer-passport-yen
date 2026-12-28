import { CountUp } from '@/components/reactbits/CountUp';
import { TiltedCard } from '@/components/reactbits/TiltedCard';
import { translations } from '@/data/translations';
import type { Language } from '@/types';
import { useExplorer } from '@/context/ExplorerContext';

const t = (lang: Language, key: string) => translations[lang][key as keyof (typeof translations)['id']];

export const DigitalPassportCard = ({
  profile,
  totalPoints,
  totalStamps,
}: {
  profile: { name: string; school: string; cityCountry: string; passportNumber: string; joinedAt: string };
  totalPoints: number;
  totalStamps: number;
}) => {
  const { language } = useExplorer();
  return (
    <TiltedCard className="mb-6">
      <div className="grid grid-cols-2 gap-6 items-start">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 rounded-xl border border-slate-200 bg-slate-100 flex items-center justify-center text-slate-900 font-bold">
              {profile.name.charAt(0)}
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">{profile.name}</div>
              <div className="text-xs text-slate-500 font-mono">{profile.passportNumber}</div>
            </div>
          </div>
          <div className="space-y-1.5 text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold">
                🏫
              </span>
              <span>{profile.school}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold">
                📍
              </span>
              <span>{profile.cityCountry}</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end justify-between">
          <div className="flex items-baseline gap-1">
            <CountUp end={totalPoints} className="text-2xl font-bold text-slate-900" />
            <span className="text-xs text-slate-500 font-mono uppercase tracking-wider">
              {t(language, 'commonPoints')}
            </span>
          </div>
          <div className="flex items-baseline gap-1">
            <CountUp end={totalStamps} className="text-2xl font-bold text-amber-600" />
            <span className="text-xs text-slate-500 font-mono uppercase tracking-wider">
              {t(language, 'commonStamp')}
            </span>
          </div>
        </div>
      </div>
    </TiltedCard>
  );
};
