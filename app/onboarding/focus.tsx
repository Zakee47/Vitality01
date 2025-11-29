import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Button, GoalCard } from '@/components/health';
import { useHealthStore } from '@/stores/healthStore';
import { FocusArea } from '@/types/health';

const focusAreas = [
  {
    id: 'sleep' as FocusArea,
    title: 'Better sleep',
    description: 'Feeling rested every night and maintaining good sleep habits.',
    icon: 'moon-outline' as const,
    color: '#6366F1',
  },
  {
    id: 'fitness' as FocusArea,
    title: 'Lasting fitness',
    description: 'Building strength and endurance to be at your best.',
    icon: 'fitness-outline' as const,
    color: '#F59E0B',
  },
  {
    id: 'nutrition' as FocusArea,
    title: 'Better nutrition',
    description: 'Making healthier food choices and tracking what you eat.',
    icon: 'nutrition-outline' as const,
    color: '#22C55E',
  },
  {
    id: 'stress' as FocusArea,
    title: 'Stress management',
    description: 'Reducing stress and improving mental wellbeing.',
    icon: 'heart-outline' as const,
    color: '#EF4444',
  },
];

export default function FocusScreen() {
  const router = useRouter();
  const { setFocusAreas } = useHealthStore();
  const [selectedAreas, setSelectedAreas] = useState<FocusArea[]>([]);

  const toggleArea = (areaId: FocusArea) => {
    setSelectedAreas(prev =>
      prev.includes(areaId)
        ? prev.filter(id => id !== areaId)
        : [...prev, areaId]
    );
  };

  const handleContinue = () => {
    setFocusAreas(selectedAreas);
    router.push('/onboarding/complete');
  };

  const handleSkip = () => {
    router.push('/onboarding/complete');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="#1a1a1a" />
        </TouchableOpacity>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '80%' }]} />
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Is there anything else you'd like to focus on?</Text>
        <Text style={styles.subtitle}>Select areas for personalized insights</Text>

        <View style={styles.areasContainer}>
          {focusAreas.map((area) => (
            <GoalCard
              key={area.id}
              title={area.title}
              description={area.description}
              icon={area.icon}
              iconColor={area.color}
              selected={selectedAreas.includes(area.id)}
              onPress={() => toggleArea(area.id)}
            />
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Skip"
          onPress={handleSkip}
          variant="secondary"
          style={styles.skipButton}
        />
        <Button
          title="Continue"
          onPress={handleContinue}
          disabled={selectedAreas.length === 0}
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
  areasContainer: {
    paddingBottom: 24,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    paddingTop: 16,
    backgroundColor: '#F8F9FA',
    gap: 12,
  },
  skipButton: {
    marginBottom: 0,
  },
});
