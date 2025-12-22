Vitality V0 - AI-Powered Health Coaching Platform
Latest Update: November 2025 - Integrated Vitality UI with On-Device AI Health Coaching System

🎯 Project Overview
Vitalis V0 is a comprehensive health and wellness mobile application featuring an advanced on-device AI system powered by Liquid AI's LFM2-VL-450M vision-language model. The platform provides personalized health coaching through specialized AI agents, all running locally on your device for maximum privacy and performance.

✨ Key Features
🤖 Multi-Agent AI Health Coaching
Six Specialized AI Agents - All powered by a single 450MB local LLM:

🎯 Orchestrator - Intelligent query routing to appropriate specialists
🥗 Nutrition Coach - Personalized meal planning, dietary advice, and nutrition analysis
💪 Fitness Trainer - Custom workout programming, exercise coaching, and form guidance
😴 Sleep Coach - Sleep optimization, insomnia management, and bedtime routines
💊 Medication Manager - Medication tracking, interaction checking, and adherence support
❤️ Heart Health Coach - Cardiovascular monitoring and heart-healthy lifestyle guidance
🔬 Advanced AI Capabilities
Vision-Language Model (VLM) - Upload images for AI analysis (meals, exercise form, medications, health metrics)
Real-time Streaming - Token-by-token response generation with live performance metrics
Health Context Integration - AI uses your complete health data for truly personalized advice
Conversation Persistence - All chats saved with full context across sessions
Performance Monitoring - Live tokens/second tracking (typically 10-20 tok/s on modern devices)
📊 Comprehensive Health Tracking
31-Day Sleep History - Detailed sleep stages, quality scores, regularity metrics
Workout Logging - Activity tracking with calories, duration, distance, and type
Health Metrics Dashboard - Strain, recovery, HRV, SpO2, temperature, respiratory rate
User Profiles - Goals, focus areas, preferences, and personalized settings
🏗️ Technical Architecture
Technology Stack
Frontend:  React Native + Expo SDK 53
Language:  TypeScript
AI Model:  Liquid AI LFM2-VL-450M (450MB)
SDK:       Cactus React Native v1.2.0
State:     Custom React Hooks + Health Store
Navigation: Expo Router (file-based)
UI:        Nothing Design System + Vitality UI
Platform:  Android (arm64-v8a)
Project Structure
Vitalis V0/
├── apps/
│   └── mobile/                 # React Native mobile app
│       ├── src/
│       │   ├── agents/         # AI agent prompts & tools
│       │   ├── services/       # LLM integration service
│       │   ├── components/     # Reusable UI components
│       │   ├── stores/         # State management
│       │   ├── types/          # TypeScript definitions
│       │   ├── screens/        # Screen components
│       │   └── app/
│       │       └── (tabs)/     # Tab-based navigation
│       │           ├── index.jsx          # Dashboard
│       │           ├── nutrition.tsx      # Nutrition coach
│       │           ├── fitness.tsx        # Fitness trainer
│       │           ├── sleep.tsx          # Sleep coach
│       │           ├── medication.tsx     # Medication manager
│       │           ├── health-coach.tsx   # Heart health
│       │           ├── agents.jsx         # All agents view
│       │           ├── insights.jsx       # Health insights
│       │           └── profile.jsx        # User profile
│       └── android/            # Native Android code
└── README.md                   # This file
🚀 Getting Started
Prerequisites
Node.js 18+
npm or yarn
Android Studio (for development)
Physical Android device with arm64-v8a architecture OR
Android emulator with arm64-v8a system image
Important: x86/x86_64 emulators are NOT supported due to Cactus SDK requirements.

Installation
# Clone the repository
git clone https://github.com/Spottybadrabbit/Vitalis.git
cd Vitalis/apps/mobile

# Install dependencies
npm install

# Generate native Android code
npx expo prebuild --clean

# Run on Android device
npm run android

# Or build APK manually
cd android && ./gradlew assembleDebug
First Launch
Launch app on your Android device
Download AI Model - One-time download (~450MB)
Complete Onboarding - Set health goals and preferences
Start Chatting - Tap any agent tab and ask questions!
📱 Usage Examples
Nutrition Coach (🥗)
"Create a meal plan for weight loss"
"Analyze this meal" + upload photo
"How many calories should I eat based on my activity level?"
Fitness Trainer (💪)
"Design a beginner workout plan"
"Check my squat form" + upload photo
"Suggest a workout based on my recovery score"
Sleep Coach (😴)
"Why is my sleep quality declining?"
"Create a bedtime routine for me"
"Analyze my sleep patterns over the past week"
Medication Manager (💊)
"Create a medication schedule"
"What is this pill?" + upload photo
"Check for drug interactions between my medications"
Heart Health Coach (❤️)
"Should I be concerned about my HRV?"
"How to lower blood pressure naturally?"
"Analyze my cardiovascular trends"
🔧 Configuration
Model Settings
Located in apps/mobile/src/services/cactusService.ts:

this.cactusLM = new CactusLM({
  model: 'lfm2-vl-450m',  // Vision-Language Model
  temperature: 0.7,        // Creativity (0.0-1.0)
  maxTokens: 2048,         // Max response length
});
Architecture Support
Supported: arm64-v8a only

Configured in apps/mobile/android/gradle.properties:

reactNativeArchitectures=arm64-v8a
Theme Customization
Modify apps/mobile/src/components/ThemeProvider.jsx:

const colors = {
  light: {
    accent: "#FF7C5D",      // Primary accent color
    background: "#FFFFFF",
    text: "#2F2F2F",
    // ... more colors
  },
  dark: { /* dark theme */ }
}
📊 Health Data
Included Mock Data
The app comes pre-loaded with realistic health data for testing:

31 days of sleep data - Realistic sleep stages, quality scores, regularity metrics
31 days of workout history - Various exercise types with metrics
Health metrics - Strain, recovery, HRV, SpO2, temperature, etc.
Data Types
See apps/mobile/src/types/health.ts for complete TypeScript definitions:

UserProfile - User information, goals, preferences
HealthMetrics - Vitals and health scores
WorkoutEntry - Exercise session data
SleepData - Detailed sleep tracking with stages
ChatMessage - Conversation messages with optional images
🧪 Testing
Device Requirements
✅ Supported:

Physical Android devices with arm64-v8a CPU
Android emulators with arm64-v8a system images
❌ Not Supported:

x86 or x86_64 emulators (Cactus SDK limitation)
Test Checklist
 App launches successfully
 Model downloads without errors (~450MB)
 All 8 navigation tabs visible and functional
 Each agent responds with specialized knowledge
 Streaming responses display smoothly
 Image upload and VLM processing works
 Tokens/second metrics display correctly
 Dark/light mode switching works
 Conversations persist across app restarts
Sample Context-Aware Test
1. Open Nutrition tab
   Ask: "Create a meal plan based on my activity level"
   Expected: Analyzes your workout data, provides personalized plan

2. Open Fitness tab
   Ask: "Design workout based on my recovery score: 77"
   Expected: Checks recovery metrics, suggests appropriate intensity

3. Open Sleep tab
   Ask: "Why has my sleep quality been declining?"
   Expected: Analyzes 31-day sleep history, identifies patterns

4. Open Medication tab
   Ask: "Help me create a medication schedule"
   Expected: Provides structured guidance with timing

5. Open Heart Health tab
   Ask: "Should I be concerned about my HRV of 74.4?"
   Expected: Evaluates HRV trends, provides recommendations
🐛 Troubleshooting
Common Issues
Model Won't Download

Check internet connection
Ensure ~1GB free storage space
Restart app and try again
App Crashes on Launch

Verify android/gradle.properties has only arm64-v8a
Use physical device or arm64-v8a emulator
Run: cd android && ./gradlew clean
Poor Performance (<5 tokens/sec)

Close background apps
Let device cool down (thermal throttling)
Verify model is fully downloaded
Check device specs (modern phones: 10-20 tok/s)
VLM Not Processing Images

Verify model name is lfm2-vl-450m (not lfm2-450m)
Check camera/storage permissions
Ensure image file path is valid
📝 Development
Adding New Agent Types
Add agent to src/agents/prompts.ts:
export const MY_AGENT_PROMPT = `You are [Agent Name]...`;
Define tools in src/agents/tools.ts

Create tab in src/app/(tabs)/my-agent.tsx:

import { AgentChat } from '../../components/AgentChat';
export default function MyAgentScreen() {
  return <AgentChat agentType="my-agent" agentName="My Agent" agentIcon="🎨" />;
}
Update _layout.jsx with new tab
Customizing Agent Behavior
Edit system prompts in src/agents/prompts.ts to modify:

Agent personality and tone
Expertise areas
Safety guardrails
Response style
🔐 Privacy & Security
On-Device AI
✅ All AI runs locally - No cloud processing
✅ Model stored on device - Fully offline capable
✅ Privacy-first - Your health data never leaves your device
✅ No external API calls - Complete data sovereignty
Safety Features
All agents include:

Medical disclaimers and limitations
Emergency situation detection
Professional referral recommendations
Age-appropriate guidance
Evidence-based advice only
📚 Documentation
Mobile App README - Detailed mobile app documentation
Health Coach Implementation - LLM integration guide
Vitality Integration - UI integration details
Build Fixes - Android build troubleshooting
🚀 Recent Updates
November 2025 - Major Integration Release
New Features:

✅ Integrated Vitality UI with Nothing Design System
✅ Added 4 specialized agent tabs (Nutrition, Fitness, Sleep, Medication)
✅ Implemented unified AgentChat component
✅ Added comprehensive health store with 31 days of mock data
✅ Vision-language model support for image analysis
✅ Real-time performance metrics (tokens/second)
✅ Complete TypeScript type system
✅ Dark/light theme support
Technical Improvements:

✅ Single LLM powers all agents (memory efficient)
✅ Health context integration for personalized responses
✅ Streaming responses with token tracking
✅ Conversation persistence
✅ arm64-v8a optimization
🤝 Contributing
This is a private project. For inquiries:

Open GitHub issues for bugs
Submit pull requests with detailed descriptions
Follow existing code style and conventions
📄 License
[Add license information]

🙏 Credits
AI Model: Liquid AI LFM2-VL-450M
SDK: Cactus React Native
Framework: Expo / React Native
Design: Nothing UI + Vitality UI
Inspiration: Vitality01 by Zakee47
📞 Support
For issues or questions:

📋 GitHub Issues
📖 Check documentation in apps/mobile/
🔧 Review troubleshooting guides
Repository: https://github.com/Spottybadrabbit/Vitalis Version: 1.0.0 Platform: Android (arm64-v8a) AI Model: Liquid AI LFM2-VL-450M (450MB) Last Updated: November 2025

Built with ❤️ for comprehensive, private, AI-powered health coaching





# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
