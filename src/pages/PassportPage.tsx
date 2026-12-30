import { useExplorer } from '@/context/ExplorerContext';
import { useNavigate } from 'react-router-dom';
import { translations } from '@/data/translations';
import type { Language } from '@/types';
import { Navbar, OfflineBanner, Footer } from '@/components/layout/Navbar';
import { DigitalPassportCard } from '@/components/passport/DigitalPassportCard';
import { CategoryProgress } from '@/components/passport/CategoryProgress';
import { StampBadge } from '@/components/passport/StampBadge';
import { ArrowLeft, Fingerprint, Stamp } from 'lucide-react';
import { CardSurface } from '@/components/reactbits/CardSurface';

const t = (lang: Language, key: string) => translations[lang][key as keyof (typeof translations)['id']];

export const PassportPage = () => {
  const { language, user, missions, totalPoints, totalStamps, categoryProgress, isMissionCompleted } = useExplorer();
  const navigate = useNavigate();

  if (!user?.name.trim()) {
    return (
      <div className="yen-home flex min-h-screen flex-col bg-[#09090b] text-slate-100">
        <OfflineBanner />
        <Navbar />
        <main className="yen-page-main flex flex-1 items-center justify-center px-4 pb-12 pt-28">
          <CardSurface className="w-full max-w-xl p-8 text-center sm:p-10" minHeight={280}>
            <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[.04] text-zinc-300">
              <Fingerprint className="h-7 w-7" strokeWidth={1.5} />
            </div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[.2em] text-amber-400">{t(language, 'passportTitle')}</p>
            <h1 className="text-2xl font-bold text-slate-100">{t(language, 'passportNoProfileTitle')}</h1>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-400">{t(language, 'passportNoProfileDescription')}</p>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="mt-7 inline-flex items-center gap-2 rounded-xl border border-zinc-600 bg-zinc-800 px-4 py-2.5 text-sm font-semibold text-zinc-100 transition hover:bg-zinc-700"
            >
              <ArrowLeft className="h-4 w-4" />
              {t(language, 'passportNoProfileAction')}
            </button>
          </CardSurface>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <OfflineBanner />
      <Navbar />
      <main className="yen-page-main max-w-5xl mx-auto px-4 py-8">
        <div className="yen-page-intro flex flex-col md:flex-row md:items-start justify-between gap-4 mb-8">
          <div>
            <h1 className="yen-page-title font-bold text-slate-900">{t(language, 'passportTitle')}</h1>
            <p className="yen-page-subtitle text-slate-600">{t(language, 'passportSubtitle')}</p>
          </div>
        </div>

        <DigitalPassportCard
          profile={{
            name: user.name,
            school: user.school,
            cityCountry: user.cityCountry,
            passportNumber: user.passportNumber,
            joinedAt: user.joinedAt,
          }}
          totalPoints={totalPoints}
          totalStamps={totalStamps}
        />

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {categoryProgress.map((cp) => (
            <CategoryProgress key={cp.category} category={cp.category} completed={cp.completed} total={cp.total} />
          ))}
        </div>

        <div className="mb-8">
          <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Stamp className="w-5 h-5 text-amber-600" />
            {t(language, 'passportStampCollection')}
          </h2>
          <p className="text-xs text-slate-500 mb-3">
            {t(language, 'passportLocked')} = <span className="font-mono">{t(language, 'passportGrayscale')}</span> |
            {t(language, 'passportUnlocked')} = <span className="font-mono">{t(language, 'passportColor')}</span>
          </p>
          <div className="grid sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {missions.map((m) => {
              const done = isMissionCompleted(m.id);
              return (
                <StampBadge
                  key={m.id}
                  stamp={m.stamp}
                  unlocked={done}
                  date={user.completedMissions.find((r) => r.missionId === m.id)?.completedAt}
                  language={language}
                />
              );
            })}
          </div>
          {missions.length === 0 && (
            <p className="text-slate-500 text-center mt-6">{t(language, 'passportNoStamps')}</p>
          )}
        </div>
      </main>

      <footer className="mt-12 border-t border-slate-200 bg-white">
        <Footer />
      </footer>
    </div>
  );
};
