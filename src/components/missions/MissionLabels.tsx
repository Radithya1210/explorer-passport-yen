import type { DifficultyLevel, MissionCategory } from '@/types';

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
}

export const MissionLabels = ({ category, difficulty, className = '' }: MissionLabelsProps) => (
  <div className={`flex items-center justify-between gap-3 ${className}`.trim()}>
    <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.16em] text-zinc-400">
      <span className={`h-1.5 w-1.5 rounded-full ${categoryDots[category]}`} aria-hidden="true" />
      {category}
    </span>
    <span
      className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[.14em] text-zinc-300"
      aria-label={`Difficulty: ${difficulty}`}
    >
      <span className="flex items-center gap-0.5" aria-hidden="true">
        {[1, 2, 3].map(level => (
          <span
            key={level}
            className={`h-1 w-2.5 rounded-full ${level <= difficultyRanks[difficulty] ? 'bg-zinc-300' : 'bg-zinc-700'}`}
          />
        ))}
      </span>
      {difficulty}
    </span>
  </div>
);
