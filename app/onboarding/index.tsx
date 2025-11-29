import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/health';
import { NothingColors } from '@/constants/Colors';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '20%' }]} />
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <View style={styles.dotGrid}>
            {[...Array(9)].map((_, i) => (
              <View 
                key={i} 
                style={[
                  styles.gridDot, 
                  (i === 1 || i === 3 || i === 5 || i === 7) && styles.gridDotActive
                ]} 
              />
            ))}
          </View>
        </View>
        <Text style={styles.title}>Welcome to HealthAI</Text>
        <Text style={styles.subtitle}>
          Your personal health companion, helping you track fitness, sleep, and stress.
        </Text>
      </View>

      <View style={styles.footer}>
        <Button
          title="Get Started"
          onPress={() => router.push('/onboarding/name')}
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
    borderRadius: 24,
    backgroundColor: NothingColors.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  dotGrid: {
    width: 48,
    height: 48,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  gridDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: NothingColors.textMuted,
  },
  gridDotActive: {
    backgroundColor: NothingColors.accent,
  },
  title: {
    fontSize: 28,
    fontWeight: '300',
    color: NothingColors.text,
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 15,
    color: NothingColors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
});
