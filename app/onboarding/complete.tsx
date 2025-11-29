import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Button } from '@/components/health';
import { useHealthStore } from '@/stores/healthStore';
import { NothingColors } from '@/constants/Colors';

export default function CompleteScreen() {
  const router = useRouter();
  const { profile, completeOnboarding } = useHealthStore();

  const handleComplete = async () => {
    try {
      await AsyncStorage.setItem('onboardingComplete', 'true');
      await AsyncStorage.setItem('userName', profile.name || '');
    } catch (error) {
      console.log('Error saving onboarding status');
    }
    completeOnboarding();
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '100%' }]} />
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <View style={styles.checkmark}>
            <View style={styles.checkmarkLine1} />
            <View style={styles.checkmarkLine2} />
          </View>
        </View>
        <Text style={styles.title}>
          Nice to meet you{profile.name ? `, ${profile.name}` : ''}
        </Text>
        <Text style={styles.subtitle}>
          Your health companion is ready. Track fitness, sleep, and get AI-powered insights.
        </Text>
      </View>

      <View style={styles.footer}>
        <Button
          title="Get Started"
          onPress={handleComplete}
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
  progressContainer: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  progressBar: {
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
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: NothingColors.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    borderWidth: 2,
    borderColor: NothingColors.accent,
  },
  checkmark: {
    width: 40,
    height: 40,
    position: 'relative',
  },
  checkmarkLine1: {
    position: 'absolute',
    width: 3,
    height: 20,
    backgroundColor: NothingColors.accent,
    borderRadius: 2,
    transform: [{ rotate: '45deg' }],
    left: 8,
    top: 15,
  },
  checkmarkLine2: {
    position: 'absolute',
    width: 3,
    height: 32,
    backgroundColor: NothingColors.accent,
    borderRadius: 2,
    transform: [{ rotate: '-45deg' }],
    left: 20,
    top: 5,
  },
  title: {
    fontSize: 26,
    fontWeight: '300',
    color: NothingColors.text,
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 14,
    color: NothingColors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
});
