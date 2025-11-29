import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, Modal, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CircularProgress, MetricCard, Button } from '@/components/health';
import { useHealthStore } from '@/stores/healthStore';
import { HealthColors } from '@/constants/Colors';

const workoutTypes = [
  { id: 'run', name: 'Running', icon: 'walk-outline', color: '#22C55E' },
  { id: 'strength', name: 'Strength', icon: 'barbell-outline', color: '#F59E0B' },
  { id: 'yoga', name: 'Yoga', icon: 'body-outline', color: '#8B5CF6' },
  { id: 'cycling', name: 'Cycling', icon: 'bicycle-outline', color: '#3B82F6' },
  { id: 'swimming', name: 'Swimming', icon: 'water-outline', color: '#06B6D4' },
  { id: 'hiit', name: 'HIIT', icon: 'flash-outline', color: '#EF4444' },
];

export default function FitnessScreen() {
  const { metrics, workouts, addWorkout } = useHealthStore();
  const [showAddWorkout, setShowAddWorkout] = useState(false);
  const [selectedType, setSelectedType] = useState('');
  const [duration, setDuration] = useState('');
  const [calories, setCalories] = useState('');

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  const weeklyGoal = 150;
  const weeklyMinutes = workouts.reduce((acc, w) => acc + w.duration, 0);
  const weeklyProgress = Math.min((weeklyMinutes / weeklyGoal) * 100, 100);

  const handleAddWorkout = () => {
    if (selectedType && duration) {
      const workoutType = workoutTypes.find(w => w.id === selectedType);
      addWorkout({
        type: workoutType?.name || selectedType,
        duration: parseInt(duration) || 0,
        calories: parseInt(calories) || Math.round((parseInt(duration) || 0) * 8),
      });
      setSelectedType('');
      setDuration('');
      setCalories('');
      setShowAddWorkout(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Fitness</Text>
            <Text style={styles.headerDate}>{today}</Text>
          </View>
          <TouchableOpacity style={styles.calendarButton}>
            <Ionicons name="calendar-outline" size={24} color="#1a1a1a" />
          </TouchableOpacity>
        </View>

        <View style={styles.overviewCard}>
          <View style={styles.overviewHeader}>
            <Text style={styles.overviewTitle}>Weekly Activity</Text>
            <Text style={styles.overviewGoal}>{weeklyMinutes}/{weeklyGoal} min</Text>
          </View>
          <View style={styles.overviewContent}>
            <CircularProgress
              value={weeklyProgress}
              size={140}
              strokeWidth={12}
              color={HealthColors.success}
              showValue={true}
            />
            <View style={styles.overviewStats}>
              <View style={styles.overviewStat}>
                <Ionicons name="flame-outline" size={20} color={HealthColors.strain} />
                <Text style={styles.overviewStatValue}>{workouts.reduce((acc, w) => acc + w.calories, 0)}</Text>
                <Text style={styles.overviewStatLabel}>Calories</Text>
              </View>
              <View style={styles.overviewStat}>
                <Ionicons name="fitness-outline" size={20} color={HealthColors.success} />
                <Text style={styles.overviewStatValue}>{workouts.length}</Text>
                <Text style={styles.overviewStatLabel}>Workouts</Text>
              </View>
              <View style={styles.overviewStat}>
                <Ionicons name="time-outline" size={20} color={HealthColors.info} />
                <Text style={styles.overviewStatValue}>{weeklyMinutes}</Text>
                <Text style={styles.overviewStatLabel}>Minutes</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Start</Text>
          <View style={styles.workoutGrid}>
            {workoutTypes.map((workout) => (
              <TouchableOpacity
                key={workout.id}
                style={styles.workoutTypeCard}
                onPress={() => {
                  setSelectedType(workout.id);
                  setShowAddWorkout(true);
                }}
              >
                <View style={[styles.workoutIcon, { backgroundColor: `${workout.color}15` }]}>
                  <Ionicons name={workout.icon as any} size={24} color={workout.color} />
                </View>
                <Text style={styles.workoutTypeName}>{workout.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Health Vitals</Text>
          <View style={styles.vitalsGrid}>
            <MetricCard
              title="Heart Rate"
              value={metrics.heartRate}
              unit="bpm"
              status="normal"
              icon="heart-outline"
              color={HealthColors.heart}
              trend="stable"
            />
            <MetricCard
              title="HRV"
              value={metrics.hrv}
              unit="ms"
              status="normal"
              icon="analytics-outline"
              color={HealthColors.info}
              trend="up"
            />
          </View>
          <View style={[styles.vitalsGrid, { marginTop: 12 }]}>
            <MetricCard
              title="VO2 Max"
              value={42.5}
              unit="ml/kg/min"
              status="normal"
              icon="speedometer-outline"
              color={HealthColors.success}
            />
            <MetricCard
              title="Active Energy"
              value={485}
              unit="kcal"
              icon="flame-outline"
              color={HealthColors.strain}
            />
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Workouts</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          {workouts.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="fitness-outline" size={48} color="#D1D5DB" />
              <Text style={styles.emptyText}>No workouts yet</Text>
              <Text style={styles.emptySubtext}>Start your first workout to see it here</Text>
            </View>
          ) : (
            workouts.slice(-5).reverse().map((workout) => (
              <View key={workout.id} style={styles.workoutCard}>
                <View style={styles.workoutCardIcon}>
                  <Ionicons name="fitness-outline" size={24} color={HealthColors.success} />
                </View>
                <View style={styles.workoutCardContent}>
                  <Text style={styles.workoutCardTitle}>{workout.type}</Text>
                  <Text style={styles.workoutCardMeta}>
                    {workout.duration} min • {workout.calories} kcal
                    {workout.distance ? ` • ${workout.distance} km` : ''}
                  </Text>
                </View>
                <Text style={styles.workoutCardTime}>
                  {new Date(workout.timestamp).toLocaleTimeString('en-US', {
                    hour: 'numeric',
                    minute: '2-digit',
                    hour12: true,
                  })}
                </Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>

      <TouchableOpacity 
        style={styles.fab}
        onPress={() => setShowAddWorkout(true)}
      >
        <Ionicons name="add" size={28} color="#FFFFFF" />
      </TouchableOpacity>

      <Modal
        visible={showAddWorkout}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowAddWorkout(false)}
      >
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.modalOverlay}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Log Workout</Text>
              <TouchableOpacity onPress={() => setShowAddWorkout(false)}>
                <Ionicons name="close" size={24} color="#1a1a1a" />
              </TouchableOpacity>
            </View>
            
            <Text style={styles.inputLabel}>Workout Type</Text>
            <View style={styles.typeGrid}>
              {workoutTypes.map((type) => (
                <TouchableOpacity
                  key={type.id}
                  style={[
                    styles.typeButton,
                    selectedType === type.id && { borderColor: type.color, backgroundColor: `${type.color}10` }
                  ]}
                  onPress={() => setSelectedType(type.id)}
                >
                  <Ionicons name={type.icon as any} size={20} color={type.color} />
                  <Text style={styles.typeButtonText}>{type.name}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <TextInput
              style={styles.input}
              placeholder="Duration (minutes)"
              value={duration}
              onChangeText={setDuration}
              keyboardType="numeric"
            />
            <TextInput
              style={styles.input}
              placeholder="Calories burned (optional)"
              value={calories}
              onChangeText={setCalories}
              keyboardType="numeric"
            />
            
            <Button
              title="Log Workout"
              onPress={handleAddWorkout}
              disabled={!selectedType || !duration}
            />
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  headerDate: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  calendarButton: {
    padding: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
  },
  overviewCard: {
    margin: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  overviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  overviewTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  overviewGoal: {
    fontSize: 14,
    color: '#6B7280',
  },
  overviewContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  overviewStats: {
    flex: 1,
    marginLeft: 24,
    gap: 16,
  },
  overviewStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  overviewStatValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  overviewStatLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  seeAll: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: '500',
  },
  workoutGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  workoutTypeCard: {
    width: '31%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  workoutIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  workoutTypeName: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1a1a1a',
  },
  vitalsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  emptyState: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
    marginTop: 12,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 4,
  },
  workoutCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  workoutCardIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#DCFCE7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  workoutCardContent: {
    flex: 1,
    marginLeft: 12,
  },
  workoutCardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  workoutCardMeta: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  workoutCardTime: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  fab: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#1a1a1a',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
    marginBottom: 12,
  },
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  typeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 6,
  },
  typeButtonText: {
    fontSize: 13,
    color: '#1a1a1a',
    fontWeight: '500',
  },
  input: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 12,
  },
});
