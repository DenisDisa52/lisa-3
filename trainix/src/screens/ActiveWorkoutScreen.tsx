import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useAppStore, Workout } from '../store/useAppStore';
import { ExerciseCard } from '../components/ExerciseCard';
import { Timer } from '../components/Timer';

interface ActiveWorkoutScreenProps {
  route: {
    params: {
      workout: Workout;
    };
  };
  navigation: any;
}

export function ActiveWorkoutScreen({ route, navigation }: ActiveWorkoutScreenProps) {
  const { workout } = route.params;
  const { setCurrentWorkout, addToHistory } = useAppStore();
  const timerRef = useRef<any>(null);

  const handleFinishWorkout = () => {
    Alert.alert(
      'Finish Workout',
      'Are you sure you want to finish this workout? It will be saved to your history.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Finish',
          onPress: () => {
            // Add to history
            const completedWorkout = {
              ...workout,
              duration_actual_seconds: undefined, // Timer component would set this
            };
            addToHistory(completedWorkout);
            setCurrentWorkout(null);
            navigation.goBack();
          },
        },
      ]
    );
  };

  // Group exercises by section
  const warmupExercises = workout.exercises.filter((_, index) => index < 2);
  const mainExercises = workout.exercises.slice(2, workout.exercises.length - 2);
  const cooldownExercises = workout.exercises.slice(-2);

  return (
    <View style={styles.container}>
      {/* Timer at the top */}
      <Timer />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Workout Info Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Your Workout</Text>
          <View style={styles.infoRow}>
            <View style={styles.infoBadge}>
              <Text style={styles.infoText}>{workout.time_minutes} min</Text>
            </View>
            <View style={[styles.infoBadge, styles.infoBadgeSecondary]}>
              <Text style={styles.infoText}>{workout.level}</Text>
            </View>
            <View style={[styles.infoBadge, styles.infoBadgeSecondary]}>
              <Text style={styles.infoText}>{workout.goal.replace('_', ' ')}</Text>
            </View>
          </View>
        </View>

        {/* Warm-up Section */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>🔥 Warm-up</Text>
          <Text style={styles.sectionSubtext}>Prepare your body for exercise</Text>
          {warmupExercises.map((we, index) => (
            <ExerciseCard
              key={we.exercise.id + index}
              exercise={we.exercise}
              sets={we.sets}
              reps={we.reps}
              restSeconds={we.rest_seconds}
              index={index}
            />
          ))}
        </View>

        {/* Main Workout Section */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>💪 Main Workout</Text>
          <Text style={styles.sectionSubtext}>Let's get to work!</Text>
          {mainExercises.map((we, index) => (
            <ExerciseCard
              key={we.exercise.id + index}
              exercise={we.exercise}
              sets={we.sets}
              reps={we.reps}
              restSeconds={we.rest_seconds}
              index={index + warmupExercises.length}
            />
          ))}
        </View>

        {/* Cool-down Section */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>❄️ Cool-down</Text>
          <Text style={styles.sectionSubtext}>Stretch and recover</Text>
          {cooldownExercises.map((we, index) => (
            <ExerciseCard
              key={we.exercise.id + index}
              exercise={we.exercise}
              sets={we.sets}
              reps={we.reps}
              restSeconds={we.rest_seconds}
              index={index + warmupExercises.length + mainExercises.length}
            />
          ))}
        </View>

        {/* Bottom spacing for fixed button */}
        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Finish Button - Fixed at bottom */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.finishButton} onPress={handleFinishWorkout}>
          <Text style={styles.finishButtonText}>✓ Finish Workout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    gap: 8,
  },
  infoBadge: {
    backgroundColor: '#6C63FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  infoBadgeSecondary: {
    backgroundColor: '#E0E0E0',
  },
  infoText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  section: {
    marginTop: 20,
    paddingHorizontal: 16,
  },
  sectionHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  sectionSubtext: {
    fontSize: 14,
    color: '#888',
    marginBottom: 12,
  },
  bottomSpacer: {
    height: 100,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  finishButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  finishButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
