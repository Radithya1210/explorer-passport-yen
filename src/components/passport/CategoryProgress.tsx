const categoryColors: Record<string, string> = {
  Technology: 'bg-sky-500',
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
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);
  const color = categoryColors[category];

  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
        <span>{category}</span>
        <span>{completed}/{total}</span>
      </div>
      <div className="w-full h-2.5 rounded-full border border-slate-200 bg-slate-100 overflow-hidden">
        <div className={`h-full rounded-full transition-all duration-700 ease-out ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <span className="text-[10px] text-slate-400 font-mono">{pct}%</span>
    </div>
  );
};
