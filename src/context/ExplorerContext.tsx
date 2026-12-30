import { createContext, useContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import type {
  Language,
  Mission,
  UserProfile,
  Team,
  DailyPhrase,
  CompletedMissionRecord,
} from '@/types';
import { missions as seedMissions, dailyPhrases as seedPhrases, teams as seedTeams } from '@/data/mockData';

const STORAGE_KEY_USER = 'yen_user_profile';
const STORAGE_KEY_LANG = 'yen_language';
const STORAGE_KEY_MISSIONS = 'yen_missions';
const STORAGE_KEY_TEAMS = 'yen_teams';

const DEFAULT_TEAMS: Team[] = seedTeams;

const generatePassportNumber = (): string => {
  const part = Math.floor(1000 + Math.random() * 9000);
  return `YEN-2026-${part}`;
};

const emptyProfile = (): UserProfile => ({
  passportNumber: generatePassportNumber(),
  name: '',
  school: '',
  cityCountry: '',
  teamId: '',
  joinedAt: new Date().toISOString(),
  completedMissions: [],
  learnedPhraseIds: [],
  bonusPoints: 0,
});

const loadFromStorage = <T,>(key: string, fallback: T | null): T | null => {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
};

interface ExplorerContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  user: UserProfile | null;
  isHydrated: boolean;
  dailyPhrases: DailyPhrase[];
  isOnboarded: boolean;
  setupProfile: (data: Partial<UserProfile> & { teamId: string }) => void;
  missions: Mission[];
  addMission: (mission: Omit<Mission, 'id' | 'code'>) => void;
  togglePhraseLearned: (phraseId: string) => void;
  isPhraseLearned: (phraseId: string) => boolean;
  completeMission: (missionId: string, reflectionNote?: string) => void;
  isMissionCompleted: (missionId: string) => boolean;
  completedMissionRecord: (missionId: string) => CompletedMissionRecord | undefined;
  totalPoints: number;
  totalStamps: number;
  teams: Team[];
  userTeam: Team | undefined;
  joinTeam: (teamId: string) => void;
  categoryProgress: { category: 'Technology' | 'Language' | 'Leadership'; completed: number; total: number }[];
  isOnline: boolean;
}

const ExplorerContext = createContext<ExplorerContextType | undefined>(undefined);

export const ExplorerProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>('en');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [missions, setMissions] = useState<Mission[]>(seedMissions);
  const [dailyPhrases] = useState<DailyPhrase[]>(seedPhrases);
  const [teams, setTeams] = useState<Team[]>(DEFAULT_TEAMS);
  const [isOnline, setIsOnline] = useState<boolean>(typeof navigator !== 'undefined' && navigator.onLine);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const savedLang = loadFromStorage<Language>(STORAGE_KEY_LANG, 'en');
    setLanguageState(savedLang === 'id' || savedLang === 'en' ? savedLang : 'en');

    const savedUser = loadFromStorage<UserProfile>(STORAGE_KEY_USER, null);
    if (savedUser) setUser(savedUser);

    const savedMissions = loadFromStorage<Mission[]>(STORAGE_KEY_MISSIONS, null);
    if (savedMissions) setMissions(savedMissions);

    const savedTeams = loadFromStorage<Team[]>(STORAGE_KEY_TEAMS, null);
    if (savedTeams) setTeams(savedTeams);

    setIsHydrated(true);

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    localStorage.setItem(STORAGE_KEY_LANG, language);
  }, [language, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    if (user) localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEY_USER);
  }, [user, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    localStorage.setItem(STORAGE_KEY_MISSIONS, JSON.stringify(missions));
  }, [missions, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    localStorage.setItem(STORAGE_KEY_TEAMS, JSON.stringify(teams));
  }, [teams, isHydrated]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
  }, []);

  const isOnboarded = !!user && !!user.name;

  const setupProfile = useCallback(
    (data: Partial<UserProfile> & { teamId: string }) => {
      const profile: UserProfile = {
        ...emptyProfile(),
        ...data,
        teamId: data.teamId,
        completedMissions: data.completedMissions ?? [],
        learnedPhraseIds: data.learnedPhraseIds ?? [],
        bonusPoints: data.bonusPoints ?? 0,
        joinedAt: data.joinedAt ?? new Date().toISOString(),
      };
      setUser(profile);
    },
    []
  );

  const isMissionCompleted = useCallback(
    (missionId: string) => !!user?.completedMissions.find((m) => m.missionId === missionId),
    [user]
  );

  const completedMissionRecord = useCallback(
    (missionId: string) => user?.completedMissions.find((m) => m.missionId === missionId),
    [user]
  );

  const totalPoints = useMemo(() => {
    if (!user) return 0;
    const fromMissions = user.completedMissions.reduce((sum, rec) => {
      const m = missions.find((x) => x.id === rec.missionId);
      return sum + (m ? m.points : 0);
    }, 0);
    const fromPhrases = user.learnedPhraseIds.length * 15;
    return fromMissions + fromPhrases + (user.bonusPoints ?? 0);
  }, [user, missions]);

  const totalStamps = useMemo(() => (user ? user.completedMissions.length : 0), [user]);

  const completeMission = useCallback(
    (missionId: string, reflectionNote?: string) => {
      setUser((prev) => {
        if (!prev) return prev;
        if (prev.completedMissions.some((m) => m.missionId === missionId)) return prev;
        const record: CompletedMissionRecord = {
          missionId,
          completedAt: new Date().toISOString(),
          reflectionNote,
        };
        return {
          ...prev,
          completedMissions: [...prev.completedMissions, record],
        };
      });

      const mission = missions.find((m) => m.id === missionId);
      const points = mission ? mission.points : 0;
      setTeams((prev) =>
        prev.map((t) =>
          t.id === (user?.teamId || '')
            ? { ...t, basePoints: t.basePoints + points }
            : t
        )
      );
    },
    [user, missions]
  );

  const togglePhraseLearned = useCallback((phraseId: string) => {
    setUser((prev) => {
      if (!prev) return prev;
      const already = prev.learnedPhraseIds.includes(phraseId);
      return {
        ...prev,
        learnedPhraseIds: already
          ? prev.learnedPhraseIds.filter((id) => id !== phraseId)
          : [...prev.learnedPhraseIds, phraseId],
      };
    });
  }, []);

  const isPhraseLearned = useCallback(
    (phraseId: string) => user?.learnedPhraseIds.includes(phraseId) ?? false,
    [user]
  );

  const addMission = useCallback(
    (mission: Omit<Mission, 'id' | 'code'>) => {
      const id = `CUSTOM-${Date.now()}`;
      const code = `CUSTOM-${id.slice(-4)}`;
      const newMission: Mission = { ...mission, id, code };
      setMissions((prev) => [...prev, newMission]);
    },
    []
  );

  const userTeam = useMemo(() => teams.find((t) => t.id === user?.teamId), [teams, user]);

  const joinTeam = useCallback((teamId: string) => {
    setUser((prev) => {
      if (!prev) return prev;
      return { ...prev, teamId };
    });
  }, []);

  const categoryProgress = useMemo(() => {
    const categories: ('Technology' | 'Language' | 'Leadership')[] = ['Technology', 'Language', 'Leadership'];
    return categories.map((cat) => {
      const total = missions.filter((m) => m.category === cat).length;
      const completed = user?.completedMissions.filter((rec) => {
        const m = missions.find((x) => x.id === rec.missionId);
        return m && m.category === cat;
      }).length ?? 0;
      return { category: cat, completed, total };
    });
  }, [user, missions]);

  const value: ExplorerContextType = {
    language,
    setLanguage,
    user,
    isHydrated,
    dailyPhrases,
    isOnboarded,
    setupProfile,
    missions,
    addMission,
    togglePhraseLearned,
    isPhraseLearned,
    completeMission,
    isMissionCompleted,
    completedMissionRecord,
    totalPoints,
    totalStamps,
    teams,
    userTeam,
    joinTeam,
    categoryProgress,
    isOnline,
  };

  return <ExplorerContext.Provider value={value}>{children}</ExplorerContext.Provider>;
};

export const useExplorer = (): ExplorerContextType => {
  const ctx = useContext(ExplorerContext);
  if (!ctx) throw new Error('useExplorer must be used within ExplorerProvider');
  return ctx;
};
