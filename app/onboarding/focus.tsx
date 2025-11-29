import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Button, GoalCard } from '@/components/health';
import { useHealthStore } from '@/stores/healthStore';
import { FocusArea } from '@/types/health';
import { NothingColors, HealthColors } from '@/constants/Colors';

const focusAreas = [
  {
    id: 'sleep' as FocusArea,
    title: 'Better sleep',
    description: 'Feeling rested every night and maintaining good sleep habits.',
    icon: 'moon-outline' as const,
    color: HealthColors.sleep,
  },
  {
    id: 'fitness' as FocusArea,
    title: 'Lasting fitness',
    description: 'Building strength and endurance to be at your best.',
    icon: 'fitness-outline' as const,
    color: HealthColors.warning,
  },
  {
    id: 'stress' as FocusArea,
    title: 'Stress management',
    description: 'Reducing stress and improving mental wellbeing.',
    icon: 'heart-outline' as const,
    color: HealthColors.strain,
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
          <Ionicons name="chevron-back" size={24} color={NothingColors.text} />
        </TouchableOpacity>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '80%' }]} />
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Any other areas to focus on?</Text>
        <Text style={styles.subtitle}>SELECT FOR PERSONALIZED INSIGHTS</Text>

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
  areasContainer: {
    paddingBottom: 24,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    paddingTop: 16,
    gap: 12,
  },
  skipButton: {
    marginBottom: 0,
  },
});
