# Trainix - Smart Fitness App

A React Native & Expo mobile application for generating personalized workouts.

## Features

- **Offline-First Architecture**: Works without constant internet connection
- **Smart Workout Generation**: Algorithm considers your goals, fitness level, available time, equipment, and energy state
- **History Tracking**: Keeps track of past workouts to avoid repetition
- **Built-in Timer**: Start/pause/reset timer during workouts
- **Modern UI**: Clean, fitness-themed design

## Tech Stack

- **Framework**: React Native with Expo (managed workflow)
- **Language**: TypeScript
- **Navigation**: React Navigation (Bottom Tabs + Stack)
- **State Management**: Zustand with AsyncStorage persistence
- **Styling**: StyleSheet (standard React Native)

## Project Structure

```
trainix/
├── App.tsx                      # Main app entry with navigation
├── src/
│   ├── api/
│   │   └── config.ts            # API configuration (change IP here!)
│   ├── store/
│   │   └── useAppStore.ts       # Zustand store for state management
│   ├── utils/
│   │   └── generator.ts         # Workout generation algorithm
│   ├── components/
│   │   ├── ExerciseCard.tsx     # Exercise display component
│   │   └── Timer.tsx            # Stopwatch/timer widget
│   └── screens/
│       ├── GeneratorScreen.tsx  # Input form + Generate button
│       ├── ActiveWorkoutScreen.tsx  # Generated routine with timer
│       └── HistoryScreen.tsx    # Past workouts list
├── assets/                       # App icons and images
├── package.json
├── tsconfig.json
├── babel.config.js
└── app.json
```

## Setup Instructions

### 1. Configure API URL

**IMPORTANT**: Update the API base URL in `src/api/config.ts` with your computer's local network IP:

```typescript
// src/api/config.ts
export const API_BASE_URL = 'http://YOUR_IP_ADDRESS:8000/api';
```

To find your IP address:
- **Windows**: Run `ipconfig` in terminal
- **Mac/Linux**: Run `ifconfig` or `ip addr`
- Look for your local network IP (usually starts with 192.168.x.x or 172.x.x.x)

### 2. Install Dependencies

```bash
cd trainix
npm install
```

### 3. Start the Development Server

```bash
npm start
```

Then:
- Press `a` to open on Android emulator
- Press `i` to open on iOS simulator
- Scan QR code with Expo Go app on your physical device

## Workout Generation Algorithm

The algorithm (`src/utils/generator.ts`) follows these steps:

1. **Filter by State**: If user is "Tired", removes all exercises where `is_high_load == true` or `intensity > 7`
2. **Filter by Equipment**: Matches exercises to available equipment
3. **Filter by Level**: Shows appropriate difficulty exercises
4. **Filter History**: Excludes exercises from workouts in the last 3 days
5. **Structure Workout**:
   - **Warm-up**: 2 light/stretching exercises
   - **Main**: Calculates exercises based on time (4 mins per exercise)
   - **Cool-down**: 1-2 stretching exercises

## User Parameters

- **Goal**: Weight Loss / Build Muscle / Tone & Define
- **Level**: Beginner / Intermediate / Advanced
- **Time**: 10-60 minutes
- **Equipment**: No Equipment / Dumbbells / Full Gym
- **State**: Energetic / Tired

## Offline Mode

If the backend API is unavailable, the app automatically falls back to built-in default exercises. All generated workouts and history are stored locally using AsyncStorage.

## Backend API

The app expects a FastAPI backend at the configured URL with endpoint:
- `GET /api/exercises` - Returns array of Exercise objects

Exercise object structure:
```typescript
{
  id: string;
  name: string;
  description: string;
  category: string;
  equipment: 'none' | 'dumbbells' | 'gym' | 'barbell' | 'kettlebell' | 'resistance_band';
  level: 'beginner' | 'intermediate' | 'advanced';
  intensity: number; // 1-10
  is_high_load: boolean;
  duration_seconds: number;
  is_warmup: boolean;
  is_cooldown: boolean;
  image_url?: string;
}
```

## Academic Demonstration Notes

This project demonstrates:
- ✅ Clean TypeScript code with proper typing
- ✅ Offline-first architecture with local caching
- ✅ State management with Zustand + persistence
- ✅ React Navigation (tabs + stack)
- ✅ Custom algorithm implementation
- ✅ Modern, native-looking UI
- ✅ Fully functional out-of-the-box (with fallback data)
