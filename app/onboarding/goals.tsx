import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Button, GoalCard } from '@/components/health';
import { useHealthStore } from '@/stores/healthStore';
import { HealthGoal } from '@/types/health';
import { NothingColors, HealthColors } from '@/constants/Colors';

const goals = [
  {
    id: 'better_sleep' as HealthGoal,
    title: 'Better sleep',
    description: 'Feeling rested every night and maintaining good sleep habits.',
    icon: 'moon-outline' as const,
    color: HealthColors.sleep,
  },
  {
    id: 'improved_wellbeing' as HealthGoal,
    title: 'Improved wellbeing',
    description: 'Stressing less and forming habits that help you thrive.',
    icon: 'happy-outline' as const,
    color: HealthColors.success,
  },
  {
    id: 'lasting_fitness' as HealthGoal,
    title: 'Lasting fitness',
    description: 'Building strength and endurance to be at your best.',
    icon: 'fitness-outline' as const,
    color: HealthColors.warning,
  },
];

export default function GoalsScreen() {
  const router = useRouter();
  const { setGoals } = useHealthStore();
  const [selectedGoals, setSelectedGoals] = useState<HealthGoal[]>([]);

  const toggleGoal = (goalId: HealthGoal) => {
    setSelectedGoals(prev =>
      prev.includes(goalId)
        ? prev.filter(id => id !== goalId)
        : [...prev, goalId]
    );
  };

  const handleContinue = () => {
    setGoals(selectedGoals);
    router.push('/onboarding/focus');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color={NothingColors.text} />
        </TouchableOpacity>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '60%' }]} />
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>What matters most to you?</Text>
        <Text style={styles.subtitle}>SELECT ALL THAT APPLY</Text>

        <View style={styles.goalsContainer}>
          {goals.map((goal) => (
            <GoalCard
              key={goal.id}
              title={goal.title}
              description={goal.description}
              icon={goal.icon}
              iconColor={goal.color}
              selected={selectedGoals.includes(goal.id)}
              onPress={() => toggleGoal(goal.id)}
            />
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Continue"
          onPress={handleContinue}
          disabled={selectedGoals.length === 0}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: NothingColors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
    gap: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: NothingColors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  progressBar: {
    flex: 1,
    height: 3,
    backgroundColor: NothingColors.cardSecondary,
    borderRadius: 2,
  },
  progressFill: {
    height: '100%',
    backgroundColor: NothingColors.accent,
    borderRadius: 2,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: '300',
    color: NothingColors.text,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 11,
    color: NothingColors.textSecondary,
    marginBottom: 24,
    textAlign: 'center',
    letterSpacing: 1,
    fontWeight: '500',
  },
  goalsContainer: {
    paddingBottom: 24,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    paddingTop: 16,
  },
});
