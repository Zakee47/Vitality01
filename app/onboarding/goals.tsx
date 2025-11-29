import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Button, GoalCard } from '@/components/health';
import { useHealthStore } from '@/stores/healthStore';
import { HealthGoal } from '@/types/health';

const goals = [
  {
    id: 'better_sleep' as HealthGoal,
    title: 'Better sleep',
    description: 'Feeling rested every night and maintaining good sleep habits.',
    icon: 'moon-outline' as const,
    color: '#6366F1',
  },
  {
    id: 'improved_wellbeing' as HealthGoal,
    title: 'Improved wellbeing',
    description: 'Eating better, stressing less, and forming habits that help you thrive.',
    icon: 'happy-outline' as const,
    color: '#22C55E',
  },
  {
    id: 'lasting_fitness' as HealthGoal,
    title: 'Lasting fitness',
    description: 'Building strength and endurance to be at your best.',
    icon: 'fitness-outline' as const,
    color: '#F59E0B',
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
          <Ionicons name="chevron-back" size={24} color="#1a1a1a" />
        </TouchableOpacity>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '60%' }]} />
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>What is the most important aspect of health for you?</Text>
        <Text style={styles.subtitle}>Select all that apply</Text>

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
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
    gap: 16,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    padding: 4,
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#1a1a1a',
    borderRadius: 2,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 24,
    textAlign: 'center',
  },
  goalsContainer: {
    paddingBottom: 24,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    paddingTop: 16,
    backgroundColor: '#F8F9FA',
  },
});
