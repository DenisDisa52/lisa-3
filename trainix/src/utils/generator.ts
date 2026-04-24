import { Exercise, Workout, WorkoutExercise, GoalType, LevelType, EquipmentType, StateType } from '../store/useAppStore';

interface GenerateWorkoutParams {
  goal: GoalType;
  level: LevelType;
  timeMinutes: number;
  equipment: EquipmentType;
  state: StateType;
  exercises: Exercise[];
  recentExerciseIds: string[];
}

/**
 * Generates a workout based on user parameters using the offline-first algorithm.
 */
export function generateWorkout(params: GenerateWorkoutParams): Workout {
  const { goal, level, timeMinutes, equipment, state, exercises, recentExerciseIds } = params;
  
  // Step 1: Filter by State (if Tired, remove high load/intensity > 7)
  let filteredExercises = exercises.filter(exercise => {
    if (state === 'tired' && (exercise.is_high_load || exercise.intensity > 7)) {
      return false;
    }
    return true;
  });
  
  // Step 2: Filter by Equipment
  const equipmentMap: Record<EquipmentType, string[]> = {
    'none': ['none'],
    'dumbbells': ['none', 'dumbbells'],
    'gym': ['none', 'dumbbells', 'gym', 'barbell', 'kettlebell', 'resistance_band'],
  };
  
  const allowedEquipment = equipmentMap[equipment];
  filteredExercises = filteredExercises.filter(ex => 
    allowedEquipment.includes(ex.equipment)
  );
  
  // Step 3: Filter by Level
  const levelMap: Record<LevelType, string[]> = {
    'beginner': ['beginner'],
    'intermediate': ['beginner', 'intermediate'],
    'advanced': ['beginner', 'intermediate', 'advanced'],
  };
  
  const allowedLevels = levelMap[level];
  filteredExercises = filteredExercises.filter(ex => 
    allowedLevels.includes(ex.level)
  );
  
  // Step 4: Filter History (exclude exercises from last 3 days)
  filteredExercises = filteredExercises.filter(ex => 
    !recentExerciseIds.includes(ex.id)
  );
  
  // Separate exercises by category
  const warmupExercises = filteredExercises.filter(ex => ex.is_warmup);
  const cooldownExercises = filteredExercises.filter(ex => ex.is_cooldown);
  const mainExercises = filteredExercises.filter(ex => !ex.is_warmup && !ex.is_cooldown);
  
  // Helper function to pick random items from array
  const pickRandom = <T>(arr: T[], count: number): T[] => {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  };
  
  // Step 5: Structure the Workout
  
  // Warm-up: Pick 2 light/stretching exercises
  const selectedWarmup = pickRandom(warmupExercises.length >= 2 ? warmupExercises : filteredExercises.filter(e => e.intensity <= 4), 2);
  
  // Main: Calculate how many exercises fit the requested time (assume 4 mins per exercise)
  const mainExerciseCount = Math.floor(timeMinutes / 4);
  const selectedMain = pickRandom(mainExercises, Math.max(1, mainExerciseCount));
  
  // Cool-down: Pick 1-2 stretching exercises
  const selectedCooldown = pickRandom(cooldownExercises.length >= 1 ? cooldownExercises : filteredExercises.filter(e => e.intensity <= 3), 2);
  
  // Build workout exercises with sets/reps based on goal
  const buildWorkoutExercise = (exercise: Exercise, isMain: boolean): WorkoutExercise => {
    let sets = 3;
    let reps = 12;
    let rest_seconds = 60;
    
    switch (goal) {
      case 'weight_loss':
        sets = 3;
        reps = 15;
        rest_seconds = 45;
        break;
      case 'muscle':
        sets = 4;
        reps = 8;
        rest_seconds = 90;
        break;
      case 'tone':
        sets = 3;
        reps = 12;
        rest_seconds = 60;
        break;
    }
    
    // Adjust for warmup/cooldown
    if (!isMain) {
      sets = 1;
      reps = 10;
      rest_seconds = 30;
    }
    
    return {
      exercise,
      sets,
      reps,
      rest_seconds,
    };
  };
  
  const workoutExercises: WorkoutExercise[] = [
    ...selectedWarmup.map(ex => buildWorkoutExercise(ex, false)),
    ...selectedMain.map(ex => buildWorkoutExercise(ex, true)),
    ...selectedCooldown.map(ex => buildWorkoutExercise(ex, false)),
  ];
  
  // Create the workout object
  const workout: Workout = {
    id: Date.now().toString(),
    date: new Date().toISOString(),
    goal,
    level,
    time_minutes: timeMinutes,
    equipment,
    state,
    exercises: workoutExercises,
  };
  
  return workout;
}

/**
 * Fallback exercises when API data is not available or filtered list is empty.
 */
export const FALLBACK_EXERCISES: Exercise[] = [
  {
    id: 'fb_1',
    name: 'Jumping Jacks',
    description: 'Classic cardio warmup exercise',
    category: 'cardio',
    equipment: 'none',
    level: 'beginner',
    intensity: 5,
    is_high_load: false,
    duration_seconds: 60,
    is_warmup: true,
    is_cooldown: false,
  },
  {
    id: 'fb_2',
    name: 'Arm Circles',
    description: 'Shoulder mobility warmup',
    category: 'stretching',
    equipment: 'none',
    level: 'beginner',
    intensity: 2,
    is_high_load: false,
    duration_seconds: 30,
    is_warmup: true,
    is_cooldown: false,
  },
  {
    id: 'fb_3',
    name: 'Bodyweight Squats',
    description: 'Lower body strength exercise',
    category: 'strength',
    equipment: 'none',
    level: 'beginner',
    intensity: 5,
    is_high_load: false,
    duration_seconds: 45,
    is_warmup: false,
    is_cooldown: false,
  },
  {
    id: 'fb_4',
    name: 'Push-ups',
    description: 'Upper body strength exercise',
    category: 'strength',
    equipment: 'none',
    level: 'intermediate',
    intensity: 6,
    is_high_load: false,
    duration_seconds: 45,
    is_warmup: false,
    is_cooldown: false,
  },
  {
    id: 'fb_5',
    name: 'Lunges',
    description: 'Leg strength and balance',
    category: 'strength',
    equipment: 'none',
    level: 'beginner',
    intensity: 5,
    is_high_load: false,
    duration_seconds: 45,
    is_warmup: false,
    is_cooldown: false,
  },
  {
    id: 'fb_6',
    name: 'Plank',
    description: 'Core stability exercise',
    category: 'core',
    equipment: 'none',
    level: 'intermediate',
    intensity: 6,
    is_high_load: false,
    duration_seconds: 60,
    is_warmup: false,
    is_cooldown: false,
  },
  {
    id: 'fb_7',
    name: 'Hamstring Stretch',
    description: 'Lower body stretch',
    category: 'stretching',
    equipment: 'none',
    level: 'beginner',
    intensity: 2,
    is_high_load: false,
    duration_seconds: 30,
    is_warmup: false,
    is_cooldown: true,
  },
  {
    id: 'fb_8',
    name: 'Child\'s Pose',
    description: 'Relaxing stretch for back and shoulders',
    category: 'stretching',
    equipment: 'none',
    level: 'beginner',
    intensity: 1,
    is_high_load: false,
    duration_seconds: 45,
    is_warmup: false,
    is_cooldown: true,
  },
  {
    id: 'fb_9',
    name: 'Dumbbell Rows',
    description: 'Back strengthening exercise',
    category: 'strength',
    equipment: 'dumbbells',
    level: 'intermediate',
    intensity: 6,
    is_high_load: false,
    duration_seconds: 45,
    is_warmup: false,
    is_cooldown: false,
  },
  {
    id: 'fb_10',
    name: 'Dumbbell Shoulder Press',
    description: 'Shoulder strengthening exercise',
    category: 'strength',
    equipment: 'dumbbells',
    level: 'intermediate',
    intensity: 6,
    is_high_load: false,
    duration_seconds: 45,
    is_warmup: false,
    is_cooldown: false,
  },
  {
    id: 'fb_11',
    name: 'Goblet Squats',
    description: 'Leg exercise with dumbbell',
    category: 'strength',
    equipment: 'dumbbells',
    level: 'intermediate',
    intensity: 6,
    is_high_load: false,
    duration_seconds: 45,
    is_warmup: false,
    is_cooldown: false,
  },
  {
    id: 'fb_12',
    name: 'Burpees',
    description: 'Full body high intensity exercise',
    category: 'cardio',
    equipment: 'none',
    level: 'advanced',
    intensity: 9,
    is_high_load: true,
    duration_seconds: 45,
    is_warmup: false,
    is_cooldown: false,
  },
];
