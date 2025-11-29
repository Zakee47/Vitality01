# HealthAI - Personal Health Agent App

## Overview
HealthAI is a mobile-first personal health companion app built with React Native/Expo. It helps users track fitness, nutrition, and sleep while providing an AI-powered health coach for personalized advice using OpenAI's GPT-4o-mini model.

## Project Structure
```
├── app/                    # Expo Router screens
│   ├── (tabs)/            # Main tab navigation
│   │   ├── index.tsx      # Home dashboard
│   │   ├── nutrition.tsx  # Food tracking
│   │   ├── fitness.tsx    # Workout tracking
│   │   └── chat.tsx       # AI health coach (OpenAI powered)
│   ├── onboarding/        # Onboarding flow
│   │   ├── index.tsx      # Welcome screen
│   │   ├── name.tsx       # Name input
│   │   ├── goals.tsx      # Goal selection
│   │   ├── focus.tsx      # Focus areas
│   │   └── complete.tsx   # Completion
│   └── _layout.tsx        # Root layout with mobile container
├── components/
│   ├── health/            # Health-specific components
│   │   ├── CircularProgress.tsx
│   │   ├── MetricCard.tsx
│   │   ├── Button.tsx
│   │   ├── GoalCard.tsx
│   │   ├── NutritionRing.tsx
│   │   ├── FoodCard.tsx
│   │   ├── ChatBubble.tsx
│   │   └── ProgressBar.tsx
│   └── HapticTab.tsx      # Tab bar with haptic feedback
├── server/
│   └── index.js           # Express API server for OpenAI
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
5. **AI Health Coach**: Chat interface powered by OpenAI GPT-4o-mini for personalized health advice

## Mobile Optimization
- App is constrained to 430px max width on web to simulate mobile viewport
- Touch targets are minimum 44x44 pixels for iOS HIG compliance
- Haptic feedback on native platforms for tab navigation
- Optimized tab bar styling for mobile devices

## Running the App
```bash
npm run dev
```
This runs both the Express API server (port 3001) and the Expo web app (port 5000).

## Environment Variables
- `OPENAI_API_KEY`: Required for AI chat functionality (stored as secret)

## Tech Stack
- React Native with Expo
- Expo Router for navigation
- Express.js for API server
- OpenAI GPT-4o-mini for AI chat
- React Native SVG for charts
- Zustand for state management
- AsyncStorage for persistence
- TypeScript for type safety

## Key Dependencies
- expo-router: File-based routing
- react-native-svg: Charts and progress rings
- @expo/vector-icons: Icon library
- react-native-reanimated: Animations
- openai: OpenAI API client
- express: API server
- zustand: State management
- expo-haptics: Haptic feedback

## Recent Updates
- Added mobile container wrapper for web to constrain viewport to mobile width
- Optimized tab bar with proper touch targets and haptic feedback
- Cleaned up unused routes and improved console warnings
