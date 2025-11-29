import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, Modal, TextInput, KeyboardAvoidingView, Platform, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CircularProgress, MetricCard, Button, CalendarModal } from '@/components/health';
import { useHealthStore } from '@/stores/healthStore';
import { NothingColors, HealthColors } from '@/constants/Colors';
import { useResponsive } from '@/hooks/useResponsive';

const workoutTypes = [
  { id: 'run', name: 'Running', icon: 'walk-outline', color: HealthColors.success },
  { id: 'strength', name: 'Strength', icon: 'barbell-outline', color: HealthColors.warning },
  { id: 'yoga', name: 'Yoga', icon: 'body-outline', color: HealthColors.sleep },
  { id: 'cycling', name: 'Cycling', icon: 'bicycle-outline', color: HealthColors.info },
  { id: 'swimming', name: 'Swimming', icon: 'water-outline', color: HealthColors.water },
  { id: 'hiit', name: 'HIIT', icon: 'flash-outline', color: HealthColors.strain },
];

export default function FitnessScreen() {
  const { metrics, workouts, addWorkout, getWorkoutsForDate, getWorkoutsForWeek } = useHealthStore();
  const { width } = useWindowDimensions();
  const responsive = useResponsive();
  const [showAddWorkout, setShowAddWorkout] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedType, setSelectedType] = useState('');
  const [duration, setDuration] = useState('');
  const [calories, setCalories] = useState('');

  const isToday = useMemo(() => {
    const today = new Date();
    return selectedDate.toDateString() === today.toDateString();
  }, [selectedDate]);

  const formattedDate = useMemo(() => {
    const today = new Date();
    const dateToFormat = selectedDate;
    
    if (dateToFormat.toDateString() === today.toDateString()) {
      return today.toLocaleDateString('en-US', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
      });
    }
    
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    if (dateToFormat.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    }
    
    return dateToFormat.toLocaleDateString('en-US', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    });
  }, [selectedDate]);

  const dayWorkouts = useMemo(() => {
    return getWorkoutsForDate(selectedDate);
  }, [selectedDate, workouts]);

  const weekWorkouts = useMemo(() => {
    return getWorkoutsForWeek(selectedDate);
  }, [selectedDate, workouts]);

  const dailyGoal = 30;
  const dailyMinutes = dayWorkouts.reduce((acc, w) => acc + w.duration, 0);
  const dailyProgress = Math.min((dailyMinutes / dailyGoal) * 100, 100);
  const dailyCalories = dayWorkouts.reduce((acc, w) => acc + w.calories, 0);
  
  const weeklyGoal = 150;
  const weeklyMinutes = weekWorkouts.reduce((acc, w) => acc + w.duration, 0);
  const weeklyCalories = weekWorkouts.reduce((acc, w) => acc + w.calories, 0);
  
  const horizontalPadding = responsive.spacing.lg;
  const ringSize = responsive.isSmallDevice ? 100 : 130;
  const workoutCardWidth = (width - (horizontalPadding * 2) - 20) / 3;

  const hasDataForDate = (date: Date) => {
    return getWorkoutsForDate(date).length > 0;
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
  };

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
        <View style={[styles.header, { paddingHorizontal: horizontalPadding }]}>
          <View>
            <Text style={[styles.headerDate, { fontSize: responsive.fontSize.xs }]}>{formattedDate.toUpperCase()}</Text>
            <Text style={[styles.headerTitle, { fontSize: responsive.fontSize.xxl + 4 }]}>Fitness</Text>
          </View>
          <TouchableOpacity 
            style={[styles.calendarButton, { padding: responsive.spacing.sm }]}
            onPress={() => setShowCalendar(true)}
          >
            <Ionicons name="calendar-outline" size={responsive.iconSize.lg} color={NothingColors.text} />
          </TouchableOpacity>
        </View>

        <View style={[styles.overviewCard, { margin: horizontalPadding, padding: horizontalPadding }]}>
          <View style={styles.overviewHeader}>
            <Text style={[styles.overviewTitle, { fontSize: responsive.fontSize.lg }]}>Daily Activity</Text>
            <Text style={[styles.overviewGoal, { fontSize: responsive.fontSize.md }]}>{dailyMinutes}/{dailyGoal} min</Text>
          </View>
          <View style={styles.overviewContent}>
            <CircularProgress
              value={dailyProgress}
              size={ringSize}
              strokeWidth={responsive.isSmallDevice ? 8 : 10}
              color={dailyProgress >= 100 ? HealthColors.success : dailyProgress > 0 ? HealthColors.warning : NothingColors.textSecondary}
              showValue={true}
            />
            <View style={[styles.overviewStats, { marginLeft: responsive.spacing.xl, gap: responsive.spacing.md }]}>
              <View style={[styles.overviewStat, { gap: responsive.spacing.sm }]}>
                <Ionicons name="flame-outline" size={responsive.iconSize.md} color={HealthColors.strain} />
                <Text style={[styles.overviewStatValue, { fontSize: responsive.fontSize.xl }]}>{dailyCalories}</Text>
                <Text style={[styles.overviewStatLabel, { fontSize: responsive.fontSize.xs }]}>Calories</Text>
              </View>
              <View style={[styles.overviewStat, { gap: responsive.spacing.sm }]}>
                <Ionicons name="fitness-outline" size={responsive.iconSize.md} color={HealthColors.success} />
                <Text style={[styles.overviewStatValue, { fontSize: responsive.fontSize.xl }]}>{dayWorkouts.length}</Text>
                <Text style={[styles.overviewStatLabel, { fontSize: responsive.fontSize.xs }]}>Workouts</Text>
              </View>
              <View style={[styles.overviewStat, { gap: responsive.spacing.sm }]}>
                <Ionicons name="time-outline" size={responsive.iconSize.md} color={HealthColors.info} />
                <Text style={[styles.overviewStatValue, { fontSize: responsive.fontSize.xl }]}>{dailyMinutes}</Text>
                <Text style={[styles.overviewStatLabel, { fontSize: responsive.fontSize.xs }]}>Minutes</Text>
              </View>
            </View>
          </View>
        </View>

        {isToday && (
          <View style={[styles.section, { paddingHorizontal: horizontalPadding }]}>
            <Text style={[styles.sectionTitle, { fontSize: responsive.fontSize.xs }]}>QUICK START</Text>
            <View style={[styles.workoutGrid, { gap: responsive.spacing.sm }]}>
              {workoutTypes.map((workout) => (
                <TouchableOpacity
                  key={workout.id}
                  style={[styles.workoutTypeCard, { width: workoutCardWidth, padding: responsive.spacing.md }]}
                  onPress={() => {
                    setSelectedType(workout.id);
                    setShowAddWorkout(true);
                  }}
                  hitSlop={responsive.hitSlop}
                >
                  <View style={[styles.workoutIcon, { borderColor: workout.color, width: responsive.moderateScale(44), height: responsive.moderateScale(44), borderRadius: responsive.moderateScale(22) }]}>
                    <Ionicons name={workout.icon as any} size={responsive.iconSize.lg} color={workout.color} />
                  </View>
                  <Text style={[styles.workoutTypeName, { fontSize: responsive.fontSize.xs }]}>{workout.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        <View style={[styles.section, { paddingHorizontal: horizontalPadding }]}>
          <Text style={[styles.sectionTitle, { fontSize: responsive.fontSize.xs }]}>HEALTH VITALS</Text>
          <View style={[styles.vitalsGrid, { gap: responsive.spacing.sm }]}>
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
          <View style={[styles.vitalsGrid, { marginTop: responsive.spacing.sm, gap: responsive.spacing.sm }]}>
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
              value={dayWorkouts.reduce((acc, w) => acc + w.calories, 0) || 0}
              unit="kcal"
              icon="flame-outline"
              color={HealthColors.strain}
            />
          </View>
        </View>

        <View style={[styles.section, { paddingHorizontal: horizontalPadding }]}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { fontSize: responsive.fontSize.xs }]}>
              {isToday ? 'TODAY\'S WORKOUTS' : 'WORKOUTS'}
            </Text>
            {dayWorkouts.length > 0 && (
              <Text style={[styles.workoutCount, { fontSize: responsive.fontSize.sm }]}>
                {dayWorkouts.length} workout{dayWorkouts.length !== 1 ? 's' : ''}
              </Text>
            )}
          </View>
          {dayWorkouts.length === 0 ? (
            <View style={[styles.emptyState, { padding: responsive.spacing.xxl }]}>
              <Ionicons name="fitness-outline" size={responsive.iconSize.xl + 8} color={NothingColors.textMuted} />
              <Text style={[styles.emptyText, { fontSize: responsive.fontSize.lg }]}>
                {isToday ? 'No workouts yet' : 'No workouts this day'}
              </Text>
              <Text style={[styles.emptySubtext, { fontSize: responsive.fontSize.md }]}>
                {isToday ? 'Start your first workout' : 'Rest day or no data recorded'}
              </Text>
            </View>
          ) : (
            dayWorkouts.slice().reverse().map((workout) => (
              <View key={workout.id} style={[styles.workoutCard, { padding: responsive.spacing.md }]}>
                <View style={[styles.workoutCardIcon, { width: responsive.moderateScale(44), height: responsive.moderateScale(44), borderRadius: responsive.moderateScale(22) }]}>
                  <Ionicons name="fitness-outline" size={responsive.iconSize.lg} color={HealthColors.success} />
                </View>
                <View style={[styles.workoutCardContent, { marginLeft: responsive.spacing.md }]}>
                  <Text style={[styles.workoutCardTitle, { fontSize: responsive.fontSize.lg }]}>{workout.type}</Text>
                  <Text style={[styles.workoutCardMeta, { fontSize: responsive.fontSize.sm }]}>
                    {workout.duration} min  {workout.calories} kcal
                    {workout.distance ? `  ${workout.distance} km` : ''}
                  </Text>
                </View>
                <Text style={[styles.workoutCardTime, { fontSize: responsive.fontSize.xs }]}>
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

      {isToday && (
        <TouchableOpacity 
          style={[styles.fab, { width: responsive.moderateScale(56), height: responsive.moderateScale(56), borderRadius: responsive.moderateScale(28), right: horizontalPadding }]}
          onPress={() => setShowAddWorkout(true)}
        >
          <Ionicons name="add" size={responsive.iconSize.xl} color={NothingColors.background} />
        </TouchableOpacity>
      )}

      <CalendarModal
        visible={showCalendar}
        onClose={() => setShowCalendar(false)}
        onSelectDate={handleDateSelect}
        selectedDate={selectedDate}
        hasDataForDate={hasDataForDate}
        accentColor={HealthColors.success}
      />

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
          <View style={[styles.modalContent, { padding: responsive.spacing.xl }]}>
            <View style={styles.modalHandle} />
            <View style={[styles.modalHeader, { marginBottom: responsive.spacing.xl }]}>
              <Text style={[styles.modalTitle, { fontSize: responsive.fontSize.xl }]}>Log Workout</Text>
              <TouchableOpacity onPress={() => setShowAddWorkout(false)}>
                <Ionicons name="close" size={responsive.iconSize.lg} color={NothingColors.text} />
              </TouchableOpacity>
            </View>
            
            <Text style={[styles.inputLabel, { fontSize: responsive.fontSize.xs, marginBottom: responsive.spacing.md }]}>WORKOUT TYPE</Text>
            <View style={[styles.typeGrid, { gap: responsive.spacing.sm, marginBottom: responsive.spacing.lg }]}>
              {workoutTypes.map((type) => (
                <TouchableOpacity
                  key={type.id}
                  style={[
                    styles.typeButton,
                    { paddingHorizontal: responsive.spacing.md, paddingVertical: responsive.spacing.sm },
                    selectedType === type.id && styles.typeButtonSelected
                  ]}
                  onPress={() => setSelectedType(type.id)}
                >
                  <Ionicons name={type.icon as any} size={responsive.iconSize.md} color={selectedType === type.id ? NothingColors.background : type.color} />
                  <Text style={[styles.typeButtonText, { fontSize: responsive.fontSize.md }, selectedType === type.id && styles.typeButtonTextSelected]}>{type.name}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <TextInput
              style={[styles.input, { padding: responsive.spacing.lg, fontSize: responsive.fontSize.lg, marginBottom: responsive.spacing.md }]}
              placeholder="Duration (minutes)"
              placeholderTextColor={NothingColors.textMuted}
              value={duration}
              onChangeText={setDuration}
              keyboardType="numeric"
            />
            <TextInput
              style={[styles.input, { padding: responsive.spacing.lg, fontSize: responsive.fontSize.lg, marginBottom: responsive.spacing.md }]}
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
    paddingTop: 16,
  },
  headerDate: {
    color: NothingColors.textSecondary,
    letterSpacing: 1,
    fontWeight: '500',
  },
  headerTitle: {
    fontWeight: '300',
    color: NothingColors.text,
    marginTop: 4,
  },
  calendarButton: {
    backgroundColor: NothingColors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  overviewCard: {
    backgroundColor: NothingColors.card,
    borderRadius: 20,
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
    fontWeight: '500',
    color: NothingColors.text,
  },
  overviewGoal: {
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
  },
  overviewStat: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  overviewStatValue: {
    fontWeight: '300',
    color: NothingColors.text,
    fontFamily: 'monospace',
  },
  overviewStatLabel: {
    color: NothingColors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontWeight: '600',
    color: NothingColors.textSecondary,
    marginBottom: 14,
    letterSpacing: 1,
  },
  seeAll: {
    color: NothingColors.accent,
    fontWeight: '500',
    marginBottom: 14,
  },
  workoutCount: {
    color: NothingColors.textSecondary,
    fontFamily: 'monospace',
    marginBottom: 14,
  },
  workoutGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
  },
  workoutTypeCard: {
    backgroundColor: NothingColors.card,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  workoutIcon: {
    backgroundColor: NothingColors.cardSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    borderWidth: 1,
  },
  workoutTypeName: {
    fontWeight: '500',
    color: NothingColors.text,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  vitalsGrid: {
    flexDirection: 'row',
  },
  emptyState: {
    backgroundColor: NothingColors.card,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  emptyText: {
    fontWeight: '500',
    color: NothingColors.textSecondary,
    marginTop: 12,
  },
  emptySubtext: {
    color: NothingColors.textMuted,
    marginTop: 4,
  },
  workoutCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: NothingColors.card,
    borderRadius: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  workoutCardIcon: {
    backgroundColor: NothingColors.cardSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  workoutCardContent: {
    flex: 1,
  },
  workoutCardTitle: {
    fontWeight: '500',
    color: NothingColors.text,
  },
  workoutCardMeta: {
    color: NothingColors.textSecondary,
    marginTop: 2,
    fontFamily: 'monospace',
  },
  workoutCardTime: {
    color: NothingColors.textMuted,
    fontFamily: 'monospace',
  },
  fab: {
    position: 'absolute',
    bottom: 100,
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
  },
  modalTitle: {
    fontWeight: '500',
    color: NothingColors.text,
  },
  inputLabel: {
    fontWeight: '600',
    color: NothingColors.textSecondary,
    letterSpacing: 1,
  },
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  typeButton: {
    flexDirection: 'row',
    alignItems: 'center',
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
    color: NothingColors.text,
    fontWeight: '500',
  },
  typeButtonTextSelected: {
    color: NothingColors.background,
  },
  input: {
    backgroundColor: NothingColors.cardSecondary,
    borderRadius: 12,
    color: NothingColors.text,
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
});
