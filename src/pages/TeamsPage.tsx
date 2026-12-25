import { useExplorer } from '@/context/ExplorerContext';
import { translations } from '@/data/translations';
import type { Language, Team } from '@/types';
import { Navbar, OfflineBanner } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Dock } from '@/components/reactbits/Dock';
import { CountUp } from '@/components/reactbits/CountUp';
import { Trophy, Users, MapPin, Building, ChevronRight, CheckCircle } from 'lucide-react';

const t = (lang: Language, key: string) => translations[lang][key as keyof (typeof translations)['id']];

export const TeamsPage = () => {
  const { language, teams, userTeam, joinTeam, user } = useExplorer();
  const joinedTeamId = user?.teamId;

  // Sort teams by total points (basePoints + simulated member contribution)
  const sorted = [...teams].sort((a, b) => b.basePoints - a.basePoints);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <OfflineBanner />
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{t(language, 'teamsTitle')}</h1>
            <p className="text-slate-600">{t(language, 'teamsSubtitle')}</p>
          </div>
          {!joinedTeamId ? (
            <button
              className="px-4 py-2 rounded-lg bg-slate-900 text-white font-medium hover:bg-blue-900 transition-colors"
              onClick={() => {}}
              aria-label="Pilih tim"
            >
              {t(language, 'teamsJoinBtn')}
            </button>
          ) : null}
        </div>

        {joinedTeamId && userTeam && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 mb-8 shadow-sm">
            <div className="flex items-start gap-3">
              <Trophy className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-bold text-slate-900">Tim Anda: {userTeam.name}</div>
                <div className="text-xs text-amber-700 font-medium">{userTeam.motto[language]}</div>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {sorted.map((team, idx) => {
            const isJoined = joinedTeamId === team.id;
            const rank = idx + 1;
            return (
              <div
                key={team.id}
                className={`rounded-xl border p-4 bg-white shadow-sm transition-all hover:shadow-md ${
                  isJoined ? 'border-amber-300 bg-amber-50' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      rank === 1 ? 'bg-amber-100 text-amber-700' : rank === 2 ? 'bg-slate-100 text-slate-700' : 'bg-slate-200 text-slate-600'
                    }`}>
                      #{rank}
                    </div>
                    <div>
                      <div className={`font-bold text-slate-900 ${isJoined ? 'text-amber-700' : ''}`}>
                        {team.name}
                      </div>
                      <div className="text-xs text-slate-500 font-mono">{team.countries.join(', ')}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-slate-800">{team.basePoints}</div>
                    <div className="text-xs text-slate-500">{t(language, 'commonPoints')}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Building className="w-3 h-3" />
                  <span className="line-clamp-1">{team.schools.slice(0, 2).join(', ')}</span>
                  <span className="mx-1 text-slate-300">•</span>
                  <Users className="w-3 h-3" />
                  <span>{team.memberCount} {t(language, 'teamsMembers')}</span>
                </div>
                {!isJoined ? (
                  <button
                    onClick={() => joinTeam(team.id)}
                    className="mt-3 px-3 py-1.5 rounded-lg border border-amber-200 bg-amber-50 text-amber-700 text-xs font-semibold hover:bg-amber-100 transition-colors"
                  >
                    {t(language, 'teamsJoinBtn')} <ChevronRight className="w-3 h-3 ml-1" />
                  </button>
                ) : (
                  <span className="mt-3 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-700 text-xs font-semibold">
                    <CheckCircle className="w-3 h-3" /> {t(language, 'teamsJoined')}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {!joinedTeamId && (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center text-slate-500">
            <p className="text-sm font-medium mb-2">{t(language, 'teamsNoTeam')}</p>
            <p className="text-xs mb-4">Pilih salah satu tim lintas sekolah di atas untuk mulai berkontribusi bersama.</p>
          </div>
        )}
      </main>

      <Dock activePath="/teams" />

      <footer className="mt-12 border-t border-slate-200 bg-white">
        <Footer />
      </footer>
    </div>
  );
};
