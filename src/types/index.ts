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
  iconName: string; // Lucide icon identifier
  color: string;
  cityOrigin: string; // e.g., "Jakarta, ID" or "Tokyo, JP"
}

export interface Mission {
  id: string;
  code: string; // e.g., "TECH-01"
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
  completedAt: string; // ISO date string
  reflectionNote?: string;
}

export interface UserProfile {
  passportNumber: string; // e.g., "YEN-2026-8492"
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
  basePoints: number; // Simulated points from other team members
  memberCount: number;
}

export interface DailyPhrase {
  id: string;
  targetLanguage: string; // e.g., "Japanese", "Arabic", "Indonesian", "English"
  flagCode: string; // e.g., "JP", "SA", "ID", "GB", "KR"
  phrase: string;
  phonetic: string;
  speechLang: string; // e.g., "ja-JP", "ar-SA", "id-ID", "en-US", "ko-KR"
  meaning: LocalizedText;
  usageTip: LocalizedText;
}

export interface CategoryProgress {
  category: MissionCategory;
  completed: number;
  total: number;
}
