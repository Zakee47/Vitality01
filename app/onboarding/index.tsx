import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/health';
import { NothingColors } from '@/constants/Colors';
import { useResponsive } from '@/hooks/useResponsive';

export default function WelcomeScreen() {
  const router = useRouter();
  const responsive = useResponsive();
  const horizontalPadding = responsive.spacing.xl;

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.progressContainer, { paddingHorizontal: horizontalPadding }]}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '20%' }]} />
        </View>
      </View>

      <View style={[styles.content, { paddingHorizontal: responsive.spacing.xxl }]}>
        <View style={[styles.iconContainer, { 
          width: responsive.moderateScale(100), 
          height: responsive.moderateScale(100), 
          borderRadius: responsive.borderRadius.xl + 8,
          marginBottom: responsive.spacing.xxl 
        }]}>
          <View style={[styles.dotGrid, { width: responsive.moderateScale(48), height: responsive.moderateScale(48), gap: responsive.spacing.sm }]}>
            {[...Array(9)].map((_, i) => (
              <View 
                key={i} 
                style={[
                  styles.gridDot,
                  { width: responsive.moderateScale(10), height: responsive.moderateScale(10), borderRadius: responsive.moderateScale(5) },
                  (i === 1 || i === 3 || i === 5 || i === 7) && styles.gridDotActive
                ]} 
              />
            ))}
          </View>
        </View>
        <Text style={[styles.title, { fontSize: responsive.fontSize.xxl + 4, marginBottom: responsive.spacing.lg }]}>
          Welcome to HealthAI
        </Text>
        <Text style={[styles.subtitle, { fontSize: responsive.fontSize.lg, lineHeight: responsive.fontSize.lg * 1.6 }]}>
          Your personal health companion, helping you track fitness, sleep, and stress.
        </Text>
      </View>

      <View style={[styles.footer, { paddingHorizontal: horizontalPadding, paddingBottom: responsive.spacing.xxl }]}>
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
  },
  iconContainer: {
    backgroundColor: NothingColors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  dotGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  gridDot: {
    backgroundColor: NothingColors.textMuted,
  },
  gridDotActive: {
    backgroundColor: NothingColors.accent,
  },
  title: {
    fontWeight: '300',
    color: NothingColors.text,
    textAlign: 'center',
  },
  subtitle: {
    color: NothingColors.textSecondary,
    textAlign: 'center',
  },
  footer: {},
});
