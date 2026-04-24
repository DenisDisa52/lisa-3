import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useAppStore, GoalType, LevelType, EquipmentType, StateType } from '../store/useAppStore';
import { generateWorkout, FALLBACK_EXERCISES } from '../utils/generator';

export function GeneratorScreen({ navigation }: { navigation: any }) {
  const {
    exercises,
    isLoadingExercises,
    fetchExercises,
    goal,
    level,
    timeMinutes,
    equipment,
    state,
    setGoal,
    setLevel,
    setTimeMinutes,
    setEquipment,
    setState,
    setCurrentWorkout,
    getRecentExerciseIds,
  } = useAppStore();

  const [isGenerating, setIsGenerating] = useState(false);

  // Fetch exercises on mount
  React.useEffect(() => {
    if (exercises.length === 0) {
      fetchExercises();
    }
  }, []);

  const handleGenerate = () => {
    setIsGenerating(true);
    
    // Use fetched exercises or fallback
    const exerciseData = exercises.length > 0 ? exercises : FALLBACK_EXERCISES;
    
    // Get recent exercise IDs to avoid repetition
    const recentIds = getRecentExerciseIds(3);
    
    try {
      const workout = generateWorkout({
        goal,
        level,
        timeMinutes,
        equipment,
        state,
        exercises: exerciseData,
        recentExerciseIds: recentIds,
      });
      
      setCurrentWorkout(workout);
      navigation.navigate('ActiveWorkout', { workout });
    } catch (error) {
      Alert.alert('Error', 'Failed to generate workout. Please try again.');
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const getGoalLabel = (g: GoalType) => {
    switch (g) {
      case 'weight_loss': return 'Weight Loss 🔥';
      case 'muscle': return 'Build Muscle 💪';
      case 'tone': return 'Tone & Define ✨';
    }
  };

  const getLevelLabel = (l: LevelType) => {
    switch (l) {
      case 'beginner': return 'Beginner 🌱';
      case 'intermediate': return 'Intermediate 🌿';
      case 'advanced': return 'Advanced 🌳';
    }
  };

  const getEquipmentLabel = (e: EquipmentType) => {
    switch (e) {
      case 'none': return 'No Equipment 🏠';
      case 'dumbbells': return 'Dumbbells 🏋️';
      case 'gym': return 'Full Gym 🏢';
    }
  };

  const getStateLabel = (s: StateType) => {
    switch (s) {
      case 'energetic': return 'Energetic ⚡';
      case 'tired': return 'Tired 😴';
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Trainix</Text>
        <Text style={styles.subtitle}>Your Smart Workout Generator</Text>
      </View>

      {/* Loading Indicator */}
      {isLoadingExercises && exercises.length === 0 && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#6C63FF" />
          <Text style={styles.loadingText}>Loading exercises...</Text>
        </View>
      )}

      {/* Using fallback indicator */}
      {exercises.length === 0 && !isLoadingExercises && (
        <View style={styles.fallbackContainer}>
          <Text style={styles.fallbackText}>📦 Using offline mode with default exercises</Text>
        </View>
      )}

      {/* Goal Selection */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>What's your goal?</Text>
        <View style={styles.optionsRow}>
          {(['weight_loss', 'muscle', 'tone'] as GoalType[]).map((g) => (
            <TouchableOpacity
              key={g}
              style={[styles.optionButton, goal === g && styles.optionButtonActive]}
              onPress={() => setGoal(g)}
            >
              <Text style={[styles.optionText, goal === g && styles.optionTextActive]}>
                {getGoalLabel(g)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Level Selection */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Fitness Level</Text>
        <View style={styles.optionsRow}>
          {(['beginner', 'intermediate', 'advanced'] as LevelType[]).map((l) => (
            <TouchableOpacity
              key={l}
              style={[styles.optionButton, level === l && styles.optionButtonActive]}
              onPress={() => setLevel(l)}
            >
              <Text style={[styles.optionText, level === l && styles.optionTextActive]}>
                {getLevelLabel(l)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Time Selection */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Workout Duration: {timeMinutes} minutes</Text>
        {/* Mobile-friendly time buttons */}
        <View style={styles.timeButtons}>
          {[10, 20, 30, 45, 60].map((t) => (
            <TouchableOpacity
              key={t}
              style={[styles.timeButton, timeMinutes === t && styles.timeButtonActive]}
              onPress={() => setTimeMinutes(t)}
            >
              <Text style={[styles.timeButtonText, timeMinutes === t && styles.timeButtonTextActive]}>
                {t}m
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Equipment Selection */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Available Equipment</Text>
        <View style={styles.optionsRow}>
          {(['none', 'dumbbells', 'gym'] as EquipmentType[]).map((e) => (
            <TouchableOpacity
              key={e}
              style={[styles.optionButton, equipment === e && styles.optionButtonActive]}
              onPress={() => setEquipment(e)}
            >
              <Text style={[styles.optionText, equipment === e && styles.optionTextActive]}>
                {getEquipmentLabel(e)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Energy State Selection */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>How are you feeling?</Text>
        <View style={styles.optionsRow}>
          {(['energetic', 'tired'] as StateType[]).map((s) => (
            <TouchableOpacity
              key={s}
              style={[styles.optionButton, state === s && styles.optionButtonActive]}
              onPress={() => setState(s)}
            >
              <Text style={[styles.optionText, state === s && styles.optionTextActive]}>
                {getStateLabel(s)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Generate Button */}
      <View style={styles.generateSection}>
        <TouchableOpacity
          style={[styles.generateButton, isGenerating && styles.generateButtonDisabled]}
          onPress={handleGenerate}
          disabled={isGenerating}
        >
          {isGenerating ? (
            <ActivityIndicator size="large" color="#FFFFFF" />
          ) : (
            <>
              <Text style={styles.generateButtonText}>⚡ Generate Workout</Text>
              <Text style={styles.generateSubtext}>
                {timeMinutes} min • {getLevelLabel(level)} • {getEquipmentLabel(equipment)}
              </Text>
            </>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          {exercises.length > 0 ? `${exercises.length} exercises loaded` : 'Offline mode active'}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#6C63FF',
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginTop: 8,
  },
  loadingContainer: {
    padding: 20,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    color: '#666',
  },
  fallbackContainer: {
    marginHorizontal: 16,
    marginTop: 16,
    padding: 12,
    backgroundColor: '#FFF3E0',
    borderRadius: 8,
    alignItems: 'center',
  },
  fallbackText: {
    color: '#FF9800',
    fontSize: 14,
  },
  section: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  optionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  optionButton: {
    flex: 1,
    minWidth: '30%',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionButtonActive: {
    backgroundColor: '#6C63FF',
    borderColor: '#6C63FF',
  },
  optionText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  optionTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  sliderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sliderLabel: {
    fontSize: 12,
    color: '#999',
    width: 50,
  },
  timeButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
  },
  timeButtonActive: {
    backgroundColor: '#6C63FF',
  },
  timeButtonText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  timeButtonTextActive: {
    color: '#FFFFFF',
  },
  generateSection: {
    padding: 20,
  },
  generateButton: {
    backgroundColor: '#6C63FF',
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 30,
    alignItems: 'center',
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  generateButtonDisabled: {
    opacity: 0.7,
  },
  generateButtonText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
  generateSubtext: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
    marginTop: 4,
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    color: '#999',
    fontSize: 12,
  },
});
