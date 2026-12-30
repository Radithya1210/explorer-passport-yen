import { CardSurface } from '@/components/reactbits/CardSurface';
import { useExplorer } from '@/context/ExplorerContext';
import { translations } from '@/data/translations';

const categoryColors: Record<string, string> = {
  Technology: 'bg-slate-500',
  Language: 'bg-emerald-500',
  Leadership: 'bg-violet-500',
};
export const CategoryProgress = ({
  category,
  completed,
  total,
}: {
  category: 'Technology' | 'Language' | 'Leadership';
  completed: number;
  total: number;
}) => {
  const { language } = useExplorer();
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);
  const color = categoryColors[category];
  const categoryLabel = translations[language][category === 'Technology' ? 'categoryTech' : category === 'Language' ? 'categoryLang' : 'categoryLead'];

  return (
    <CardSurface className="p-4" minHeight={120} variant={category === 'Technology' ? 'gray' : category === 'Leadership' ? 'pink' : 'default'}>
      <div className="flex w-full flex-col gap-2">
        <div className="mb-1 flex justify-between text-xs font-semibold text-slate-600">
          <span>{categoryLabel}</span>
          <span>{completed}/{total}</span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full border border-slate-200 bg-slate-100">
          <div className={`h-full rounded-full transition-all duration-700 ease-out ${color}`} style={{ width: `${pct}%` }} />
        </div>
        <span className="font-mono text-[10px] text-slate-400">{pct}%</span>
      </div>
    </CardSurface>
  );
};

