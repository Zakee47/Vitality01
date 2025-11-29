# HealthAI - Personal Health Agent App

## Overview
HealthAI is a mobile-first personal health companion app built with React Native/Expo. It helps users track fitness and sleep while providing an AI-powered health coach for personalized advice using OpenAI's GPT-4o-mini model.

## Design System - Nothing Phone Aesthetic
The app uses the Nothing Phone UI design language:
- **Background**: Pure black (#000000)
- **Cards**: Dark gray (#1A1A1A, #242424)
- **Accent**: Red (#FF0000) for highlights, active states, and CTAs
- **Text**: White (#FFFFFF) primary, gray (#8A8A8A) secondary
- **Typography**: Light font weights (300-500), monospace for values
- **Elements**: Dot-matrix patterns, rounded cards, minimal design

### Color Constants (constants/Colors.ts)
```typescript
NothingColors = {
  background: '#000000',
  card: '#1A1A1A',
  accent: '#FF0000',
  text: '#FFFFFF',
  textSecondary: '#8A8A8A',
  border: '#2A2A2A',
}
```

## Project Structure
```
├── app/                    # Expo Router screens
│   ├── (tabs)/            # Main tab navigation
│   │   ├── index.tsx      # Home dashboard
│   │   ├── sleep.tsx      # Sleep monitor with stages chart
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
    └── Colors.ts          # Nothing Phone color palette
```

## Features
1. **Onboarding Flow**: Personalized setup with name, health goals, and focus areas
2. **Home Dashboard**: Overview of health metrics (strain, recovery, sleep, stress, vitals)
3. **Sleep Monitor**: Day-by-day sleep tracking with sleep stages chart, quality score, bed/wake times, regularity, snore detection, and vitals during sleep. Includes calendar navigation for viewing historical data up to 30 days back.
4. **Fitness Tracking**: Log workouts, view health vitals, track weekly activity. Includes calendar navigation for viewing historical workout data with daily and weekly summaries.
5. **AI Health Coach**: Chat interface powered by OpenAI GPT-4o-mini with full access to user's 30-day health history for personalized, data-driven advice. The AI can analyze sleep trends, workout patterns, and provide specific recommendations based on the user's actual metrics.

## Historical Data
- **30 days of mock sleep data**: Realistic variations in sleep duration (5-8.5 hours), quality scores (40-90%), bed/wake times, sleep stages, heart rate vitals
- **30 days of mock workout data**: Varied workout types (Running, Strength, Yoga, Cycling, Swimming, HIIT, etc.), random 0-2 workouts per day, realistic duration and calorie calculations
- **Calendar Navigation**: Both Sleep and Fitness screens have calendar icon buttons that open a date picker modal for browsing historical data. Dates with recorded data are marked with dots.
- **Week-based Day Selector**: Shows 7 days relative to selected date with visual indicators for days with data. Selecting a day from the calendar updates both the week view and selected day.

## AI Health Coach Context
The AI chat feature includes comprehensive health data context for personalized advice:
- **Sleep Analysis**: 7-day and 30-day averages for duration, quality, deep sleep, and REM sleep
- **Sleep Trends**: Identifies if sleep is improving, declining, or stable
- **Best/Worst Nights**: Highlights exceptional and poor sleep nights for pattern recognition
- **Fitness Summary**: Workout counts, total minutes, calories burned, rest days
- **Workout Patterns**: Top workout types, average duration, workouts per week
- **Recent Activity**: Last 5 workouts with type, duration, and calorie data

The AI can answer questions like:
- "How is my sleep quality trending?"
- "Am I getting enough deep sleep?"
- "What days did I sleep best/worst?"
- "How can I improve my workout routine?"
- "Analyze my health data this week"

## Mobile Optimization & Responsive Design
- App is constrained to 430px max width on web to simulate mobile viewport
- Responsive design system using `useResponsive` hook in `/hooks/useResponsive.ts`
- Supports Nothing Phone series dimensions:
  - Nothing Phone (1): 1080x2400, 6.55"
  - Nothing Phone (2/2a): 1080x2412, 6.7"
  - Nothing Phone (3): 1260x2800, 6.67"
- Dynamic scaling based on screen size with moderateScale, horizontalScale, verticalScale
- Responsive typography, spacing, icon sizes, and border radius
- Touch targets are minimum 44x44 pixels for iOS HIG compliance
- Haptic feedback on native platforms for tab navigation
- Dark theme optimized for OLED displays
- Web preview has phone-like rounded corners (40px border radius)

## Running the App
```bash
npm run dev
```
This runs the unified server architecture:
- Express API server on port 5000 (main entry point)
- Expo web app on port 8081 (proxied through Express)
- API routes accessible at `/api/chat` and `/api/health`

The Express server acts as a reverse proxy, serving both the React Native web app and API endpoints on a single port for seamless browser access.

### Mobile Device Testing
- Scan the QR code with Expo Go (Android) or Camera app (iOS)
- Works from any network (not just local WiFi)
- Native mobile apps connect directly to Expo on port 8081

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
- expo-haptics: Haptic feedback

## Recent Updates
- **Fixed AI Coach connectivity**: Unified server architecture with Express proxy serving both API and Expo on port 5000
- **Comprehensive health context**: AI coach now has full access to 30-day sleep and fitness history for personalized advice
- Added Sleep Monitor page with day selector, sleep stages chart, quality metrics, and vitals during sleep
- Complete UI redesign to Nothing Phone aesthetic (dark theme, red accents, minimal design)
- App now focuses on fitness, sleep, and stress management
- Now 4 tabs: Home, Sleep, Fitness, AI Coach
- Updated all components and screens with new color palette
