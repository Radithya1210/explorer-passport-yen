import { Link } from 'react-router-dom';
import { useExplorer } from '@/context/ExplorerContext';
import { translations } from '@/data/translations';
import type { Language, Mission } from '@/types';
import { Trophy, Clock, MapPin, Stamp } from 'lucide-react';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  Technology: { bg: 'bg-sky-50', text: 'text-sky-700', border: 'border-sky-200' },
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
    <SpotlightCard className="group cursor-pointer">
      <Link to={`/missions/${mission.id}`} className="block">
        <div
          className="absolute top-0 left-0 right-0 h-1"
          style={{
            backgroundColor:
              mission.category === 'Technology'
                ? '#0284C7'
                : mission.category === 'Language'
                ? '#059669'
                : '#7C3AED',
          }}
        />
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
    </SpotlightCard>
  );
};

export const MissionFilter = ({
  category,
  setCategory,
  difficulty,
  setDifficulty,
  status,
  setStatus,
  search,
  setSearch,
}: {
  category: string;
  setCategory: (v: string) => void;
  difficulty: string;
  setDifficulty: (v: string) => void;
  status: string;
  setStatus: (v: string) => void;
  search: string;
  setSearch: (v: string) => void;
}) => {
  const { language } = useExplorer();
  return (
    <div className="flex flex-wrap items-center gap-3 mb-6">
      <div className="relative w-full sm:w-auto">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t(language, 'missionsSearch')}
          className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none text-sm transition-all"
        />
      </div>
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
      >
        <option value="All">{t(language, 'filterAll')}</option>
        <option value="Technology">{t(language, 'filterTech')}</option>
        <option value="Language">{t(language, 'filterLang')}</option>
        <option value="Leadership">{t(language, 'filterLead')}</option>
      </select>
      <select
        value={difficulty}
        onChange={(e) => setDifficulty(e.target.value)}
        className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
      >
        <option value="All">{t(language, 'filterAll')}</option>
        <option value="Easy">{t(language, 'filterEasy')}</option>
        <option value="Medium">{t(language, 'filterMedium')}</option>
        <option value="Hard">{t(language, 'filterHard')}</option>
      </select>
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
      >
        <option value="All">{t(language, 'filterAll')}</option>
        <option value="Available">{t(language, 'filterAvailable')}</option>
        <option value="Completed">{t(language, 'filterCompleted')}</option>
      </select>
    </div>
  );
};
