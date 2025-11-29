import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, Modal, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CircularProgress, MetricCard, Button } from '@/components/health';
import { useHealthStore } from '@/stores/healthStore';
import { NothingColors, HealthColors } from '@/constants/Colors';

const workoutTypes = [
  { id: 'run', name: 'Running', icon: 'walk-outline', color: HealthColors.success },
  { id: 'strength', name: 'Strength', icon: 'barbell-outline', color: HealthColors.warning },
  { id: 'yoga', name: 'Yoga', icon: 'body-outline', color: HealthColors.sleep },
  { id: 'cycling', name: 'Cycling', icon: 'bicycle-outline', color: HealthColors.info },
  { id: 'swimming', name: 'Swimming', icon: 'water-outline', color: HealthColors.water },
  { id: 'hiit', name: 'HIIT', icon: 'flash-outline', color: HealthColors.strain },
];

export default function FitnessScreen() {
  const { metrics, workouts, addWorkout } = useHealthStore();
  const [showAddWorkout, setShowAddWorkout] = useState(false);
  const [selectedType, setSelectedType] = useState('');
  const [duration, setDuration] = useState('');
  const [calories, setCalories] = useState('');

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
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
            <Text style={styles.headerDate}>{today.toUpperCase()}</Text>
            <Text style={styles.headerTitle}>Fitness</Text>
          </View>
          <TouchableOpacity style={styles.calendarButton}>
            <Ionicons name="calendar-outline" size={22} color={NothingColors.text} />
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
              size={130}
              strokeWidth={10}
              color={HealthColors.success}
              showValue={true}
            />
            <View style={styles.overviewStats}>
              <View style={styles.overviewStat}>
                <Ionicons name="flame-outline" size={18} color={HealthColors.strain} />
                <Text style={styles.overviewStatValue}>{workouts.reduce((acc, w) => acc + w.calories, 0)}</Text>
                <Text style={styles.overviewStatLabel}>Calories</Text>
              </View>
              <View style={styles.overviewStat}>
                <Ionicons name="fitness-outline" size={18} color={HealthColors.success} />
                <Text style={styles.overviewStatValue}>{workouts.length}</Text>
                <Text style={styles.overviewStatLabel}>Workouts</Text>
              </View>
              <View style={styles.overviewStat}>
                <Ionicons name="time-outline" size={18} color={HealthColors.info} />
                <Text style={styles.overviewStatValue}>{weeklyMinutes}</Text>
                <Text style={styles.overviewStatLabel}>Minutes</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>QUICK START</Text>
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
                <View style={[styles.workoutIcon, { borderColor: workout.color }]}>
                  <Ionicons name={workout.icon as any} size={22} color={workout.color} />
                </View>
                <Text style={styles.workoutTypeName}>{workout.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>HEALTH VITALS</Text>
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
          <View style={[styles.vitalsGrid, { marginTop: 10 }]}>
            <MetricCard
              title="VO2 Max"
              value={42.5}
              unit="ml/kg"
              status="normal"
              icon="speedometer-outline"
              color={HealthColors.success}
            />
            <MetricCard
              title="Active"
              value={485}
              unit="kcal"
              icon="flame-outline"
              color={HealthColors.strain}
            />
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>RECENT EXERCISE</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          {workouts.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="fitness-outline" size={40} color={NothingColors.textMuted} />
              <Text style={styles.emptyText}>No workouts yet</Text>
              <Text style={styles.emptySubtext}>Start your first workout</Text>
            </View>
          ) : (
            workouts.slice(-5).reverse().map((workout) => (
              <View key={workout.id} style={styles.workoutCard}>
                <View style={styles.workoutCardIcon}>
                  <Ionicons name="fitness-outline" size={22} color={HealthColors.success} />
                </View>
                <View style={styles.workoutCardContent}>
                  <Text style={styles.workoutCardTitle}>{workout.type}</Text>
                  <Text style={styles.workoutCardMeta}>
                    {workout.duration} min  {workout.calories} kcal
                    {workout.distance ? `  ${workout.distance} km` : ''}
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
        <Ionicons name="add" size={28} color={NothingColors.background} />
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
            <View style={styles.modalHandle} />
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Log Workout</Text>
              <TouchableOpacity onPress={() => setShowAddWorkout(false)}>
                <Ionicons name="close" size={24} color={NothingColors.text} />
              </TouchableOpacity>
            </View>
            
            <Text style={styles.inputLabel}>WORKOUT TYPE</Text>
            <View style={styles.typeGrid}>
              {workoutTypes.map((type) => (
                <TouchableOpacity
                  key={type.id}
                  style={[
                    styles.typeButton,
                    selectedType === type.id && styles.typeButtonSelected
                  ]}
                  onPress={() => setSelectedType(type.id)}
                >
                  <Ionicons name={type.icon as any} size={18} color={selectedType === type.id ? NothingColors.background : type.color} />
                  <Text style={[styles.typeButtonText, selectedType === type.id && styles.typeButtonTextSelected]}>{type.name}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <TextInput
              style={styles.input}
              placeholder="Duration (minutes)"
              placeholderTextColor={NothingColors.textMuted}
              value={duration}
              onChangeText={setDuration}
              keyboardType="numeric"
            />
            <TextInput
              style={styles.input}
              placeholder="Calories burned (optional)"
              placeholderTextColor={NothingColors.textMuted}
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
    backgroundColor: NothingColors.background,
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
  headerDate: {
    fontSize: 11,
    color: NothingColors.textSecondary,
    letterSpacing: 1,
    fontWeight: '500',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '300',
    color: NothingColors.text,
    marginTop: 4,
  },
  calendarButton: {
    padding: 10,
    backgroundColor: NothingColors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  overviewCard: {
    margin: 20,
    backgroundColor: NothingColors.card,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  overviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  overviewTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: NothingColors.text,
  },
  overviewGoal: {
    fontSize: 14,
    color: NothingColors.textSecondary,
    fontFamily: 'monospace',
  },
  overviewContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  overviewStats: {
    flex: 1,
    marginLeft: 24,
    gap: 14,
  },
  overviewStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  overviewStatValue: {
    fontSize: 20,
    fontWeight: '300',
    color: NothingColors.text,
    fontFamily: 'monospace',
  },
  overviewStatLabel: {
    fontSize: 11,
    color: NothingColors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: NothingColors.textSecondary,
    marginBottom: 14,
    letterSpacing: 1,
  },
  seeAll: {
    fontSize: 12,
    color: NothingColors.accent,
    fontWeight: '500',
    marginBottom: 14,
  },
  workoutGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  workoutTypeCard: {
    width: '31%',
    backgroundColor: NothingColors.card,
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  workoutIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: NothingColors.cardSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    borderWidth: 1,
  },
  workoutTypeName: {
    fontSize: 11,
    fontWeight: '500',
    color: NothingColors.text,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  vitalsGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  emptyState: {
    backgroundColor: NothingColors.card,
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  emptyText: {
    fontSize: 15,
    fontWeight: '500',
    color: NothingColors.textSecondary,
    marginTop: 12,
  },
  emptySubtext: {
    fontSize: 13,
    color: NothingColors.textMuted,
    marginTop: 4,
  },
  workoutCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: NothingColors.card,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  workoutCardIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: NothingColors.cardSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  workoutCardContent: {
    flex: 1,
    marginLeft: 12,
  },
  workoutCardTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: NothingColors.text,
  },
  workoutCardMeta: {
    fontSize: 12,
    color: NothingColors.textSecondary,
    marginTop: 2,
    fontFamily: 'monospace',
  },
  workoutCardTime: {
    fontSize: 11,
    color: NothingColors.textMuted,
    fontFamily: 'monospace',
  },
  fab: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: NothingColors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: NothingColors.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: NothingColors.border,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '500',
    color: NothingColors.text,
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: NothingColors.textSecondary,
    marginBottom: 12,
    letterSpacing: 1,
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
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: NothingColors.border,
    backgroundColor: NothingColors.cardSecondary,
    gap: 6,
  },
  typeButtonSelected: {
    borderColor: NothingColors.accent,
    backgroundColor: NothingColors.accent,
  },
  typeButtonText: {
    fontSize: 13,
    color: NothingColors.text,
    fontWeight: '500',
  },
  typeButtonTextSelected: {
    color: NothingColors.background,
  },
  input: {
    backgroundColor: NothingColors.cardSecondary,
    borderRadius: 12,
    padding: 16,
    fontSize: 15,
    marginBottom: 12,
    color: NothingColors.text,
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
});
