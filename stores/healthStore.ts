import { useState, useCallback } from 'react';
import { 
  UserProfile, 
  HealthMetrics, 
  WorkoutEntry,
  ChatMessage,
  ChatSession,
  HealthGoal,
  FocusArea
} from '@/types/health';

const defaultProfile: UserProfile = {
  name: '',
  goals: [],
  focusAreas: [],
  agentTone: 'gentle',
  onboardingCompleted: false,
};

const defaultMetrics: HealthMetrics = {
  strain: 38,
  recovery: 77,
  sleep: 67,
  stressLevel: 36,
  heartRate: 53.9,
  hrv: 74.4,
  spo2: 95.6,
  temperature: 34.8,
  respiratoryRate: 15.6,
  sleepHours: 4.7,
  energyLevel: 88,
};

const defaultWorkouts: WorkoutEntry[] = [
  {
    id: '1',
    type: 'Indoor Walk',
    duration: 35,
    calories: 180,
    distance: 3.22,
    timestamp: new Date(),
  }
];

let globalProfile = { ...defaultProfile };
let globalMetrics = { ...defaultMetrics };
let globalWorkouts = [...defaultWorkouts];
let globalChatSessions: ChatSession[] = [];
let globalCurrentChat: ChatMessage[] = [];

const listeners: Set<() => void> = new Set();

const notifyListeners = () => {
  listeners.forEach(listener => listener());
};

export const useHealthStore = () => {
  const [, setUpdate] = useState(0);

  const subscribe = useCallback(() => {
    const listener = () => setUpdate(u => u + 1);
    listeners.add(listener);
    return () => listeners.delete(listener);
  }, []);

  return {
    profile: globalProfile,
    metrics: globalMetrics,
    workouts: globalWorkouts,
    chatSessions: globalChatSessions,
    currentChat: globalCurrentChat,
    
    updateProfile: (updates: Partial<UserProfile>) => {
      globalProfile = { ...globalProfile, ...updates };
      notifyListeners();
    },

    setGoals: (goals: HealthGoal[]) => {
      globalProfile = { ...globalProfile, goals };
      notifyListeners();
    },

    setFocusAreas: (focusAreas: FocusArea[]) => {
      globalProfile = { ...globalProfile, focusAreas };
      notifyListeners();
    },

    completeOnboarding: () => {
      globalProfile = { ...globalProfile, onboardingCompleted: true };
      notifyListeners();
    },

    addWorkout: (workout: Omit<WorkoutEntry, 'id' | 'timestamp'>) => {
      const newWorkout: WorkoutEntry = {
        ...workout,
        id: Date.now().toString(),
        timestamp: new Date(),
      };
      globalWorkouts = [...globalWorkouts, newWorkout];
      notifyListeners();
    },

    addChatMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => {
      const newMessage: ChatMessage = {
        ...message,
        id: Date.now().toString(),
        timestamp: new Date(),
      };
      globalCurrentChat = [...globalCurrentChat, newMessage];
      notifyListeners();
    },

    clearCurrentChat: () => {
      if (globalCurrentChat.length > 0) {
        const session: ChatSession = {
          id: Date.now().toString(),
          title: globalCurrentChat[0]?.content.substring(0, 30) + '...' || 'New Chat',
          messages: [...globalCurrentChat],
          createdAt: new Date(),
        };
        globalChatSessions = [session, ...globalChatSessions];
      }
      globalCurrentChat = [];
      notifyListeners();
    },

    subscribe,
  };
};

export const getHealthContext = () => {
  return {
    name: globalProfile.name,
    goals: globalProfile.goals,
    metrics: globalMetrics,
    recentWorkouts: globalWorkouts.slice(-5),
  };
};
