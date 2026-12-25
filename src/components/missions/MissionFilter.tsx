import { useState } from 'react';
import { useExplorer } from '@/context/ExplorerContext';
import { translations } from '@/data/translations';
import type { Language } from '@/types';

const t = (lang: Language, key: string) => translations[lang][key as keyof (typeof translations)['id']];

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
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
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
