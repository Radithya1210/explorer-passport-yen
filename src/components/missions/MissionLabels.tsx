import type { DifficultyLevel, Language, MissionCategory } from '@/types';
import { useExplorer } from '@/context/ExplorerContext';
import { translations } from '@/data/translations';

const t = (lang: Language, key: string) => translations[lang][key as keyof (typeof translations)['id']];

const categoryKeys: Record<MissionCategory, string> = {
  Technology: 'categoryTech',
  Language: 'categoryLang',
  Leadership: 'categoryLead',
};

const difficultyKeys: Record<DifficultyLevel, string> = {
  Easy: 'filterEasy',
  Medium: 'filterMedium',
  Hard: 'filterHard',
};

const categoryDots: Record<MissionCategory, string> = {
  Technology: 'bg-zinc-500',
  Language: 'bg-zinc-300',
  Leadership: 'bg-zinc-100',
};

const difficultyRanks: Record<DifficultyLevel, number> = {
  Easy: 1,
  Medium: 2,
  Hard: 3,
};

interface MissionLabelsProps {
  category: MissionCategory;
  difficulty: DifficultyLevel;
  className?: string;
  compact?: boolean;
}

export const MissionLabels = ({ category, difficulty, className = '', compact = false }: MissionLabelsProps) => {
  const { language } = useExplorer();

  return (
    <div className={`${compact ? 'flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3' : 'flex items-center justify-between gap-3'} ${className}`.trim()}>
      <span className={`inline-flex items-center gap-1.5 font-semibold uppercase text-zinc-400 ${compact ? 'text-[8px] tracking-[.08em] sm:gap-2 sm:text-[10px] sm:tracking-[.16em]' : 'text-[10px] tracking-[.16em]'}`}>
        <span className={`h-1.5 w-1.5 rounded-full ${categoryDots[category]}`} aria-hidden="true" />
        {t(language, categoryKeys[category])}
      </span>
      <span
        className={`inline-flex items-center gap-1.5 font-medium uppercase text-zinc-300 ${compact ? 'text-[8px] tracking-[.08em] sm:gap-2 sm:text-[10px] sm:tracking-[.14em]' : 'gap-2 text-[10px] tracking-[.14em]'}`}
        aria-label={t(language, 'missionDifficultyAria').replace('{difficulty}', t(language, difficultyKeys[difficulty]))}
      >
        <span className="flex items-center gap-0.5" aria-hidden="true">
          {[1, 2, 3].map(level => (
            <span
              key={level}
              className={`h-1 w-1.5 rounded-full sm:w-2.5 ${level <= difficultyRanks[difficulty] ? 'bg-zinc-300' : 'bg-zinc-700'}`}
            />
          ))}
        </span>
        {t(language, difficultyKeys[difficulty])}
      </span>
    </div>
  );
};
