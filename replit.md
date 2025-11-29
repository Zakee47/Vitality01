# HealthAI - Personal Health Agent App

## Overview
HealthAI is a personal health companion app built with React Native/Expo. It helps users track fitness, nutrition, and sleep while providing an AI-powered health coach for personalized advice.

## Project Structure
```
├── app/                    # Expo Router screens
│   ├── (tabs)/            # Main tab navigation
│   │   ├── index.tsx      # Home dashboard
│   │   ├── nutrition.tsx  # Food tracking
│   │   ├── fitness.tsx    # Workout tracking
│   │   └── chat.tsx       # AI health coach
│   ├── onboarding/        # Onboarding flow
│   │   ├── index.tsx      # Welcome screen
│   │   ├── name.tsx       # Name input
│   │   ├── goals.tsx      # Goal selection
│   │   ├── focus.tsx      # Focus areas
│   │   └── complete.tsx   # Completion
│   └── _layout.tsx        # Root layout
├── components/
│   └── health/            # Health-specific components
│       ├── CircularProgress.tsx
│       ├── MetricCard.tsx
│       ├── Button.tsx
│       ├── GoalCard.tsx
│       ├── NutritionRing.tsx
│       ├── FoodCard.tsx
│       ├── ChatBubble.tsx
│       └── ProgressBar.tsx
├── stores/
│   └── healthStore.ts     # State management
├── types/
│   └── health.ts          # TypeScript types
└── constants/
    └── Colors.ts          # Color palette
```

## Features
1. **Onboarding Flow**: Personalized setup with name, health goals, and focus areas
2. **Home Dashboard**: Overview of health metrics (strain, recovery, sleep, stress, vitals)
3. **Nutrition Tracking**: Log meals, track calories, macros, and water intake
4. **Fitness Tracking**: Log workouts, view health vitals, track weekly activity
5. **AI Health Coach**: Chat interface for health advice and personalized recommendations

## Running the App
```bash
npm run web
```
The app runs on port 5000 for web preview.

## Tech Stack
- React Native with Expo
- Expo Router for navigation
- React Native SVG for charts
- TypeScript for type safety

## Key Dependencies
- expo-router: File-based routing
- react-native-svg: Charts and progress rings
- @expo/vector-icons: Icon library
- react-native-reanimated: Animations
