import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface Exercise {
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

export interface WorkoutExercise {
  exercise: Exercise;
  sets: number;
  reps: number;
  rest_seconds: number;
}

export interface Workout {
  id: string;
  date: string;
  goal: GoalType;
  level: LevelType;
  time_minutes: number;
  equipment: EquipmentType;
  state: StateType;
  exercises: WorkoutExercise[];
  duration_actual_seconds?: number;
}

export type GoalType = 'weight_loss' | 'muscle' | 'tone';
export type LevelType = 'beginner' | 'intermediate' | 'advanced';
export type EquipmentType = 'none' | 'dumbbells' | 'gym';
export type StateType = 'energetic' | 'tired';

interface AppState {
  // Exercises
  exercises: Exercise[];
  isLoadingExercises: boolean;
  error: string | null;
  
  // User Settings
  goal: GoalType;
  level: LevelType;
  timeMinutes: number;
  equipment: EquipmentType;
  state: StateType;
  
  // History
  workoutHistory: Workout[];
  
  // Current Workout
  currentWorkout: Workout | null;
  
  // Actions
  fetchExercises: () => Promise<void>;
  setGoal: (goal: GoalType) => void;
  setLevel: (level: LevelType) => void;
  setTimeMinutes: (time: number) => void;
  setEquipment: (equipment: EquipmentType) => void;
  setState: (state: StateType) => void;
  setCurrentWorkout: (workout: Workout | null) => void;
  addToHistory: (workout: Workout) => void;
  getRecentExerciseIds: (days: number) => string[];
  clearExercises: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial State
      exercises: [],
      isLoadingExercises: false,
      error: null,
      
      // User Settings
      goal: 'weight_loss',
      level: 'beginner',
      timeMinutes: 30,
      equipment: 'none',
      state: 'energetic',
      
      // History
      workoutHistory: [],
      
      // Current Workout
      currentWorkout: null,
      
      // Fetch exercises from API
      fetchExercises: async () => {
        set({ isLoadingExercises: true, error: null });
        try {
          const response = await fetch('http://172.20.10.14:8000/api/exercises');
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          const data = await response.json();
          set({ exercises: data, isLoadingExercises: false });
        } catch (error) {
          console.error('Failed to fetch exercises:', error);
          set({ 
            error: error instanceof Error ? error.message : 'Failed to fetch exercises',
            isLoadingExercises: false 
          });
        }
      },
      
      // Setters for user preferences
      setGoal: (goal) => set({ goal }),
      setLevel: (level) => set({ level }),
      setTimeMinutes: (time) => set({ timeMinutes: time }),
      setEquipment: (equipment) => set({ equipment }),
      setState: (state) => set({ state }),
      
      // Set current workout
      setCurrentWorkout: (workout) => set({ currentWorkout: workout }),
      
      // Add workout to history
      addToHistory: (workout) => {
        const history = get().workoutHistory;
        set({ workoutHistory: [workout, ...history] });
      },
      
      // Get exercise IDs from recent workouts
      getRecentExerciseIds: (days) => {
        const history = get().workoutHistory;
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - days);
        
        const recentWorkouts = history.filter(
          w => new Date(w.date) >= cutoffDate
        );
        
        const exerciseIds = new Set<string>();
        recentWorkouts.forEach(workout => {
          workout.exercises.forEach(we => {
            exerciseIds.add(we.exercise.id);
          });
        });
        
        return Array.from(exerciseIds);
      },
      
      // Clear exercises (for testing/debugging)
      clearExercises: () => set({ exercises: [] }),
    }),
    {
      name: 'trainix-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        exercises: state.exercises,
        workoutHistory: state.workoutHistory,
        goal: state.goal,
        level: state.level,
        timeMinutes: state.timeMinutes,
        equipment: state.equipment,
        state: state.state,
      }),
    }
  )
);
