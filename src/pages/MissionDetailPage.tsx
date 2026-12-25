import { useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useExplorer } from '@/context/ExplorerContext';
import { translations } from '@/data/translations';
import type { Language, Mission } from '@/types';
import { Navbar, OfflineBanner } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Dock } from '@/components/reactbits/Dock';
import { Clock, Stamp, CheckCircle2, MapPin, Trophy, MessageCircle } from 'lucide-react';
import { confetti } from 'canvas-confetti';
import { BlurText } from '@/components/reactbits/BlurText';

const t = (lang: Language, key: string) => translations[lang][key as keyof (typeof translations)['id']];

const difficultyColors: Record<string, string> = {
  Easy: 'bg-emerald-100 text-emerald-700',
  Medium: 'bg-amber-100 text-amber-700',
  Hard: 'bg-rose-100 text-rose-700',
};

export const MissionDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { language, missions, completeMission, isMissionCompleted, totalPoints } = useExplorer();
  const navigate = useNavigate();

  const mission = missions.find((m) => m.id === id);
  const completed = isMissionCompleted(id ?? '');
  const [stepChecked, setStepChecked] = useState<Record<string, boolean>>({});
  const [reflection, setReflection] = useState<string>('');
  const [celebrating, setCelebrating] = useState(false);

  const allStepsChecked = mission
    ? mission.steps.every((s) => !!stepChecked[s.id])
    : false;

  const handleToggleStep = (stepId: string) => {
    setStepChecked((prev) => ({ ...prev, [stepId]: !prev[stepId] }));
  };

  const handleComplete = () => {
    if (!mission) return;
    confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 }, colors: ['#D97706', '#F59E0B', '#FFFFFF'] });
    setCelebrating(true);
    completeMission(mission.id, reflection || undefined);
    setTimeout(() => {
      setCelebrating(false);
      navigate('/passport');
    }, 1400);
  };

  if (!mission) {
    return (
      <div className="min-h-screen bg-slate-50">
        <OfflineBanner />
        <Navbar />
        <main className="max-w-5xl mx-auto px-4 py-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <h2 className="text-lg font-bold text-slate-900">Misi tidak ditemukan</h2>
            <p className="text-slate-500 mt-2">Misi yang Anda cari tidak tersedia.</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const style = difficultyColors[mission.difficulty];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <OfflineBanner />
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-1">
          <a
            onClick={() => navigate('/missions')}
            className="text-sm text-amber-600 hover:underline flex items-center gap-1"
          >
            ← {t(language, 'commonBack')}
          </a>
          <span className="text-xs text-slate-400 font-mono">{mission.code}</span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm mb-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-semibold ${style}`}>
                {mission.difficulty}
              </div>
              <div className="mt-2 flex items-center gap-1 text-sm text-slate-500">
                <Clock className="w-3 h-3" />
                <span>{mission.estimatedMinutes} mnt</span>
                <span className="mx-2 text-slate-300">•</span>
                <Trophy className="w-3 h-3" />
                <span>{mission.points} {t(language, 'commonPoints')}</span>
              </div>
            </div>
            <div className="flex items-end gap-2">
              <Stamp className="w-6 h-6 text-amber-600" />
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                {mission.stamp.name[language]}
              </span>
            </div>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
            <BlurText children={mission.title[language]} className="block" delay={0} duration={0.03} />
          </h1>
          <p className="text-slate-600 leading-relaxed mb-6">{mission.summary[language]}</p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <MessageCircle className="w-3 h-3" /> {t(language, 'missionObjective')}
              </h3>
              <p className="text-sm text-slate-600">{mission.objective[language]}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <MapPin className="w-3 h-3" /> {t(language, 'missionCulturalContext')}
              </h3>
              <p className="text-sm text-slate-600">{mission.culturalContext[language]}</p>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-amber-600" />
              {t(language, 'missionSteps')}
            </h3>
            <div className="space-y-3">
              {mission.steps.map((step) => (
                <div
                  key={step.id}
                  className="flex items-start gap-3 p-3 rounded-lg border border-slate-200 bg-slate-50/50 hover:bg-slate-100 transition-colors cursor-pointer group"
                  onClick={() => handleToggleStep(step.id)}
                >
                  <input
                    type="checkbox"
                    checked={!!stepChecked[step.id]}
                    onChange={() => handleToggleStep(step.id)}
                    className="w-4 h-4 rounded border-slate-300 text-amber-600 focus:ring-amber-500 mt-0.5"
                  />
                  <div className="flex-1">
                    <p className="text-sm text-slate-800 leading-relaxed">{step.text[language]}</p>
                  </div>
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    stepChecked[step.id]
                      ? 'bg-amber-600 text-white'
                      : 'bg-white border border-slate-300 text-slate-400'
                  }`}>
                    {stepChecked[step.id] ? '✓' : ''}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              {t(language, 'missionReflection')}
            </label>
            <textarea
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
              placeholder={t(language, 'missionReflectPlaceholder')}
              rows={3}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none text-sm transition-all"
            />
          </div>

          <div className="pt-6 border-t border-slate-100">
            <button
              onClick={handleComplete}
              disabled={completed || !allStepsChecked}
              className={`w-full py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-lg ${
                completed
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : !allStepsChecked
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-amber-600 text-white hover:bg-amber-700'
              }`}
            >
              {completed ? (
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> {t(language, 'missionStatusCompleted')}
                </span>
              ) : !allStepsChecked ? (
                <span className="flex items-center gap-2">
                  Selesaikan semua langkah terlebih dahulu
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  {t(language, 'missionCompleteBtn')}
                </span>
              )}
            </button>
          </div>
        </div>

        {celebrating && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm" />
            <div className="relative z-10 rounded-2xl border border-amber-300 bg-white p-8 shadow-2xl text-center max-w-md mx-4 animate-in fade-in zoom-in duration-300">
              <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-4 animate-bounce">
                <Stamp className="w-8 h-8 text-amber-600" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                {t(language, 'celebrationStampUnlocked')}
              </h2>
              <p className="text-slate-600 mb-6">{mission.stamp.name[language]}</p>
              <div className="flex items-baseline justify-center gap-1 mb-6">
                <span className="text-3xl font-bold text-amber-600">+{mission.points}</span>
                <span className="text-sm text-slate-500">{t(language, 'commonPoints')}</span>
              </div>
              <p className="text-sm text-slate-500">
                Total poin Anda sekarang: <span className="font-bold text-slate-900">{totalPoints}</span>
              </p>
            </div>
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
