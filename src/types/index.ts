export type Language = 'id' | 'en';

export type MissionCategory = 'Technology' | 'Language' | 'Leadership';

export type DifficultyLevel = 'Easy' | 'Medium' | 'Hard';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface MissionStep {
  id: string;
  text: LocalizedText;
}

export interface MissionStamp {
  name: LocalizedText;
  iconName: string;
  color: string;
  cityOrigin: string;
}

export interface Mission {
  id: string;
  code: string;
  category: MissionCategory;
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  points: number;
  title: LocalizedText;
  summary: LocalizedText;
  objective: LocalizedText;
  culturalContext: LocalizedText;
  steps: MissionStep[];
  stamp: MissionStamp;
}

export interface CompletedMissionRecord {
  missionId: string;
  completedAt: string;
  reflectionNote?: string;
}

export interface UserProfile {
  passportNumber: string;
  name: string;
  school: string;
  cityCountry: string;
  teamId: string;
  joinedAt: string;
  completedMissions: CompletedMissionRecord[];
  learnedPhraseIds: string[];
  bonusPoints: number;
}

export interface Team {
  id: string;
  name: string;
  motto: LocalizedText;
  schools: string[];
  countries: string[];
  basePoints: number;
  memberCount: number;
}

export interface DailyPhrase {
  id: string;
  targetLanguage: string;
  flagCode: string;
  phrase: string;
  phonetic: string;
  speechLang: string;
  meaning: LocalizedText;
  usageTip: LocalizedText;
}

export interface CategoryProgress {
  category: MissionCategory;
  completed: number;
  total: number;
}
