import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useAppStore } from '../store/useAppStore';

export function HistoryScreen({ navigation }: { navigation: any }) {
  const { workoutHistory } = useAppStore();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getGoalEmoji = (goal: string) => {
    switch (goal) {
      case 'weight_loss': return '🔥';
      case 'muscle': return '💪';
      case 'tone': return '✨';
      default: return '🎯';
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner': return '#4CAF50';
      case 'intermediate': return '#FF9800';
      case 'advanced': return '#F44336';
      default: return '#888';
    }
  };

  if (workoutHistory.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>📝</Text>
        <Text style={styles.emptyTitle}>No Workouts Yet</Text>
        <Text style={styles.emptyText}>
          Generate your first workout to start tracking your fitness journey!
        </Text>
        <TouchableOpacity
          style={styles.generateButton}
          onPress={() => navigation.navigate('Generate')}
        >
          <Text style={styles.generateButtonText}>Generate Workout</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Workout History</Text>
        <Text style={styles.subtitle}>{workoutHistory.length} workouts completed</Text>
      </View>

      {/* Workout List */}
      {workoutHistory.map((workout, index) => (
        <TouchableOpacity
          key={workout.id}
          style={styles.workoutCard}
          onPress={() => {
            // Could navigate to workout details in the future
          }}
        >
          <View style={styles.cardHeader}>
            <View style={styles.dateBadge}>
              <Text style={styles.dateText}>{formatDate(workout.date)}</Text>
            </View>
            <Text style={styles.goalEmoji}>{getGoalEmoji(workout.goal)}</Text>
          </View>

          <View style={styles.cardBody}>
            <View style={styles.infoRow}>
              <View style={[styles.levelBadge, { backgroundColor: getLevelColor(workout.level) }]}>
                <Text style={styles.levelText}>{workout.level}</Text>
              </View>
              <Text style={styles.durationText}>{workout.time_minutes} min</Text>
              <Text style={styles.exercisesText}>{workout.exercises.length} exercises</Text>
            </View>

            <View style={styles.detailsRow}>
              <Text style={styles.detailLabel}>Equipment:</Text>
              <Text style={styles.detailValue}>{workout.equipment}</Text>
            </View>

            <View style={styles.detailsRow}>
              <Text style={styles.detailLabel}>State:</Text>
              <Text style={styles.detailValue}>{workout.state}</Text>
            </View>
          </View>

          {/* Exercise Preview */}
          <View style={styles.exercisePreview}>
            <Text style={styles.previewTitle}>Exercises:</Text>
            <Text style={styles.previewText} numberOfLines={2}>
              {workout.exercises.slice(0, 3).map(we => we.exercise.name).join(', ')}
              {workout.exercises.length > 3 ? ` +${workout.exercises.length - 3} more` : ''}
            </Text>
          </View>
        </TouchableOpacity>
      ))}

      <View style={styles.footer} />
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
    paddingBottom: 24,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  generateButton: {
    backgroundColor: '#6C63FF',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 25,
  },
  generateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  workoutCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  dateBadge: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  dateText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  goalEmoji: {
    fontSize: 24,
  },
  cardBody: {
    padding: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  levelBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginRight: 8,
  },
  levelText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  durationText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginRight: 16,
  },
  exercisesText: {
    fontSize: 13,
    color: '#888',
  },
  detailsRow: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  detailLabel: {
    fontSize: 12,
    color: '#999',
    marginRight: 6,
  },
  detailValue: {
    fontSize: 12,
    color: '#333',
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  exercisePreview: {
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: 12,
  },
  previewTitle: {
    fontSize: 11,
    color: '#999',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  previewText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  footer: {
    height: 20,
  },
});
