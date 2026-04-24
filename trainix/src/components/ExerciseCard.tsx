import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Exercise } from '../store/useAppStore';

interface ExerciseCardProps {
  exercise: Exercise;
  sets?: number;
  reps?: number;
  restSeconds?: number;
  index?: number;
}

export function ExerciseCard({ exercise, sets, reps, restSeconds, index }: ExerciseCardProps) {
  const getIntensityColor = (intensity: number) => {
    if (intensity <= 3) return '#4CAF50'; // Green - Low
    if (intensity <= 6) return '#FF9800'; // Orange - Medium
    return '#F44336'; // Red - High
  };

  const getEquipmentIcon = (equipment: string) => {
    switch (equipment) {
      case 'none': return '🏃';
      case 'dumbbells': return '🏋️';
      case 'gym': return '🏢';
      case 'barbell': return '💪';
      default: return '🎯';
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        {index !== undefined && (
          <View style={styles.indexBadge}>
            <Text style={styles.indexText}>{index + 1}</Text>
          </View>
        )}
        <View style={styles.nameContainer}>
          <Text style={styles.name}>{exercise.name}</Text>
          <Text style={styles.category}>{exercise.category}</Text>
        </View>
        <View style={[styles.intensityBadge, { backgroundColor: getIntensityColor(exercise.intensity) }]}>
          <Text style={styles.intensityText}>{exercise.intensity}/10</Text>
        </View>
      </View>
      
      <Text style={styles.description}>{exercise.description}</Text>
      
      <View style={styles.detailsRow}>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Equipment</Text>
          <Text style={styles.detailValue}>{getEquipmentIcon(exercise.equipment)} {exercise.equipment}</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Level</Text>
          <Text style={styles.detailValue}>{exercise.level}</Text>
        </View>
      </View>
      
      {(sets !== undefined || reps !== undefined || restSeconds !== undefined) && (
        <View style={styles.workoutDetails}>
          {sets !== undefined && (
            <View style={styles.workoutStat}>
              <Text style={styles.statLabel}>Sets</Text>
              <Text style={styles.statValue}>{sets}</Text>
            </View>
          )}
          {reps !== undefined && (
            <View style={styles.workoutStat}>
              <Text style={styles.statLabel}>Reps</Text>
              <Text style={styles.statValue}>{reps}</Text>
            </View>
          )}
          {restSeconds !== undefined && (
            <View style={styles.workoutStat}>
              <Text style={styles.statLabel}>Rest</Text>
              <Text style={styles.statValue}>{restSeconds}s</Text>
            </View>
          )}
        </View>
      )}
      
      {exercise.is_warmup && <View style={styles.warmupBadge}><Text style={styles.warmupText}>🔥 Warm-up</Text></View>}
      {exercise.is_cooldown && <View style={styles.cooldownBadge}><Text style={styles.cooldownText}>❄️ Cool-down</Text></View>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  indexBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#6C63FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  indexText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  nameContainer: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  category: {
    fontSize: 12,
    color: '#888',
    textTransform: 'capitalize',
    marginTop: 2,
  },
  intensityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  intensityText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 12,
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
    lineHeight: 20,
  },
  detailsRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  detailItem: {
    marginRight: 20,
  },
  detailLabel: {
    fontSize: 11,
    color: '#999',
    textTransform: 'uppercase',
  },
  detailValue: {
    fontSize: 13,
    color: '#333',
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  workoutDetails: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    paddingTop: 12,
  },
  workoutStat: {
    marginRight: 24,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 11,
    color: '#999',
    textTransform: 'uppercase',
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6C63FF',
  },
  warmupBadge: {
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  warmupText: {
    color: '#FF9800',
    fontSize: 12,
    fontWeight: '600',
  },
  cooldownBadge: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  cooldownText: {
    color: '#2196F3',
    fontSize: 12,
    fontWeight: '600',
  },
});
