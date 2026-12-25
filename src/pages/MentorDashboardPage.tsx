import { useState } from 'react';
import { useExplorer } from '@/context/ExplorerContext';
import { translations } from '@/data/translations';
import type { Language, Mission } from '@/types';
import { Navbar, OfflineBanner } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Dock } from '@/components/reactbits/Dock';
import { CountUp } from '@/components/reactbits/CountUp';
import { Users, Stamp, Trophy, Layers, Plus, Mail } from 'lucide-react';

const t = (lang: Language, key: string) => translations[lang][key as keyof (typeof translations)['id']];

export const MentorDashboardPage = () => {
  const { language, user, missions, teams, totalPoints, totalStamps, addMission, categoryProgress } = useExplorer();
  const [newMission, setNewMission] = useState<Partial<Mission> & { category: string; difficulty: string }>({
    titleId: '',
    titleEn: '',
    summaryId: '',
    summaryEn: '',
    category: 'Technology',
    difficulty: 'Easy',
    estimatedMinutes: 30,
    points: 100,
  });
  const [added, setAdded] = useState<string | null>(null);

  const totalMissionsCompleted = user?.completedMissions.length ?? 0;
  const favorite = categoryProgress.reduce((a, b) => (b.completed > a.completed ? b : a), categoryProgress[0]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const mission: Omit<Mission, 'id' | 'code'> = {
      id: '', // filled by context
      code: '', // filled by context
      category: newMission.category as Mission['category'],
      difficulty: newMission.difficulty as Mission['difficulty'],
      estimatedMinutes: newMission.estimatedMinutes,
      points: newMission.points,
      title: { id: newMission.titleId, en: newMission.titleEn },
      summary: { id: newMission.summaryId, en: newMission.summaryEn },
      objective: { id: newMission.titleId, en: newMission.titleEn },
      culturalContext: { id: newMission.titleId, en: newMission.titleEn },
      steps: [{ id: 's1', text: { id: newMission.titleId, en: newMission.titleEn } }],
      stamp: { name: { id: newMission.titleId, en: newMission.titleEn }, iconName: 'Stamp', color: '#D97706', cityOrigin: '-' },
    };
    addMission(mission);
    setAdded(newMission.titleId);
    setNewMission({
      titleId: '',
      titleEn: '',
      summaryId: '',
      summaryEn: '',
      category: 'Technology',
      difficulty: 'Easy',
      estimatedMinutes: 30,
      points: 100,
    });
    setTimeout(() => setAdded(null), 2500);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <OfflineBanner />
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{t(language, 'mentorTitle')}</h1>
            <p className="text-slate-600">{t(language, 'mentorSubtitle')}</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{t(language, 'mentorTotalExplorers')}</div>
            <CountUp end={user ? 1 : 0} className="text-2xl font-bold text-slate-900" />
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{t(language, 'mentorTotalCompleted')}</div>
            <CountUp end={totalMissionsCompleted} className="text-2xl font-bold text-amber-600" />
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{t(language, 'mentorFavoriteCategory')}</div>
            <div className="text-sm font-bold text-slate-900">{favorite.category}</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{t(language, 'mentorActiveTeam')}</div>
            <CountUp end={teams.length} className="text-2xl font-bold text-violet-600" />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Layers className="w-4 h-4 text-slate-700" />
              Distribusi Misi per Kategori
            </h2>
            <div className="space-y-3">
              {categoryProgress.map((cp) => {
                const pct = cp.total === 0 ? 0 : Math.round((cp.completed / cp.total) * 100);
                return (
                  <div key={cp.category} className="flex items-center gap-3">
                    <span className="w-20 text-sm font-medium text-slate-700">{cp.category}</span>
                    <div className="flex-1 h-2 rounded-full border border-slate-200 bg-slate-100 overflow-hidden">
                      <div className={`h-full rounded-full transition-all duration-700 ${cp.category === 'Technology' ? 'bg-sky-500' : cp.category === 'Language' ? 'bg-emerald-500' : 'bg-violet-500'}`} style={{ width: `${pct}%` }} />
                    </div>
                    <span className="w-8 text-xs font-mono text-slate-500">{cp.completed}/{cp.total}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-6">{t(language, 'mentorAddMission')}</h2>
            {added && (
              <div className="mb-4 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium">
                Misi "{added}" berhasil ditambahkan.
              </div>
            )}
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-slate-600">{t(language, 'mentorMissionTitle')} (ID)</label>
                  <input
                    required
                    value={newMission.titleId}
                    onChange={(e) => setNewMission({ ...newMission, titleId: e.target.value })}
                    className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-slate-600">{t(language, 'mentorMissionTitle')} (EN)</label>
                  <input
                    required
                    value={newMission.titleEn}
                    onChange={(e) => setNewMission({ ...newMission, titleEn: e.target.value })}
                    className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-slate-600">{t(language, 'mentorMissionCategory')}</label>
                  <select
                    value={newMission.category}
                    onChange={(e) => setNewMission({ ...newMission, category: e.target.value })}
                    className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                  >
                    <option>Technology</option>
                    <option>Language</option>
                    <option>Leadership</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-slate-600">{t(language, 'mentorMissionDifficulty')}</label>
                  <select
                    value={newMission.difficulty}
                    onChange={(e) => setNewMission({ ...newMission, difficulty: e.target.value })}
                    className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                  >
                    <option>Easy</option>
                    <option>Medium</option>
                    <option>Hard</option>
                  </select>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-slate-600">{t(language, 'mentorMissionPoints')}</label>
                  <input
                    type="number"
                    required
                    value={newMission.points}
                    onChange={(e) => setNewMission({ ...newMission, points: Number(e.target.value) || 0 })}
                    className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-slate-600">{t(language, 'mentorMissionMinutes')}</label>
                  <input
                    type="number"
                    required
                    value={newMission.estimatedMinutes}
                    onChange={(e) => setNewMission({ ...newMission, estimatedMinutes: Number(e.target.value) || 0 })}
                    className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-slate-600">{t(language, 'missionsSearch')}</label>
                <textarea
                  required
                  value={newMission.summaryId}
                  onChange={(e) => setNewMission({ ...newMission, summaryId: e.target.value })}
                  rows={2}
                  className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-slate-900 text-white font-semibold flex items-center justify-center gap-2 hover:bg-blue-900 transition-colors shadow-lg"
              >
                <Plus className="w-4 h-4" /> {t(language, 'mentorMissionBtn')}
              </button>
            </form>
          </div>
        </div>
      </main>

      <Dock activePath="/mentor" />

      <footer className="mt-12 border-t border-slate-200 bg-white">
        <Footer />
      </footer>
    </div>
  );
};
