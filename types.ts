
export interface EmotionData {
  emotion: string;
  value: number;
}

export interface PersonalityTrait {
  trait: string;
  score: number;
  description: string;
}

export interface AnalysisResult {
  emotions: EmotionData[];
  stressScore: number;
  confidenceScore: number;
  traits: PersonalityTrait[];
  funnySummary: string;
  viralTagline: string;
}

export enum AppState {
  LANDING = 'LANDING',
  ANALYZING = 'ANALYZING',
  RESULTS = 'RESULTS'
}
