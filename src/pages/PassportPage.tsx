import { useExplorer } from '@/context/ExplorerContext';
import { translations } from '@/data/translations';
import type { Language, Mission } from '@/types';
import { Navbar, OfflineBanner } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Dock } from '@/components/reactbits/Dock';
import { CountUp } from '@/components/reactbits/CountUp';
import { DigitalPassportCard } from '@/components/passport/DigitalPassportCard';
import { CategoryProgress } from '@/components/passport/CategoryProgress';
import { StampBadge } from '@/components/passport/StampBadge';
import { Trophy, Stamp, Lock, ArrowRight } from 'lucide-react';

const t = (lang: Language, key: string) => translations[lang][key as keyof (typeof translations)['id']];

export const PassportPage = () => {
  const { language, user, missions, totalPoints, totalStamps, categoryProgress, isMissionCompleted } = useExplorer();

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <OfflineBanner />
        <Navbar />
        <div className="text-center px-4">
          <h2 className="text-lg font-bold text-slate-900">Belum ada profil</h2>
          <p className="text-slate-500 mt-2">Silakan setup profil terlebih dahulu dari halaman Beranda.</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <OfflineBanner />
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{t(language, 'passportTitle')}</h1>
            <p className="text-slate-600">{t(language, 'passportSubtitle')}</p>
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
            {t(language, 'passportLocked')} = <span className="font-mono">grayscale</span> |
            {t(language, 'passportUnlocked')} = <span className="font-mono">berwarna</span>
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

      <Dock activePath="/passport" />

      <footer className="mt-12 border-t border-slate-200 bg-white">
        <Footer />
      </footer>
    </div>
  );
};
