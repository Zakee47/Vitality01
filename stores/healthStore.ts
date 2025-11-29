import { useState, useCallback } from 'react';
import { 
  UserProfile, 
  HealthMetrics, 
  WorkoutEntry,
  ChatMessage,
  ChatSession,
  HealthGoal,
  FocusArea,
  SleepData,
  SleepStage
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

function generateRandomBetween(min: number, max: number, decimals: number = 1): number {
  const value = min + Math.random() * (max - min);
  return Number(value.toFixed(decimals));
}

function generateSleepStages(bedTimeHour: number, totalSleepHours: number): SleepStage[] {
  const stages: SleepStage[] = [];
  const stageTypes: Array<'awake' | 'light' | 'deep' | 'rem'> = ['awake', 'light', 'deep', 'rem'];
  
  let currentHour = bedTimeHour;
  let currentMinute = Math.floor(Math.random() * 30);
  
  stages.push({ time: formatTime(currentHour, currentMinute), stage: 'awake' });
  
  currentMinute += 5 + Math.floor(Math.random() * 15);
  if (currentMinute >= 60) {
    currentHour = (currentHour + 1) % 24;
    currentMinute -= 60;
  }
  
  const numStages = 10 + Math.floor(Math.random() * 6);
  const typicalPattern = ['light', 'deep', 'deep', 'light', 'rem', 'light', 'deep', 'light', 'rem', 'light', 'awake'];
  
  for (let i = 0; i < numStages; i++) {
    const stageIndex = Math.min(i, typicalPattern.length - 1);
    let stage = typicalPattern[stageIndex] as 'awake' | 'light' | 'deep' | 'rem';
    
    if (Math.random() < 0.2) {
      stage = stageTypes[1 + Math.floor(Math.random() * 3)] as 'light' | 'deep' | 'rem';
    }
    
    stages.push({ time: formatTime(currentHour, currentMinute), stage });
    
    const duration = 20 + Math.floor(Math.random() * 50);
    currentMinute += duration;
    while (currentMinute >= 60) {
      currentHour = (currentHour + 1) % 24;
      currentMinute -= 60;
    }
  }
  
  stages.push({ time: formatTime(currentHour, currentMinute), stage: 'awake' });
  
  return stages;
}

function formatTime(hour: number, minute: number): string {
  const h = hour % 24;
  const m = Math.min(Math.max(minute, 0), 59);
  return `${h}:${m.toString().padStart(2, '0')}`;
}

function formatTimeAMPM(hour: number, minute: number): string {
  const h = hour % 24;
  const m = Math.min(Math.max(minute, 0), 59);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const displayHour = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${displayHour}:${m.toString().padStart(2, '0')} ${ampm}`;
}

function generateMockSleepData(): SleepData[] {
  const sleepData: SleepData[] = [];
  const now = new Date();
  
  for (let i = 30; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    date.setHours(0, 0, 0, 0);
    
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    
    const baseBedHour = isWeekend ? 24 : 23;
    const bedHour = baseBedHour + Math.floor(Math.random() * 2) - 1;
    const bedMinute = Math.floor(Math.random() * 60);
    
    const totalSleep = isWeekend 
      ? generateRandomBetween(6.5, 8.5, 1)
      : generateRandomBetween(5.0, 7.5, 1);
    
    const timeInBed = totalSleep + generateRandomBetween(0.3, 1.5, 1);
    
    const wakeHour = Math.floor((bedHour + timeInBed) % 24);
    const wakeMinute = Math.floor((timeInBed % 1) * 60);
    
    const sleepQuality = Math.round(40 + Math.random() * 50);
    const regularity = Math.round(20 + Math.random() * 60);
    const asleepAfter = 5 + Math.floor(Math.random() * 20);
    const snoreTime = Math.floor(Math.random() * 60);
    
    const moods: Array<'great' | 'ok' | 'bad'> = ['great', 'ok', 'bad'];
    const moodIndex = sleepQuality >= 70 ? 0 : sleepQuality >= 50 ? 1 : 2;
    const wakeUpMood = moods[moodIndex + Math.floor(Math.random() * 2) - 1] || moods[moodIndex];
    
    const stages = generateSleepStages(bedHour, totalSleep);
    
    sleepData.push({
      date,
      totalSleep,
      timeInBed,
      sleepQuality,
      bedTime: formatTimeAMPM(bedHour, bedMinute),
      wakeTime: formatTimeAMPM(wakeHour, wakeMinute),
      asleepAfter,
      regularity,
      snoreTime,
      wakeUpMood: wakeUpMood as 'great' | 'ok' | 'bad',
      stages,
      heartRateAvg: Math.round(55 + Math.random() * 15),
      heartRateMin: Math.round(45 + Math.random() * 12),
    });
  }
  
  return sleepData;
}

const workoutTypeOptions = [
  { type: 'Running', icon: 'walk-outline', caloriesPerMin: 10 },
  { type: 'Strength Training', icon: 'barbell-outline', caloriesPerMin: 8 },
  { type: 'Yoga', icon: 'body-outline', caloriesPerMin: 4 },
  { type: 'Cycling', icon: 'bicycle-outline', caloriesPerMin: 9 },
  { type: 'Swimming', icon: 'water-outline', caloriesPerMin: 11 },
  { type: 'HIIT', icon: 'flash-outline', caloriesPerMin: 12 },
  { type: 'Indoor Walk', icon: 'walk-outline', caloriesPerMin: 5 },
  { type: 'Outdoor Run', icon: 'walk-outline', caloriesPerMin: 11 },
  { type: 'Pilates', icon: 'body-outline', caloriesPerMin: 5 },
  { type: 'CrossFit', icon: 'barbell-outline', caloriesPerMin: 13 },
];

function generateMockWorkouts(): WorkoutEntry[] {
  const workouts: WorkoutEntry[] = [];
  const now = new Date();
  
  for (let i = 30; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    const numWorkouts = Math.random() < 0.3 ? 0 : Math.random() < 0.7 ? 1 : 2;
    
    for (let j = 0; j < numWorkouts; j++) {
      const workoutType = workoutTypeOptions[Math.floor(Math.random() * workoutTypeOptions.length)];
      const duration = 15 + Math.floor(Math.random() * 60);
      const calories = Math.round(duration * workoutType.caloriesPerMin * (0.8 + Math.random() * 0.4));
      
      const workoutTime = new Date(date);
      workoutTime.setHours(6 + Math.floor(Math.random() * 14), Math.floor(Math.random() * 60), 0, 0);
      
      const hasDistance = ['Running', 'Cycling', 'Indoor Walk', 'Outdoor Run', 'Swimming'].includes(workoutType.type);
      
      workouts.push({
        id: `${date.getTime()}-${j}`,
        type: workoutType.type,
        duration,
        calories,
        distance: hasDistance ? generateRandomBetween(1.5, 10, 2) : undefined,
        timestamp: workoutTime,
      });
    }
  }
  
  return workouts.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
}

const defaultWorkouts: WorkoutEntry[] = generateMockWorkouts();
const defaultSleepData: SleepData[] = generateMockSleepData();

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
    
    getSleepDataForDate: (date: Date) => {
      return globalSleepData.find(s => {
        const sleepDate = new Date(s.date);
        return sleepDate.toDateString() === date.toDateString();
      });
    },
    
    getWorkoutsForDate: (date: Date) => {
      return globalWorkouts.filter(w => {
        const workoutDate = new Date(w.timestamp);
        return workoutDate.toDateString() === date.toDateString();
      });
    },
    
    getWorkoutsForWeek: (endDate: Date) => {
      const startDate = new Date(endDate);
      startDate.setDate(startDate.getDate() - 6);
      startDate.setHours(0, 0, 0, 0);
      
      const endOfDay = new Date(endDate);
      endOfDay.setHours(23, 59, 59, 999);
      
      return globalWorkouts.filter(w => {
        const workoutDate = new Date(w.timestamp);
        return workoutDate >= startDate && workoutDate <= endOfDay;
      });
    },
    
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
