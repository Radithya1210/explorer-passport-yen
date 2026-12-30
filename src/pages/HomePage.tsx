import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useExplorer } from '@/context/ExplorerContext';
import { translations } from '@/data/translations';
import type { Language } from '@/types';
import {
  ArrowRight, ArrowUpRight, Code2, Compass, Globe2,
  Stamp, Users, ChevronRight, ChevronDown, ChevronUp,
} from 'lucide-react';
import { BlurText } from '@/components/reactbits/BlurText';
import { Navbar, OfflineBanner, Footer } from '@/components/layout/Navbar';
import { DailyPhraseWidget } from '@/components/missions/DailyPhraseWidget';
import { CardSurface } from '@/components/reactbits/CardSurface';
import PixelCard from '@/components/reactbits/PixelCard';
import LineWaves from '@/components/reactbits/LineWaves';
import { MissionCard } from '@/components/missions/MissionCard';
import { ProfileSetupModal } from '@/components/onboarding/ProfileSetupModal';

const t = (lang: Language, key: string) => translations[lang][key as keyof (typeof translations)['id']];

const problems = [
  { titleKey: 'homeProblem1', descKey: 'homeProblem1Desc', icon: Compass, number: '01', tone: 'gray' },
  { titleKey: 'homeProblem2', descKey: 'homeProblem2Desc', icon: Globe2, number: '02', tone: 'green' },
  { titleKey: 'homeProblem3', descKey: 'homeProblem3Desc', icon: Stamp, number: '03', tone: 'amber' },
];

export const HomePage = () => {
  const { language, missions, teams, user, userTeam, joinTeam, isHydrated } = useExplorer();
  const navigate = useNavigate();
  const [showAllMissions, setShowAllMissions] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [setupTeamId, setSetupTeamId] = useState('');
  const featured = missions.slice(0, 3);
  const visibleMissions = showAllMissions ? missions : missions.slice(0, 3);

  useEffect(() => {
    if (isHydrated && !user?.name.trim()) {
      setProfileModalOpen(true);
      setSetupTeamId((current) => current || teams[0]?.id || '');
    }
  }, [isHydrated, user, teams]);

  const handleJoinTeam = (teamId: string) => {
    if (user?.name.trim()) {
      joinTeam(teamId);
      return;
    }

    setSetupTeamId(teamId);
    setProfileModalOpen(true);
  };

  return (
    <div className="yen-home min-h-screen bg-[#030712] text-slate-100">
      <OfflineBanner />
      <Navbar />
      <ProfileSetupModal
        teams={teams}
        open={profileModalOpen}
        initialTeamId={setupTeamId}
        onClose={() => setProfileModalOpen(false)}
      />
      <main>
        <section id="home" className="yen-hero relative isolate overflow-hidden bg-[#111113] text-white">
          <div className="yen-hero-waves" aria-hidden="true">
            <LineWaves
              color1="#ffffff"
              color2="#ffffff"
              color3="#ffffff"
              speed={0.3}
              lineCount={72}
              lineWidth={1.3}
              highlight={1}
              warpIntensity={1}
              rotation={-33}
              enableMouseInteraction={false}
              colorCycleSpeed={1}
              glow={0.6}
              brightness={0.2}
              highlightWidth={1}
              warpScale={1}
              edgeFade={0}
              mouseInfluence={2}
              clickRipple={false}
              intro
              lightMode={false}
              opacity={0.58}
            />
          </div>
          <div className="yen-hero-grid" aria-hidden="true" />
          <div className="yen-hero-orb yen-hero-orb-one" aria-hidden="true" />
          <div className="yen-hero-orb yen-hero-orb-two" aria-hidden="true" />
          <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center px-5 py-20 sm:px-8 md:min-h-[620px] md:py-24">
            <div className="max-w-2xl">
              <h1 className="mb-5 max-w-[680px] text-4xl font-bold leading-[1.08] tracking-[-.045em] text-white sm:text-5xl lg:text-[3.65rem]">
                <BlurText
                  text={t(language, 'homeHeroTitle')}
                  effect="blur"
                  animateBy="words"
                  direction="top"
                  staggerFrom="start"
                  trigger="view"
                  delay={200}
                  stepDuration={0.35}
                  blur={10}
                  distance={50}
                  loop={false}
                  loopDelay={2}
                  focusOnHover={false}
                />
              </h1>
              <p className="max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
                {t(language, 'homeSubtitle')}
              </p>
            </div>

          </div>
        </section>

        <section className="yen-home-section mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div><div className="mb-2 text-[11px] font-bold uppercase tracking-[.18em] text-amber-700">{t(language, 'homeWhyEyebrow')}</div><h2 className="text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl">{t(language, 'homeWhyTitle')}</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{t(language, 'homeWhyDescription')}</p></div>
            <button onClick={() => navigate('/about')} className="inline-flex items-center gap-1 text-sm font-bold text-slate-300 hover:text-white">{t(language, 'homeAboutLink')} <ChevronRight className="h-4 w-4" /></button>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {problems.map((p) => { const Icon = p.icon; return (
              <PixelCard key={p.number} variant="gray" className="group p-6" style={{ width: '100%', height: '100%', minHeight: '13.75rem' }}>
                <div className="relative z-[1] w-full">
                <div className="mb-7 flex items-center justify-between"><div className="grid h-11 w-11 place-items-center rounded-xl bg-slate-400/10 text-slate-300"><Icon className="h-5 w-5" /></div><span className="font-mono text-xs text-slate-300">/{p.number}</span></div>
                <h3 className="mb-2 text-base font-bold text-slate-100">{t(language, p.titleKey)}</h3><p className="text-sm leading-6 text-slate-500">{t(language, p.descKey)}</p>
                </div>
              </PixelCard>
            ); })}
          </div>
        </section>

        <section id="missions" className="yen-home-section mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20">
          <div className="mb-7">
            <p className="mb-2 text-xs font-bold uppercase tracking-[.18em] text-slate-300">{t(language, 'homeExplore')}</p>
            <h2 className="text-3xl font-bold text-slate-100 sm:text-4xl">{t(language, 'missionsTitle')}</h2>
            <p className="mt-2 text-slate-400">{t(language, 'missionsSubtitle')}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-5">
            {visibleMissions.map(mission => <MissionCard key={mission.id} mission={mission} />)}
          </div>
          {missions.length > 3 && (
            <div className="mt-6 text-right">
              <button
                type="button"
                onClick={() => setShowAllMissions(current => !current)}
                aria-expanded={showAllMissions}
                className="inline-flex items-center gap-1 text-sm font-semibold text-slate-300 transition-colors hover:text-white"
              >
                {t(language, showAllMissions ? 'missionsShowLess' : 'missionsShowAll')}
                {showAllMissions ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
            </div>
          )}
        </section>

        <section id="teams" className="yen-home-section mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20">
          <div className="mb-7">
            <p className="mb-2 text-xs font-bold uppercase tracking-[.18em] text-slate-300">{t(language, 'homeContribute')}</p>
            <h2 className="text-3xl font-bold text-slate-100 sm:text-4xl">{t(language, 'teamsTitle')}</h2>
            <p className="mt-2 text-slate-400">{t(language, 'teamsSubtitle')}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {[...teams].sort((a, b) => b.basePoints - a.basePoints).map((team, index) => (
              <CardSurface key={team.id} className="p-5" minHeight={150}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-300">#{index + 1} · {team.countries.join(', ')}</div>
                    <h3 className="text-lg font-bold text-white">{team.name}</h3>
                    <p className="mt-1 text-sm text-slate-400">{team.motto[language]}</p>
                    <p className="mt-3 text-xs text-slate-500">{team.memberCount} {t(language, 'teamsMembers')}</p>
                  </div>
                  <div className="text-right"><div className="text-xl font-bold text-white">{team.basePoints}</div><div className="text-xs text-slate-400">{t(language, 'commonPoints')}</div></div>
                </div>
                {userTeam?.id !== team.id && <button onClick={() => handleJoinTeam(team.id)} className="mt-4 rounded-lg border border-slate-300/20 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-300/10">{t(language, 'teamsJoinBtn')}</button>}
              </CardSurface>
            ))}
          </div>
        </section>

        <section id="about" className="yen-home-section mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20">
          <div className="mb-7">
            <p className="mb-2 text-xs font-bold uppercase tracking-[.18em] text-amber-400">Young Explorers Network</p>
            <h2 className="text-3xl font-bold text-slate-100 sm:text-4xl">{t(language, 'aboutTitle')}</h2>
            <p className="mt-3 max-w-3xl leading-7 text-slate-400">{t(language, 'aboutDesc')}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { title: t(language, 'aboutTech'), desc: t(language, 'aboutTechDesc'), icon: Code2 },
              { title: t(language, 'aboutLang'), desc: t(language, 'aboutLangDesc'), icon: Globe2 },
              { title: t(language, 'aboutLead'), desc: t(language, 'aboutLeadDesc'), icon: Users }
            ].map(item => <CardSurface key={item.title} className="p-6" minHeight={200}>
              <item.icon className="mb-5 h-6 w-6 text-slate-300" />
              <h3 className="mb-2 text-lg font-bold text-white">{item.title}</h3>
              <p className="text-sm leading-6 text-slate-400">{item.desc}</p>
            </CardSurface>)}
          </div>
        </section>

        <section className="yen-home-widgets mx-auto grid max-w-7xl gap-5 px-5 pb-20 sm:px-8 lg:grid-cols-[1fr_1.05fr]">
          <DailyPhraseWidget />
          <CardSurface className="p-5 sm:p-6" minHeight={300} variant="gray">
            <div className="mb-4 flex items-center justify-between"><div className="flex items-center gap-2"><div className="grid h-9 w-9 place-items-center rounded-lg bg-slate-400/10 text-slate-300"><Stamp className="h-4 w-4" /></div><h3 className="font-bold text-slate-100">{t(language, 'homeFeaturedMissions')}</h3></div><button onClick={() => navigate('/missions')} className="text-xs font-bold text-slate-300 hover:text-white">{t(language, 'homeAllMissions')} <ArrowUpRight className="inline h-3.5 w-3.5" /></button></div>
            <div className="space-y-2">{featured.map((m, index) => <button key={m.id} onClick={() => navigate(`/missions/${m.id}`)} className="flex w-full items-center gap-3 rounded-xl border border-transparent p-3 text-left transition hover:border-slate-400/25 hover:bg-white/[.06]"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-400/10 font-mono text-xs font-bold text-slate-300">0{index + 1}</span><span className="min-w-0 flex-1"><span className="block truncate text-sm font-bold text-slate-100">{m.title[language]}</span><span className="mt-1 block text-xs text-slate-500">{m.stamp.cityOrigin} · {m.points} XP</span></span><ArrowRight className="h-4 w-4 shrink-0 text-slate-400" /></button>)}</div>
          </CardSurface>
        </section>
      </main>
      <footer className="border-t border-white/10 bg-[#030712]"><Footer /></footer>
    </div>
  );
};

