import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useExplorer } from '@/context/ExplorerContext';
import { translations } from '@/data/translations';
import type { Language } from '@/types';
import {
  ArrowRight, ArrowUpRight, Compass, Globe2, Map, Medal, Sparkles,
  Stamp, Users, BookOpen, ChevronRight,
} from 'lucide-react';
import { BlurText } from '@/components/reactbits/BlurText';
import { Navbar, OfflineBanner, Footer } from '@/components/layout/Navbar';
import { ProfileSetupModal } from '@/components/onboarding/ProfileSetupModal';
import { DailyPhraseWidget } from '@/components/missions/DailyPhraseWidget';

const t = (lang: Language, key: string) => translations[lang][key as keyof (typeof translations)['id']];

const problems = [
  { titleKey: 'homeProblem1', descKey: 'homeProblem1Desc', icon: Compass, number: '01', tone: 'blue' },
  { titleKey: 'homeProblem2', descKey: 'homeProblem2Desc', icon: Globe2, number: '02', tone: 'green' },
  { titleKey: 'homeProblem3', descKey: 'homeProblem3Desc', icon: Stamp, number: '03', tone: 'amber' },
];

export const HomePage = () => {
  const { language, isOnboarded, missions, teams, user, totalPoints, totalStamps } = useExplorer();
  const navigate = useNavigate();
  const [showOnboard, setShowOnboard] = useState(false);
  const featured = missions.slice(0, 3);

  const handleStart = () => {
    if (!isOnboarded) setShowOnboard(true);
    else navigate('/missions');
  };

  return (
    <div className="yen-home min-h-screen bg-[#030712] text-slate-100">
      <OfflineBanner />
      <Navbar />
      <main>
        <section className="yen-hero relative isolate overflow-hidden bg-[#101d33] text-white">
          <div className="yen-hero-grid" aria-hidden="true" />
          <div className="yen-hero-orb yen-hero-orb-one" aria-hidden="true" />
          <div className="yen-hero-orb yen-hero-orb-two" aria-hidden="true" />
          <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 md:min-h-[620px] md:grid-cols-[1.08fr_.92fr] md:py-24">
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.07] px-3.5 py-2 text-[11px] font-bold uppercase tracking-[.16em] text-[#f6c879]">
                <Sparkles className="h-3.5 w-3.5" /> Young Explorers Network
              </div>
              <h1 className="mb-5 max-w-[680px] text-4xl font-bold leading-[1.08] tracking-[-.045em] text-white sm:text-5xl lg:text-[3.65rem]">
                <BlurText>{language === 'id' ? 'Jelajahi dunia. Kembangkan potensimu.' : 'Explore the world. Discover your potential.'}</BlurText>
              </h1>
              <p className="max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
                {t(language, 'homeSubtitle')}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <button onClick={handleStart} className="group inline-flex items-center gap-3 rounded-xl bg-[#f2b84b] px-5 py-3.5 text-sm font-bold text-[#182238] shadow-[0_10px_30px_rgba(242,184,75,.18)] transition hover:-translate-y-0.5 hover:bg-[#ffca68]">
                  {language === 'id' ? 'Mulai petualangan' : 'Start exploring'}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button onClick={() => navigate('/about')} className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3.5 text-sm font-semibold text-white/90 transition hover:border-white/40 hover:bg-white/[.07]">
                  {language === 'id' ? 'Kenali YEN' : 'Discover YEN'} <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/10 pt-6 text-xs font-medium text-slate-400">
                <span className="flex items-center gap-2"><Map className="h-4 w-4 text-[#f2b84b]" /> Explore</span>
                <span className="flex items-center gap-2"><BookOpen className="h-4 w-4 text-[#f2b84b]" /> Learn</span>
                <span className="flex items-center gap-2"><Users className="h-4 w-4 text-[#f2b84b]" /> Contribute</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[500px]">
              <div className="absolute -right-3 -top-5 h-24 w-24 rounded-full border border-[#f2b84b]/25" />
              <div className="absolute -bottom-5 -left-5 h-28 w-28 rounded-full border border-sky-300/20" />
              <div className="relative overflow-hidden rounded-[26px] border border-white/15 bg-[#192a45] p-5 shadow-[0_28px_80px_rgba(0,0,0,.28)] sm:p-6">
                <div className="mb-7 flex items-start justify-between">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[.2em] text-[#f2c36d]">Explorer passport</div>
                    <div className="mt-1 text-xl font-bold text-white">{language === 'id' ? 'Paspor Penjelajah' : 'Explorer Identity'}</div>
                  </div>
                  <div className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[.07] text-[#f2c36d]"><Compass className="h-6 w-6" /></div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#223653] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[10px] uppercase tracking-[.16em] text-slate-400">Explorer</div>
                      <div className="mt-1 text-lg font-bold text-white">{isOnboarded ? user?.name : 'Your next chapter'}</div>
                      <div className="mt-1 text-xs text-slate-400">{isOnboarded ? user?.cityCountry || 'YEN Member' : 'Young Explorers Network'}</div>
                    </div>
                    <div className="grid h-14 w-14 place-items-center rounded-full border border-[#f2b84b]/50 bg-[#f2b84b]/10 text-[#f2c36d]"><Globe2 className="h-7 w-7" /></div>
                  </div>
                  <div className="mt-5 border-t border-white/10 pt-4">
                    <div className="mb-2 flex justify-between text-[10px] font-semibold uppercase tracking-wider text-slate-400"><span>Passport ID</span><span>Global explorer</span></div>
                    <div className="font-mono text-sm tracking-[.12em] text-white">{isOnboarded ? user?.passportNumber : 'YEN — XXXX — 2026'}</div>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  <div className="rounded-xl bg-white/[.06] p-3"><Stamp className="mb-2 h-4 w-4 text-[#f2c36d]" /><div className="text-xl font-bold text-white">{totalStamps}</div><div className="text-[10px] text-slate-400">Stamps</div></div>
                  <div className="rounded-xl bg-white/[.06] p-3"><Medal className="mb-2 h-4 w-4 text-[#f2c36d]" /><div className="text-xl font-bold text-white">{totalPoints}</div><div className="text-[10px] text-slate-400">Points</div></div>
                  <div className="rounded-xl bg-white/[.06] p-3"><Users className="mb-2 h-4 w-4 text-[#f2c36d]" /><div className="text-xl font-bold text-white">{teams.length}</div><div className="text-[10px] text-slate-400">Teams</div></div>
                </div>
                <div className="mt-5 flex items-center justify-between text-xs text-slate-400"><span>Every mission tells a story.</span><span className="flex items-center gap-1 text-[#f2c36d]">YEN <ArrowUpRight className="h-3 w-3" /></span></div>
              </div>
              <div className="absolute -left-7 top-1/2 hidden -translate-y-1/2 items-center gap-2 rounded-xl border border-white/10 bg-[#243955] px-3 py-2 text-xs font-semibold text-white shadow-xl sm:flex"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Keep exploring</div>
            </div>
          </div>
        </section>

        <section className="yen-home-section mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div><div className="mb-2 text-[11px] font-bold uppercase tracking-[.18em] text-amber-700">Why YEN exists</div><h2 className="text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl">{language === 'id' ? 'Belajar melampaui batas.' : 'Learning beyond boundaries.'}</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{language === 'id' ? 'Ruang untuk menemukan peluang, memahami budaya, dan membuat kontribusimu terlihat.' : 'A place to find opportunities, understand cultures, and make your contributions visible.'}</p></div>
            <button onClick={() => navigate('/about')} className="inline-flex items-center gap-1 text-sm font-bold text-sky-300 hover:text-amber-700">{language === 'id' ? 'Tentang YEN' : 'About YEN'} <ChevronRight className="h-4 w-4" /></button>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {problems.map((p) => { const Icon = p.icon; return (
              <article key={p.number} className="group rounded-2xl border border-white/10 bg-white/[.045] p-6 shadow-[0_18px_50px_rgba(0,0,0,.16)] transition duration-200 hover:-translate-y-1 hover:border-sky-400/30 hover:bg-white/[.065]">
                <div className="mb-7 flex items-center justify-between"><div className="grid h-11 w-11 place-items-center rounded-xl bg-sky-400/10 text-sky-300"><Icon className="h-5 w-5" /></div><span className="font-mono text-xs text-slate-300">/{p.number}</span></div>
                <h3 className="mb-2 text-base font-bold text-slate-100">{t(language, p.titleKey)}</h3><p className="text-sm leading-6 text-slate-500">{t(language, p.descKey)}</p>
              </article>
            ); })}
          </div>
        </section>

        <section className="yen-home-widgets mx-auto grid max-w-7xl gap-5 px-5 pb-20 sm:px-8 lg:grid-cols-[1fr_1.05fr]">
          <div className="rounded-2xl border border-white/10 bg-white/[.045] p-5 shadow-[0_18px_50px_rgba(0,0,0,.16)] sm:p-6"><div className="mb-4 flex items-center gap-2"><div className="grid h-9 w-9 place-items-center rounded-lg bg-sky-400/10 text-sky-300"><Globe2 className="h-4 w-4" /></div><h3 className="font-bold text-slate-100">{language === 'id' ? 'Bahasa hari ini' : 'Today’s phrase'}</h3></div><DailyPhraseWidget /></div>
          <div className="rounded-2xl border border-white/10 bg-white/[.045] p-5 shadow-[0_18px_50px_rgba(0,0,0,.16)] sm:p-6">
            <div className="mb-4 flex items-center justify-between"><div className="flex items-center gap-2"><div className="grid h-9 w-9 place-items-center rounded-lg bg-sky-400/10 text-sky-300"><Stamp className="h-4 w-4" /></div><h3 className="font-bold text-slate-100">{t(language, 'homeFeaturedMissions')}</h3></div><button onClick={() => navigate('/missions')} className="text-xs font-bold text-sky-300 hover:text-sky-200">{language === 'id' ? 'Semua misi' : 'All missions'} <ArrowUpRight className="inline h-3.5 w-3.5" /></button></div>
            <div className="space-y-2">{featured.map((m, index) => <button key={m.id} onClick={() => navigate(`/missions/${m.id}`)} className="flex w-full items-center gap-3 rounded-xl border border-transparent p-3 text-left transition hover:border-sky-400/25 hover:bg-white/[.06]"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky-400/10 font-mono text-xs font-bold text-sky-300">0{index + 1}</span><span className="min-w-0 flex-1"><span className="block truncate text-sm font-bold text-slate-100">{m.title[language]}</span><span className="mt-1 block text-xs text-slate-500">{m.stamp.cityOrigin} · {m.points} XP</span></span><ArrowRight className="h-4 w-4 shrink-0 text-slate-400" /></button>)}</div>
          </div>
        </section>
      </main>
      <footer className="border-t border-white/10 bg-[#030712]"><Footer /></footer>
      {showOnboard && <ProfileSetupModal teams={teams} />}
    </div>
  );
};
