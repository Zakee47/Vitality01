export interface UserProfile {
  name: string;
  goals: HealthGoal[];
  focusAreas: FocusArea[];
  agentTone: 'gentle' | 'direct';
  onboardingCompleted: boolean;
}

export type HealthGoal = 'better_sleep' | 'improved_wellbeing' | 'lasting_fitness';
export type FocusArea = 'sleep' | 'nutrition' | 'fitness' | 'stress';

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

export interface FoodEntry {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  nutritionScore: number;
  timestamp: Date;
  imageUri?: string;
}

export interface NutritionGoals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sugar: number;
}

export interface DailyNutrition {
  consumed: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  goals: NutritionGoals;
  foods: FoodEntry[];
  waterMl: number;
  waterGoal: number;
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
