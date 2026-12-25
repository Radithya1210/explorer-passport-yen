import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useExplorer } from '@/context/ExplorerContext';
import { translations } from '@/data/translations';
import type { Language, Mission } from '@/types';
import { Navbar, OfflineBanner } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Dock } from '@/components/reactbits/Dock';
import { MissionCard } from '@/components/missions/MissionCard';
import { MissionFilter } from '@/components/missions/MissionFilter';
import { ArrowRight } from 'lucide-react';

const t = (lang: Language, key: string) => translations[lang][key as keyof (typeof translations)['id']];

export const MissionsPage = () => {
  const { language, missions, isMissionCompleted } = useExplorer();
  const navigate = useNavigate();

  const [category, setCategory] = useState<string>('All');
  const [difficulty, setDifficulty] = useState<string>('All');
  const [status, setStatus] = useState<string>('All');
  const [search, setSearch] = useState<string>('');

  const filtered = useMemo<Mission[]>(() => {
    return missions.filter((m) => {
      if (category !== 'All' && m.category !== category) return false;
      if (difficulty !== 'All' && m.difficulty !== difficulty) return false;
      const completed = isMissionCompleted(m.id);
      if (status === 'Available' && completed) return false;
      if (status === 'Completed' && !completed) return false;
      const q = search.toLowerCase();
      return (
        m.title.id.toLowerCase().includes(q) ||
        m.title.en.toLowerCase().includes(q) ||
        m.summary.id.toLowerCase().includes(q) ||
        m.summary.en.toLowerCase().includes(q) ||
        m.code.toLowerCase().includes(q)
      );
    });
  }, [missions, category, difficulty, status, search, isMissionCompleted]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <OfflineBanner />
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{t(language, 'missionsTitle')}</h1>
            <p className="text-slate-600">{t(language, 'missionsSubtitle')}</p>
          </div>
          <MissionFilter
            category={category}
            setCategory={setCategory}
            difficulty={difficulty}
            setDifficulty={setDifficulty}
            status={status}
            setStatus={setStatus}
            search={search}
            setSearch={setSearch}
          />
        </div>

        <div className="text-sm text-slate-500 mb-6">
          {filtered.length} {t(language, 'commonStamp')} ditemukan
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-12 text-center text-slate-500">
            <p className="text-sm font-medium mb-2">Tidak ada misi yang cocok</p>
            <p className="text-xs">Coba ubah filter atau kata kunci pencarian.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((m) => (
              <MissionCard key={m.id} mission={m} />
            ))}
          </div>
        )}
      </main>

      <Dock activePath="/missions" />

      <footer className="mt-12 border-t border-slate-200 bg-white">
        <Footer />
      </footer>
    </div>
  );
};
