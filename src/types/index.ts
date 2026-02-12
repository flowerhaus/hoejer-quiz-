export type ProfileType =
  | 'theory'      // Teori/struktur
  | 'practical'   // Praksis
  | 'creative'    // Kreativitet
  | 'community'   // Fællesskab
  | 'independent' // Selvstændighed
  | 'flexible';   // Fleksibilitet

export interface Answer {
  id: string;
  text: string;
  profiles: ProfileType[];
}

export interface Question {
  id: number;
  question: string;
  answers: Answer[];
}

export interface Profile {
  id: string;
  name: string;
  emoji: string;
  types: ProfileType[];
  tagline: string;
  description: string[];
  strengths: string;
  growth: string;
  schoolFit: string[];
  cta: string;
}

export interface UserData {
  name: string;
  age: string;
  email: string;
}

export interface QuizResult {
  id?: number;
  created_at?: string;
  name: string;
  age: string;
  email: string;
  answers: Record<number, string>;
  scores: Record<ProfileType, number>;
  profile_id: string;
  profile_name: string;
}
