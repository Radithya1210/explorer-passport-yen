import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useExplorer } from '@/context/ExplorerContext';
import { translations } from '@/data/translations';
import type { Language, Mission } from '@/types';
import { Compass, Stamp, Users, Globe, Play, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Squares } from '@/components/reactbits/Squares';
import { BlurText } from '@/components/reactbits/BlurText';
import { Dock } from '@/components/reactbits/Dock';
import { Navbar, OfflineBanner } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProfileSetupModal } from '@/components/onboarding/ProfileSetupModal';
import { DailyPhraseWidget } from '@/components/missions/DailyPhraseWidget';
import { MissionCard } from '@/components/missions/MissionCard';

const t = (lang: Language, key: string) => translations[lang][key as keyof (typeof translations)['id']];

export const HomePage = () => {
  const { language, user, isOnboarded, missions, teams } = useExplorer();
  const navigate = useNavigate();
  const [showOnboard, setShowOnboard] = useState(!isOnboarded);

  const featured = missions.slice(0, 3);

  const handleStart = () => {
    if (!isOnboarded) {
      setShowOnboard(true);
    } else {
      navigate('/missions');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <OfflineBanner />
      <Navbar />
      <main className="relative">
        {/* Hero background */}
        <Squares className="inset-0 pointer-events-none" count={50} size={6} />

        <div className="max-w-5xl mx-auto px-4 py-12 md:py-20 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-semibold mb-4 uppercase tracking-wider">
              {t(language, 'homeQuickSetup')}
            </div>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight mb-6">
              <BlurText children={t(language, 'homeTitle')} className="block" />
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed max-w-xl mx-auto">
              {t(language, 'homeSubtitle')}
            </p>
          </div>

          {/* Problem / Solution cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[
              {
                title: t(language, 'homeProblem1'),
                desc: t(language, 'homeProblem1Desc'),
                icon: Compass,
                color: 'bg-sky-50 text-sky-700 border-sky-200',
              },
              {
                title: t(language, 'homeProblem2'),
                desc: t(language, 'homeProblem2Desc'),
                icon: Globe,
                color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
              },
              {
                title: t(language, 'homeProblem3'),
                desc: t(language, 'homeProblem3Desc'),
                icon: Stamp,
                color: 'bg-violet-50 text-violet-700 border-violet-200',
              },
            ].map((p, i) => (
              <div
                key={i}
                className={`rounded-xl border p-5 bg-white shadow-sm ${p.color}`}
              >
                <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-3 bg-white border border-slate-200">
                  <p.icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">{p.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>

          {/* Daily phrase widget + CTA */}
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <DailyPhraseWidget />
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                <Users className="w-5 h-5 text-amber-600" />
                {t(language, 'homeFeaturedMissions')}
              </h3>
              <div className="space-y-3">
                {featured.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                    onClick={() => navigate(`/missions/${m.id}`)}
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-amber-100 text-amber-600 text-xs font-bold">
                      {m.points}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-slate-900">{m.title[language]}</div>
                      <div className="text-xs text-slate-500">{m.stamp.cityOrigin}</div>
                    </div>
                    <ArrowRight className="w-3 h-3 text-slate-400" />
                  </div>
                ))}
              </div>
              <div className="mt-5">
                <button
                  onClick={handleStart}
                  className="w-full py-3 rounded-xl bg-slate-900 text-white font-semibold flex items-center justify-center gap-2 hover:bg-blue-900 transition-colors shadow-lg"
                >
                  {t(language, 'homeStart')} <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Dock activePath="/" />

      <footer className="mt-16 border-t border-slate-200 bg-white">
        <Footer />
      </footer>

      {showOnboard && <ProfileSetupModal teams={teams} />}
    </div>
  );
};
