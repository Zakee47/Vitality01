export interface UserProfile {
  name: string;
  goals: HealthGoal[];
  focusAreas: FocusArea[];
  agentTone: 'gentle' | 'direct';
  onboardingCompleted: boolean;
}

export type HealthGoal = 'better_sleep' | 'improved_wellbeing' | 'lasting_fitness';
export type FocusArea = 'sleep' | 'fitness' | 'stress';

export interface HealthMetrics {
  strain: number;
  recovery: number;
  sleep: number;
  stressLevel: number;
  heartRate: number;
  hrv: number;
  spo2: number;
  temperature: number;
  respiratoryRate: number;
  sleepHours: number;
  energyLevel: number;
}

export interface WorkoutEntry {
  id: string;
  type: string;
  duration: number;
  calories: number;
  distance?: number;
  timestamp: Date;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: Date;
}

export interface SleepStage {
  time: string;
  stage: 'awake' | 'light' | 'deep' | 'rem';
}

export interface SleepData {
  date: Date;
  totalSleep: number;
  timeInBed: number;
  sleepQuality: number;
  bedTime: string;
  wakeTime: string;
  asleepAfter: number;
  regularity: number;
  snoreTime: number;
  wakeUpMood: 'great' | 'ok' | 'bad';
  stages: SleepStage[];
  heartRateAvg: number;
  heartRateMin: number;
}
