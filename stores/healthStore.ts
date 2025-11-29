import { useState, useCallback } from 'react';
import { 
  UserProfile, 
  HealthMetrics, 
  WorkoutEntry,
  ChatMessage,
  ChatSession,
  HealthGoal,
  FocusArea,
  SleepData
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

const defaultSleepData: SleepData[] = [
  {
    date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
    totalSleep: 6.5,
    timeInBed: 7.8,
    sleepQuality: 72,
    bedTime: '11:30 PM',
    wakeTime: '7:18 AM',
    asleepAfter: 12,
    regularity: 45,
    snoreTime: 32,
    wakeUpMood: 'ok',
    stages: [
      { time: '11:30', stage: 'awake' },
      { time: '11:45', stage: 'light' },
      { time: '12:15', stage: 'deep' },
      { time: '1:30', stage: 'deep' },
      { time: '2:15', stage: 'light' },
      { time: '2:45', stage: 'rem' },
      { time: '3:30', stage: 'light' },
      { time: '4:00', stage: 'deep' },
      { time: '5:00', stage: 'light' },
      { time: '5:30', stage: 'rem' },
      { time: '6:15', stage: 'light' },
      { time: '6:45', stage: 'awake' },
      { time: '7:00', stage: 'light' },
      { time: '7:18', stage: 'awake' },
    ],
    heartRateAvg: 62,
    heartRateMin: 52,
  },
  {
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    totalSleep: 7.2,
    timeInBed: 8.0,
    sleepQuality: 78,
    bedTime: '10:45 PM',
    wakeTime: '6:45 AM',
    asleepAfter: 8,
    regularity: 52,
    snoreTime: 28,
    wakeUpMood: 'great',
    stages: [
      { time: '10:45', stage: 'awake' },
      { time: '10:55', stage: 'light' },
      { time: '11:30', stage: 'deep' },
      { time: '12:45', stage: 'deep' },
      { time: '1:30', stage: 'light' },
      { time: '2:00', stage: 'rem' },
      { time: '2:45', stage: 'light' },
      { time: '3:15', stage: 'deep' },
      { time: '4:30', stage: 'light' },
      { time: '5:00', stage: 'rem' },
      { time: '5:45', stage: 'light' },
      { time: '6:15', stage: 'awake' },
      { time: '6:30', stage: 'light' },
      { time: '6:45', stage: 'awake' },
    ],
    heartRateAvg: 58,
    heartRateMin: 49,
  },
  {
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    totalSleep: 5.8,
    timeInBed: 6.5,
    sleepQuality: 65,
    bedTime: '12:15 AM',
    wakeTime: '6:45 AM',
    asleepAfter: 15,
    regularity: 38,
    snoreTime: 45,
    wakeUpMood: 'bad',
    stages: [
      { time: '12:15', stage: 'awake' },
      { time: '12:30', stage: 'light' },
      { time: '1:00', stage: 'light' },
      { time: '1:30', stage: 'deep' },
      { time: '2:30', stage: 'light' },
      { time: '3:00', stage: 'awake' },
      { time: '3:15', stage: 'light' },
      { time: '3:45', stage: 'rem' },
      { time: '4:15', stage: 'light' },
      { time: '4:45', stage: 'deep' },
      { time: '5:30', stage: 'light' },
      { time: '6:00', stage: 'awake' },
      { time: '6:20', stage: 'light' },
      { time: '6:45', stage: 'awake' },
    ],
    heartRateAvg: 65,
    heartRateMin: 54,
  },
  {
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    totalSleep: 6.8,
    timeInBed: 7.5,
    sleepQuality: 74,
    bedTime: '11:00 PM',
    wakeTime: '6:30 AM',
    asleepAfter: 10,
    regularity: 48,
    snoreTime: 35,
    wakeUpMood: 'ok',
    stages: [
      { time: '11:00', stage: 'awake' },
      { time: '11:12', stage: 'light' },
      { time: '11:45', stage: 'deep' },
      { time: '1:00', stage: 'deep' },
      { time: '1:45', stage: 'light' },
      { time: '2:15', stage: 'rem' },
      { time: '3:00', stage: 'light' },
      { time: '3:30', stage: 'deep' },
      { time: '4:30', stage: 'light' },
      { time: '5:00', stage: 'rem' },
      { time: '5:30', stage: 'light' },
      { time: '6:00', stage: 'awake' },
      { time: '6:15', stage: 'light' },
      { time: '6:30', stage: 'awake' },
    ],
    heartRateAvg: 60,
    heartRateMin: 50,
  },
  {
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    totalSleep: 7.5,
    timeInBed: 8.2,
    sleepQuality: 82,
    bedTime: '10:30 PM',
    wakeTime: '6:42 AM',
    asleepAfter: 6,
    regularity: 58,
    snoreTime: 22,
    wakeUpMood: 'great',
    stages: [
      { time: '10:30', stage: 'awake' },
      { time: '10:38', stage: 'light' },
      { time: '11:15', stage: 'deep' },
      { time: '12:30', stage: 'deep' },
      { time: '1:15', stage: 'light' },
      { time: '1:45', stage: 'rem' },
      { time: '2:30', stage: 'light' },
      { time: '3:00', stage: 'deep' },
      { time: '4:15', stage: 'light' },
      { time: '4:45', stage: 'rem' },
      { time: '5:30', stage: 'light' },
      { time: '6:00', stage: 'rem' },
      { time: '6:30', stage: 'light' },
      { time: '6:42', stage: 'awake' },
    ],
    heartRateAvg: 56,
    heartRateMin: 48,
  },
  {
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    totalSleep: 4.4,
    timeInBed: 7.9,
    sleepQuality: 42,
    bedTime: '2:05 AM',
    wakeTime: '9:20 AM',
    asleepAfter: 8,
    regularity: 0,
    snoreTime: 49,
    wakeUpMood: 'ok',
    stages: [
      { time: '2:05', stage: 'awake' },
      { time: '2:15', stage: 'light' },
      { time: '2:45', stage: 'deep' },
      { time: '3:30', stage: 'deep' },
      { time: '4:00', stage: 'light' },
      { time: '4:30', stage: 'rem' },
      { time: '5:00', stage: 'light' },
      { time: '5:30', stage: 'awake' },
      { time: '5:45', stage: 'light' },
      { time: '6:15', stage: 'deep' },
      { time: '7:00', stage: 'light' },
      { time: '7:30', stage: 'rem' },
      { time: '8:00', stage: 'light' },
      { time: '8:30', stage: 'awake' },
      { time: '9:00', stage: 'light' },
      { time: '9:20', stage: 'awake' },
    ],
    heartRateAvg: 68,
    heartRateMin: 52,
  },
  {
    date: new Date(),
    totalSleep: 6.2,
    timeInBed: 7.4,
    sleepQuality: 68,
    bedTime: '11:15 PM',
    wakeTime: '6:38 AM',
    asleepAfter: 11,
    regularity: 42,
    snoreTime: 38,
    wakeUpMood: 'ok',
    stages: [
      { time: '11:15', stage: 'awake' },
      { time: '11:30', stage: 'light' },
      { time: '12:00', stage: 'deep' },
      { time: '1:00', stage: 'deep' },
      { time: '2:00', stage: 'light' },
      { time: '2:30', stage: 'rem' },
      { time: '3:00', stage: 'light' },
      { time: '3:30', stage: 'deep' },
      { time: '4:30', stage: 'light' },
      { time: '5:00', stage: 'rem' },
      { time: '5:30', stage: 'light' },
      { time: '6:00', stage: 'awake' },
      { time: '6:15', stage: 'light' },
      { time: '6:38', stage: 'awake' },
    ],
    heartRateAvg: 61,
    heartRateMin: 51,
  },
];

let globalProfile = { ...defaultProfile };
let globalMetrics = { ...defaultMetrics };
let globalWorkouts = [...defaultWorkouts];
let globalSleepData = [...defaultSleepData];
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
    sleepData: globalSleepData,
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
